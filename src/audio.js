const DAY_SCALE = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25, 739.99, 880.0];
const NIGHT_SCALE = [220.0, 246.94, 293.66, 329.63, 369.99, 440.0, 493.88];
const PENTA = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25, 739.99, 880.0, 987.77, 1174.66, 1318.5];

export class AudioFX {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.musicT = 2;
    this.night = 0;
  }

  init() {
    if (this.ctx) {
      this.ctx.resume();
      return;
    }
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return;
    const ctx = new C();
    this.ctx = ctx;
    this.master = ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.8;
    this.master.connect(ctx.destination);
    this.delay = ctx.createDelay(1.2);
    this.delay.delayTime.value = 0.42;
    const fb = ctx.createGain();
    fb.gain.value = 0.38;
    const wet = ctx.createGain();
    wet.gain.value = 0.35;
    this.delay.connect(fb);
    fb.connect(this.delay);
    this.delay.connect(wet);
    wet.connect(this.master);
    this.startOcean();
  }

  startOcean() {
    const ctx = this.ctx;
    const len = ctx.sampleRate * 3;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
      d[i] = last * 3.5;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 600;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.09;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 380;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    const gain = ctx.createGain();
    gain.gain.value = 0.22;
    const ampLfo = ctx.createOscillator();
    ampLfo.frequency.value = 0.09;
    const ampGain = ctx.createGain();
    ampGain.gain.value = 0.1;
    ampLfo.connect(ampGain);
    ampGain.connect(gain.gain);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    src.start();
    lfo.start();
    ampLfo.start();
  }

  tone(freq, dur = 0.4, type = 'sine', vol = 0.12, when = 0, wet = true) {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + when;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(this.master);
    if (wet) g.connect(this.delay);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  noise(dur = 0.2, vol = 0.2, freq = 900) {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const len = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = freq;
    const g = ctx.createGain();
    g.gain.value = vol;
    src.connect(f);
    f.connect(g);
    g.connect(this.master);
    src.start();
  }

  play(name, arg) {
    switch (name) {
      case 'pickup':
        this.tone(880, 0.12, 'triangle', 0.07, 0, false);
        this.tone(1318, 0.14, 'sine', 0.05, 0.05, false);
        break;
      case 'coin':
        this.tone(1046, 0.12, 'square', 0.03, 0, false);
        this.tone(1568, 0.25, 'square', 0.03, 0.07, false);
        break;
      case 'cookStart':
        this.noise(0.5, 0.06, 2500);
        break;
      case 'cookDone':
        this.tone(784, 0.3, 'sine', 0.1);
        this.tone(1175, 0.4, 'sine', 0.08, 0.1);
        break;
      case 'serve':
        this.tone(659, 0.2, 'triangle', 0.08);
        this.tone(988, 0.3, 'triangle', 0.06, 0.08);
        break;
      case 'eat':
        this.tone(330, 0.08, 'sine', 0.06, 0, false);
        this.tone(392, 0.08, 'sine', 0.06, 0.12, false);
        break;
      case 'notify':
        [784, 988, 1175].forEach((f, i) => this.tone(f, 0.6, 'sine', 0.08, i * 0.12));
        break;
      case 'big':
        [147, 220, 294].forEach((f, i) => this.tone(f, 2.2, 'sine', 0.12, i * 0.25));
        break;
      case 'build':
        this.tone(180, 0.12, 'triangle', 0.15, 0, false);
        this.tone(140, 0.15, 'triangle', 0.12, 0.08, false);
        break;
      case 'error':
        this.tone(196, 0.18, 'square', 0.04, 0, false);
        break;
      case 'upgrade':
        [523, 659, 784, 1046, 1318].forEach((f, i) => this.tone(f, 0.9, 'sine', 0.09, i * 0.1));
        break;
      case 'hit':
        this.noise(0.18, 0.25, 700);
        this.tone(520, 0.15, 'sine', 0.06, 0, false);
        break;
      case 'chop':
        this.noise(0.09, 0.22, 1500);
        this.tone(150 + Math.random() * 30, 0.1, 'triangle', 0.16, 0, false);
        this.tone(96, 0.14, 'sine', 0.12, 0.02, false);
        break;
      case 'timber':
        this.noise(0.55, 0.1, 2600);
        this.tone(74, 0.5, 'sine', 0.2, 0.05, false);
        this.noise(0.3, 0.2, 380);
        break;
      case 'swing':
        this.noise(0.12, 0.08, 3000);
        break;
      case 'poof':
        this.tone(880, 0.3, 'sine', 0.06);
        this.noise(0.3, 0.12, 1200);
        break;
      case 'steal':
        this.tone(160, 0.4, 'sawtooth', 0.04, 0, false);
        break;
      case 'click':
        this.tone(1200, 0.05, 'sine', 0.04, 0, false);
        break;
      case 'blip':
        // Typing chirp for dialog; arg picks the speaker's register.
        this.tone((arg || 620) * (0.94 + Math.random() * 0.14), 0.05, 'triangle', 0.035, 0, false);
        break;
      case 'tick':
        // One block snapping into place; arg 0..1 walks up a pentatonic ladder.
        this.tone(PENTA[Math.min(PENTA.length - 1, Math.floor((arg || 0) * PENTA.length))], 0.16, 'triangle', 0.06, 0, false);
        this.tone(90, 0.07, 'sine', 0.1, 0, false);
        break;
      case 'magic':
        [392, 523, 659, 784, 988].forEach((f, i) => this.tone(f, 1.4, 'sine', 0.05, i * 0.07));
        this.noise(0.9, 0.04, 5200);
        break;
      case 'ignite':
        this.noise(0.7, 0.16, 500);
        [196, 294, 392, 587].forEach((f, i) => this.tone(f, 2.4, 'sine', 0.1, 0.15 + i * 0.16));
        break;
      case 'page':
        this.noise(0.22, 0.07, 3800);
        break;
      case 'favor':
        this.tone(988, 0.16, 'sine', 0.07, 0, false);
        this.tone(1319, 0.3, 'sine', 0.07, 0.09);
        break;
      case 'yawn':
        this.tone(520, 0.5, 'sine', 0.05, 0, false);
        this.tone(390, 0.6, 'sine', 0.05, 0.25, false);
        break;
      default:
        break;
    }
  }

  update(dt, night) {
    if (!this.ctx || this.muted) return;
    this.musicT -= dt;
    if (this.musicT <= 0) {
      const scale = night > 0.5 ? NIGHT_SCALE : DAY_SCALE;
      const f = scale[Math.floor(Math.random() * scale.length)];
      const vol = night > 0.5 ? 0.035 : 0.045;
      this.tone(f, 2.4, 'sine', vol);
      if (Math.random() < 0.35) this.tone(f * 1.5, 2.0, 'sine', vol * 0.6, 0.18);
      this.musicT = 1.4 + Math.random() * 2.4;
    }
  }

  setMuted(m) {
    this.muted = m;
    if (this.master) this.master.gain.value = m ? 0 : 0.8;
  }
}
