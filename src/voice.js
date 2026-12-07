// The stove spirit's voice: recorded clips of a lively young voice (public/voice, made by
// scripts/voice.mjs), played back a touch fast so that it comes out small and cheeky.
// A line that has no recording is not spoken at all; the dialog falls back to its typing blips.
import CLIPS from './voiceClips.json';
import { spoken, sentences, voiceKey } from './voiceText.js';

const HAVE = new Set(CLIPS);
const BASE = `${import.meta.env.BASE_URL}voice/`;
// Faster playback raises pitch and timbre together, which is what makes a voice sound like a smaller body.
const RATE = 1.07;
const GAIN = 0.95;
// Between two sentences of a line recorded sentence by sentence.
const GAP = 0.16;
const KEEP = 48;

export class Voice {
  constructor(game) {
    this.game = game;
    this.cache = new Map(); // key -> Promise<{ buffer, from, len } | null>
    this.playing = [];
    this.seq = 0;
    this.out = null;
  }

  // The clips that make up a line: one for a fixed line, one per sentence for a changing one.
  plan(text) {
    const whole = voiceKey(spoken(text));
    if (HAVE.has(whole)) return [whole];
    const parts = sentences(text).map(voiceKey);
    return parts.length && parts.every((k) => HAVE.has(k)) ? parts : null;
  }

  load(key) {
    const ctx = this.game.audio.ctx;
    if (!ctx) return Promise.resolve(null);
    let p = this.cache.get(key);
    if (p) {
      // Most recently used last.
      this.cache.delete(key);
      this.cache.set(key, p);
      return p;
    }
    p = fetch(`${BASE}${key}.mp3`)
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(r.status))))
      .then((data) => ctx.decodeAudioData(data))
      .then((buffer) => {
        // The recordings come with a breath of silence at either end.
        const d = buffer.getChannelData(0);
        let a = 0;
        let z = d.length - 1;
        while (a < z && Math.abs(d[a]) < 0.01) a++;
        while (z > a && Math.abs(d[z]) < 0.01) z--;
        const pad = Math.floor(buffer.sampleRate * 0.03);
        a = Math.max(0, a - pad);
        z = Math.min(d.length - 1, z + pad * 2);
        return { buffer, from: a / buffer.sampleRate, len: (z - a) / buffer.sampleRate };
      })
      .catch(() => {
        this.cache.delete(key);
        return null;
      });
    this.cache.set(key, p);
    if (this.cache.size > KEEP) this.cache.delete(this.cache.keys().next().value);
    return p;
  }

  // Fetch a line ahead of time, so that it starts the moment it is shown.
  warm(text) {
    const keys = this.plan(text);
    if (keys) for (const k of keys) this.load(k);
  }

  // Returns whether the line will be spoken.
  speak(text) {
    const audio = this.game.audio;
    if (audio.muted || !audio.ctx) return false;
    const keys = this.plan(text);
    if (!keys) {
      if (import.meta.env.DEV) console.warn(`[voice] no recording for: ${text} (run "npm run voice")`);
      return false;
    }
    this.stop();
    const turn = this.seq;
    Promise.all(keys.map((k) => this.load(k))).then((clips) => {
      if (turn !== this.seq || audio.muted) return;
      const ctx = audio.ctx;
      if (!this.out) {
        this.out = ctx.createGain();
        this.out.gain.value = GAIN;
        this.out.connect(audio.master);
      }
      let t = ctx.currentTime + 0.04;
      for (const c of clips) {
        if (!c) continue;
        const src = ctx.createBufferSource();
        src.buffer = c.buffer;
        src.playbackRate.value = RATE;
        src.connect(this.out);
        src.start(t, c.from, c.len);
        t += c.len / RATE + GAP;
        this.playing.push(src);
      }
    });
    return true;
  }

  stop() {
    this.seq++;
    for (const s of this.playing) {
      try {
        s.stop();
        s.disconnect();
      } catch (e) {
        /* already over */
      }
    }
    this.playing = [];
  }
}
