// Lightweight synthesized engine, tyres, wind and UI sounds (Web Audio API).
export class GameAudio {
  constructor() {
    this.ctx = null;
    this.ready = false;
    this.muted = false;
    this.volume = 0.8;
  }

  init() {
    if (this.ready) { this.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      const ctx = new AC();
      this.ctx = ctx;
      const master = ctx.createGain();
      master.gain.value = this.volume;
      master.connect(ctx.destination);
      this.master = master;

      // --- Engine ---
      const engineGain = ctx.createGain(); engineGain.gain.value = 0;
      const filter = ctx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 700; filter.Q.value = 3.5;
      const shaper = ctx.createWaveShaper();
      const curve = new Float32Array(1024);
      for (let i = 0; i < 1024; i++) { const x = i / 512 - 1; curve[i] = Math.tanh(x * 2.2) * 0.8; }
      shaper.curve = curve;
      filter.connect(shaper); shaper.connect(engineGain); engineGain.connect(master);
      const mkOsc = (type, gain, detune = 0) => {
        const o = ctx.createOscillator(); o.type = type; o.detune.value = detune;
        const g = ctx.createGain(); g.gain.value = gain;
        o.connect(g); g.connect(filter); o.start();
        return { o, g };
      };
      this.osc1 = mkOsc('sawtooth', 0.55);
      this.osc2 = mkOsc('square', 0.3, -1400);
      this.osc3 = mkOsc('sawtooth', 0.22, 1200);
      this.osc4 = mkOsc('sine', 0.5, 0);
      this.engineGain = engineGain; this.engineFilter = filter;

      // --- Noise buffer ---
      const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      this.noiseBuf = buf;
      const mkNoise = (type, freq, q, gain) => {
        const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
        const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
        const g = ctx.createGain(); g.gain.value = gain;
        src.connect(f); f.connect(g); g.connect(master); src.start();
        return { src, f, g };
      };
      this.squeal = mkNoise('bandpass', 2000, 7, 0);
      this.wind = mkNoise('lowpass', 520, 0.8, 0);
      this.rumble = mkNoise('lowpass', 150, 1.0, 0);
      this.rain = mkNoise('bandpass', 1400, 0.45, 0);
      this.ready = true;
    } catch (err) {
      console.warn('Audio init failed', err);
    }
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
  }

  setMuted(m) {
    this.muted = m;
    if (this.master) this.master.gain.setTargetAtTime(m ? 0 : this.volume, this.ctx.currentTime, 0.05);
  }

  setRain(amount, active = true) {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const a = active ? Math.max(0, Math.min(1, amount)) : 0;
    this.rain.g.gain.setTargetAtTime(a * 0.13, t, 0.6);
    this.rain.f.frequency.setTargetAtTime(950 + a * 850, t, 0.5);
  }

  update({ rpm = 950, throttle = 0, speed = 0, screech = 0, offroad = 0, active = true, gear = 1 }) {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime;
    if (!active) {
      this.engineGain.gain.setTargetAtTime(0, t, 0.15);
      this.squeal.g.gain.setTargetAtTime(0, t, 0.1);
      this.wind.g.gain.setTargetAtTime(0, t, 0.2);
      this.rumble.g.gain.setTargetAtTime(0, t, 0.1);
      return;
    }
    const rpmN = Math.min(1.2, rpm / 7800);
    const base = 42 + rpm * 0.04;
    this.osc1.o.frequency.setTargetAtTime(base, t, 0.03);
    this.osc2.o.frequency.setTargetAtTime(base * 0.5, t, 0.03);
    this.osc3.o.frequency.setTargetAtTime(base * 1.51, t, 0.03);
    this.osc4.o.frequency.setTargetAtTime(base * 0.25, t, 0.03);
    const cutoff = 380 + throttle * 1700 + rpmN * 1400;
    this.engineFilter.frequency.setTargetAtTime(cutoff, t, 0.05);
    const load = 0.035 + throttle * 0.075 + Math.min(0.035, speed * 0.0012);
    this.engineGain.gain.setTargetAtTime(load, t, 0.06);
    this.squeal.g.gain.setTargetAtTime(Math.min(0.16, screech * 0.15), t, 0.05);
    this.squeal.f.frequency.setTargetAtTime(1700 + speed * 16, t, 0.08);
    const sp = Math.min(1, speed / 62);
    this.wind.g.gain.setTargetAtTime(sp * sp * 0.16, t, 0.15);
    this.wind.f.frequency.setTargetAtTime(350 + sp * 800, t, 0.2);
    this.rumble.g.gain.setTargetAtTime(Math.min(0.2, offroad * Math.min(1, speed / 20) * 0.2), t, 0.08);
  }

  beep(freq = 620, dur = 0.14, vol = 0.18, type = 'sine') {
    if (!this.ready || this.muted) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const o = ctx.createOscillator(); o.type = type; o.frequency.value = freq;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.03);
  }

  chord(freqs, dur = 0.6, vol = 0.1, spacing = 0.06) {
    freqs.forEach((f, i) => setTimeout(() => this.beep(f, dur, vol, 'triangle'), i * spacing * 1000));
  }

  click() { this.beep(520, 0.05, 0.08, 'triangle'); this.beep(780, 0.07, 0.06, 'sine'); }
  countdown(go = false) { if (go) this.beep(980, 0.45, 0.2, 'triangle'); else this.beep(520, 0.18, 0.16, 'triangle'); }
  success() { this.chord([523.25, 659.25, 783.99, 1046.5], 0.55, 0.11, 0.09); }
  fail() { this.chord([330, 277, 220], 0.5, 0.1, 0.12); }

  thunder() {
    if (!this.ready || this.muted || !this.noiseBuf) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const src = ctx.createBufferSource(); src.buffer = this.noiseBuf; src.loop = true;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass';
    f.frequency.setValueAtTime(260, t);
    f.frequency.exponentialRampToValueAtTime(55, t + 1.5);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.32, t + 0.05);
    g.gain.exponentialRampToValueAtTime(0.001, t + 1.7);
    src.connect(f); f.connect(g); g.connect(this.master);
    src.start(t); src.stop(t + 1.8);
  }
}
