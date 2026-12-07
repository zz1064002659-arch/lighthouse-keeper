// Records the stove spirit's voice. The recorder is not a dependency of the game (the clips are
// committed in public/voice); to record again, first:  npm install --no-save msedge-tts https-proxy-agent
//
//   node scripts/voice.mjs             record whatever is missing into public/voice, drop what is no longer said
//   node scripts/voice.mjs --force     record everything again (after changing VOICE below)
//   node scripts/voice.mjs --list      only print the lines that would be recorded
//   node scripts/voice.mjs --samples   a few candidate voices into voice-samples/, to compare by ear
//   VOICE_PROXY=http://127.0.0.1:7897  go through a proxy
//
// Every line the spirit says is read out of the source (S('...'), { name: '炭炭', text: ... } and the
// `voiced` hints), so the recordings cannot drift from the script of the game. A line whose wording
// depends on the game (`${...}`) is recorded once for every wording it can take, sentence by sentence;
// each such expression must be listed in FILL below, or the script stops.
//
// The voice is Microsoft Edge's online read-aloud voice (unofficial endpoint, fine for a prototype;
// a shipped game would license a voice or record an actor).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import { spoken, sentences, voiceKey } from '../src/voiceText.js';
import { RECIPES, LIGHTHOUSE, GOAL, DAY1_ATMOS, RAIDERS } from '../src/data.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'public', 'voice');
const MANIFEST = path.join(ROOT, 'src', 'voiceClips.json');

// A lively young voice, raised a little here; the game plays it back slightly fast on top of that
// (see RATE in src/voice.js), which shortens the voice the way a small creature's would be.
const VOICE = { name: 'zh-CN-XiaoyiNeural', pitch: '+10%', rate: '+0%' };

const range = (a, b, step = 1) => Array.from({ length: Math.floor((b - a) / step) + 1 }, (_, i) => a + i * step);
const fmt = (n) => `${Math.round(n * 10) / 10}`;
const recipes = Object.values(RECIPES).map((r) => r.name);
const FILL = {
  DAY1_ATMOS: [DAY1_ATMOS],
  RAIDERS: [RAIDERS],
  'fmt(have)': range(0, DAY1_ATMOS - 0.5, 0.5).map(fmt),
  'goal.favor': range(160, 1500, 10),
  'st.goal.favor': range(160, 1500, 10),
  'goal.atmos': GOAL.atmos,
  'st.goal.atmos': GOAL.atmos,
  'r.name': recipes,
  'gu.def.name': ['水母灵', '河豚丸', '小汐'],
  'bearer.def.name': ['小汐', '寄居蟹宝宝'],
  'lh.need - st.oil': range(1, 7),
  'shipDay(st.day)': ['今天', '明天', '后天', '过两天'],
  'next.foods': Object.values(LIGHTHOUSE).map((l) => l.foods).filter(Boolean),
};

// ---------------------------------------------------------------- the script of the game
function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : e.name.endsWith('.js') ? [path.join(dir, e.name)] : []));
}

const STR = "('(?:\\\\.|[^'\\\\])*'|`(?:\\\\.|[^`\\\\])*`)";
const PATTERNS = [
  new RegExp(`\\bS\\(${STR}\\)`, 'g'),
  new RegExp(`name: '炭炭',\\s*text: ${STR}`, 'g'),
  new RegExp(`voiced: true,\\s*text: ${STR}`, 'g'),
];

