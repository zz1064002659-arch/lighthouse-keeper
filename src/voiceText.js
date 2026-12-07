// How a line of dialog turns into recorded clips. Shared by the game (voice.js) and by the script that
// records them (scripts/voice.mjs), so both always agree on which file belongs to which words.

// What is actually said: no markup, no brackets, no dashes; the way one would read the line aloud.
export function spoken(text) {
  return text
    .replace(/<[^>]+>/g, '')
    .replace(/[「」『』]/g, '')
    .replace(/——|—|……|…/g, '，')
    .replace(/[（(]/g, '，')
    .replace(/[）)]/g, '')
    .replace(/[～~·]/g, '')
    .replace(/\s+/g, ' ')
    .replace(/ ?([^\x00-\x7f]) ?/g, '$1')
    .replace(/，+/g, '，')
    .replace(/，([。！？：；])/g, '$1')
    .replace(/^[，、。！？：； ]+/, '')
    .replace(/[，、 ]+$/, '')
    .trim();
}

// A line whose wording changes with the game (a number, a name) is recorded sentence by sentence, so
// that only the sentence that changes needs one clip per wording.
export function sentences(text) {
  const out = [];
  for (const m of text.replace(/<[^>]+>/g, '').matchAll(/[^。！？!?：]+[。！？!?：…—～~」』）)]*/g)) {
    const s = spoken(m[0]);
    if (s) out.push(s);
  }
  return out;
}

// The file name of a clip: a hash of what is said in it.
export function voiceKey(said) {
  let a = 0x811c9dc5;
  let b = 0x9747b28c;
  for (let i = 0; i < said.length; i++) {
    const c = said.charCodeAt(i);
    a = Math.imul(a ^ c, 0x01000193);
    b = Math.imul(b ^ c, 0x5bd1e995) ^ (b >>> 13);
  }
  return ((a >>> 0).toString(36) + (b >>> 0).toString(36)).padStart(10, '0').slice(0, 12);
}
