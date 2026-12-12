// Fully synthesized audio (no asset files): footsteps, UI chimes, monitor
// beeps, alarms, door sounds, CPR metronome and ambient city/hospital beds.
export class Audio {
  constructor() { this.ctx = null; this.master = null; this.enabled = true; this.ambient = null; this.volume = 0.7; }
  init() {
    if (this.ctx) return;
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.master = this.ctx.createGain(); this.master.gain.value = this.volume; this.master.connect(this.ctx.destination);
      this.noiseBuf = this.ctx.createBuffer(1, this.ctx.sampleRate * 2, this.ctx.sampleRate);
      const d = this.noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      this.startAmbient();
    } catch (e) { this.enabled = false; }
  }
  setVolume(v) { this.volume = v; if (this.master) this.master.gain.value = v; }
  tone(freq, dur = 0.15, type = 'sine', vol = 0.2, when = 0, slide = 0) {
    if (!this.ctx || !this.enabled) return;
    const t = this.ctx.currentTime + when;
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq + slide), t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.05);
  }
  noise(dur = 0.1, vol = 0.2, filterFreq = 800, type = 'lowpass', when = 0) {
    if (!this.ctx || !this.enabled) return;
    const t = this.ctx.currentTime + when;
    const s = this.ctx.createBufferSource(); s.buffer = this.noiseBuf;
    const f = this.ctx.createBiquadFilter(); f.type = type; f.frequency.value = filterFreq;
    const g = this.ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(this.master); s.start(t, Math.random()); s.stop(t + dur + 0.05);
  }
  step(indoor) { this.noise(0.07, indoor ? 0.12 : 0.08, indoor ? 1800 : 600, 'bandpass'); }
  click() { this.tone(1200, 0.05, 'square', 0.05); }
  hover() { this.tone(900, 0.03, 'sine', 0.03); }
  correct() { this.tone(660, 0.12, 'sine', 0.18); this.tone(880, 0.2, 'sine', 0.18, 0.1); this.tone(1320, 0.25, 'sine', 0.12, 0.2); }
  wrong() { this.tone(220, 0.25, 'sawtooth', 0.08); this.tone(180, 0.3, 'sawtooth', 0.08, 0.12); }
  levelUp() { [523, 659, 784, 1046, 1318].forEach((f, i) => this.tone(f, 0.35, 'triangle', 0.16, i * 0.12)); }
  notify() { this.tone(880, 0.1, 'sine', 0.12); this.tone(1175, 0.15, 'sine', 0.12, 0.08); }
  beep(alarm) { this.tone(alarm ? 960 : 1046, alarm ? 0.18 : 0.06, 'sine', alarm ? 0.12 : 0.05); }
  alarm() { for (let i = 0; i < 3; i++) this.tone(988, 0.14, 'square', 0.07, i * 0.18); }
  door() { this.noise(0.4, 0.15, 400, 'lowpass'); this.tone(140, 0.25, 'sine', 0.05); }
  slide() { this.noise(0.6, 0.08, 1200, 'bandpass'); }
  keys() { for (let i = 0; i < 4; i++) this.tone(3000 + Math.random() * 1500, 0.04, 'triangle', 0.04, i * 0.05); }
  elevator() { this.tone(784, 0.3, 'sine', 0.12); this.tone(988, 0.5, 'sine', 0.1, 0.25); }
  metronome(strong) { this.tone(strong ? 1500 : 1000, 0.04, 'square', 0.08); }
  pageTurn() { this.noise(0.25, 0.08, 3000, 'highpass'); }
  startAmbient() {
    const ctx = this.ctx;
    const s = ctx.createBufferSource(); s.buffer = this.noiseBuf; s.loop = true;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 350;
    const g = ctx.createGain(); g.gain.value = 0.035;
    s.connect(f); f.connect(g); g.connect(this.master); s.start();
    this.ambient = { f, g };
  }
  setAmbience(kind) {
    if (!this.ambient || this.ambientKind === kind) return;
    this.ambientKind = kind;
    const { f, g } = this.ambient, t = this.ctx.currentTime;
    f.frequency.cancelScheduledValues(t); g.gain.cancelScheduledValues(t);
    if (kind === 'city') { f.frequency.setTargetAtTime(380, t, 0.5); g.gain.setTargetAtTime(0.045, t, 0.5); }
    else if (kind === 'hospital') { f.frequency.setTargetAtTime(220, t, 0.5); g.gain.setTargetAtTime(0.022, t, 0.5); }
    else { f.frequency.setTargetAtTime(160, t, 0.5); g.gain.setTargetAtTime(0.012, t, 0.5); }
  }
}
export const audio = new Audio();