function expand(lit, where) {
  const body = lit.slice(1, -1).replace(/\\(['`\\])/g, '$1');
  if (lit[0] === "'") return [body];
  let out = [''];
  let i = 0;
  for (const m of body.matchAll(/\$\{([^}]*)\}/g)) {
    const fill = FILL[m[1].trim()];
    if (!fill) throw new Error(`${where}: no FILL entry for \${${m[1]}}\n  ${body}`);
    const head = body.slice(i, m.index);
    out = out.flatMap((s) => fill.map((v) => s + head + v));
    i = m.index + m[0].length;
  }
  return out.map((s) => s + body.slice(i));
}

function collect() {
  const clips = new Map(); // key -> what is said
  const add = (said) => {
    if (!said) return;
    const key = voiceKey(said);
    if (clips.has(key) && clips.get(key) !== said) throw new Error(`hash clash: ${said} / ${clips.get(key)}`);
    clips.set(key, said);
  };
  let lines = 0;
  for (const file of walk(path.join(ROOT, 'src'))) {
    const src = fs.readFileSync(file, 'utf8');
    const spirit = /const S = \(text\) => \(\{ name: '炭炭'/.test(src);
    PATTERNS.forEach((re, n) => {
      if (n === 0 && !spirit) return;
      for (const m of src.matchAll(re)) {
        lines++;
        const all = expand(m[1], path.relative(ROOT, file));
        // A fixed line is one clip; a changing one goes sentence by sentence.
        if (all.length === 1) add(spoken(all[0]));
        else for (const t of all) sentences(t).forEach(add);
      }
    });
  }
  // The two lines that come straight out of the data.
  for (const l of Object.values(LIGHTHOUSE)) if (l.unlock) (lines++, add(spoken(l.unlock)));
  return { clips, lines };
}

// ---------------------------------------------------------------- recording
async function makeTTS(voice) {
  const opts = {};
  if (process.env.VOICE_PROXY) {
    const { HttpsProxyAgent } = await import('https-proxy-agent');
    opts.agent = new HttpsProxyAgent(process.env.VOICE_PROXY);
  }
  const tts = new MsEdgeTTS(opts);
  await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
  return tts;
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function record(tts, said, prosody) {
  return new Promise((resolve, reject) => {
    const { audioStream } = tts.toStream(esc(said), prosody);
    const chunks = [];
    audioStream.on('data', (c) => chunks.push(c));
    audioStream.on('error', reject);
    audioStream.on('close', () => {
      const buf = Buffer.concat(chunks);
      buf.length > 400 ? resolve(buf) : reject(new Error(`empty audio for: ${said}`));
    });
  });
}

async function recordAll(jobs, v, workers = 4) {
  let done = 0;
  const queue = [...jobs];
  await Promise.all(range(1, workers).map(async () => {
    let tts = await makeTTS(v.name);
    for (let job = queue.shift(); job; job = queue.shift()) {
      for (let attempt = 1; ; attempt++) {
        try {
          fs.writeFileSync(job.file, await record(tts, job.said, { pitch: v.pitch, rate: v.rate }));
          break;
        } catch (e) {
          if (attempt >= 4) throw e;
          try { tts.close(); } catch { /* ignore */ }
          await new Promise((r) => setTimeout(r, 800 * attempt));
          tts = await makeTTS(v.name);
        }
      }
      if (++done % 25 === 0 || done === jobs.length) console.log(`  ${done}/${jobs.length}`);
    }
    tts.close();
  }));
}

// ---------------------------------------------------------------- main
const args = new Set(process.argv.slice(2));

if (args.has('--samples')) {
  const dir = path.join(ROOT, 'voice-samples');
  fs.mkdirSync(dir, { recursive: true });
  const text = spoken('锵锵——二层楼！木台也宽出了一圈，能多摆好几张桌子。哎呀，做「烤鱼串」的食材不够了？……好吧好吧，我肚子里还藏着一点私货，先拿去用！');
  const cands = [
    ['1-晓伊-现用', VOICE],
    ['2-晓伊-更高更快', { name: 'zh-CN-XiaoyiNeural', pitch: '+24%', rate: '+4%' }],
    ['3-晓伊-原声', { name: 'zh-CN-XiaoyiNeural', pitch: '+0%', rate: '+0%' }],
    ['4-云夏-男孩', { name: 'zh-CN-YunxiaNeural', pitch: '+6%', rate: '+0%' }],
    ['5-晓晓-温柔', { name: 'zh-CN-XiaoxiaoNeural', pitch: '+16%', rate: '+0%' }],
  ];
  for (const [label, v] of cands) await recordAll([{ said: text, file: path.join(dir, `${label}.mp3`) }], v, 1);
  console.log(`samples in ${dir}`);
  process.exit(0);
}

const { clips, lines } = collect();
console.log(`${lines} lines in the script, ${clips.size} clips`);
if (args.has('--list')) {
  for (const [k, s] of clips) console.log(k, s);
  process.exit(0);
}

fs.mkdirSync(OUT, { recursive: true });
for (const f of fs.readdirSync(OUT)) {
  if (!clips.has(f.replace(/\.mp3$/, '')) || args.has('--force')) fs.unlinkSync(path.join(OUT, f));
}
const jobs = [...clips].map(([key, said]) => ({ said, file: path.join(OUT, `${key}.mp3`) })).filter((j) => !fs.existsSync(j.file));
console.log(`recording ${jobs.length} clips with ${VOICE.name}`);
if (jobs.length) await recordAll(jobs, VOICE);
fs.writeFileSync(MANIFEST, `${JSON.stringify([...clips.keys()].sort())}\n`);
const bytes = fs.readdirSync(OUT).reduce((n, f) => n + fs.statSync(path.join(OUT, f)).size, 0);
console.log(`done: ${clips.size} clips, ${(bytes / 1048576).toFixed(1)} MB`);
process.exit(0);
