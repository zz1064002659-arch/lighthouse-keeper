// The stove spirit's voice: the browser's own speech synthesis, pitched up until it sounds small and cheeky.
// No recordings are shipped; when the browser has no Chinese voice the dialog falls back to typing blips.

const PREFERRED = ['Xiaoyi', 'Xiaoxiao', 'Xiaomeng', 'Yaoyao', 'Huihui', 'Tingting', 'Google 普通话', 'Google'];

export class Voice {
  constructor(game) {
    this.game = game;
    this.synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
    this.voice = null;
    if (!this.synth) return;
    this.pick();
    this.synth.addEventListener?.('voiceschanged', () => this.pick());
  }

  pick() {
    const all = this.synth.getVoices().filter((v) => /^(zh|cmn)/i.test(v.lang));
    const cn = all.filter((v) => /CN|Hans|cmn/i.test(v.lang));
    const pool = cn.length ? cn : all;
    this.voice = null;
    for (const name of PREFERRED) {
      const v = pool.find((x) => x.name.includes(name));
      if (v) {
        this.voice = v;
        break;
      }
    }
    if (!this.voice) this.voice = pool[0] || null;
  }

  get available() {
    return !!this.voice && !this.game.audio.muted;
  }

  speak(text) {
    if (!this.available) return false;
    const clean = text.replace(/<[^>]+>/g, '').replace(/[「」『』（）()～~—…·]/g, ' ').trim();
    if (!clean) return false;
    try {
      this.synth.cancel();
      const u = new SpeechSynthesisUtterance(clean);
      u.voice = this.voice;
      u.lang = this.voice.lang;
      u.pitch = 1.85;
      u.rate = 1.22;
      u.volume = 0.95;
      this.synth.speak(u);
      return true;
    } catch (e) {
      return false;
    }
  }

  stop() {
    try {
      this.synth?.cancel();
    } catch (e) {
      /* ignore */
    }
  }
}
