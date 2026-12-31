// Procedural engine, tyres, wind, UI chimes and a soft French-electro pad.
// Everything is synthesized with the Web Audio API — no audio files needed.
export class GameAudio {
  constructor() {
    this.ctx = null;
    this.ready = false;
    this.muted = false;
    this.volume = 0.7;
    this.musicOn = true;
    this.musicTimer = null;
    this.chordIndex = 0;
    this.started = false;
  }

  start() {
    if (this.started) { this.ctx?.resume?.(); return; }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.started = true;
      const ctx = this.ctx;
      this.master = ctx.createGain();
      this.master.gain.value = this.muted ? 0 : this.volume;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -16; comp.knee.value = 22; comp.ratio.value = 4; comp.attack.value = 0.005; comp.release.value = 0.25;
      this.master.connect(comp); comp.connect(ctx.destination);

      // noise buffer shared by wind / tyres / impacts
      const len = ctx.sampleRate * 2;
      this.noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;

      // --- Engine ---
      this.engineGain = ctx.createGain(); this.engineGain.gain.value = 0.0;
      this.engineFilter = ctx.createBiquadFilter(); this.engineFilter.type = 'lowpass'; this.engineFilter.frequency.value = 500; this.engineFilter.Q.value = 1.6;
      this.engineFilter.connect(this.engineGain); this.engineGain.connect(this.master);
      this.osc1 = ctx.createOscillator(); this.osc1.type = 'sawtooth'; this.osc1.frequency.value = 48;
      this.osc2 = ctx.createOscillator(); this.osc2.type = 'square'; this.osc2.frequency.value = 24;
      this.osc3 = ctx.createOscillator(); this.osc3.type = 'sine'; this.osc3.frequency.value = 96;
      const g1 = ctx.createGain(); g1.gain.value = 0.5;
      const g2 = ctx.createGain(); g2.gain.value = 0.24;
      const g3 = ctx.createGain(); g3.gain.value = 0.35;
      this.osc1.connect(g1); g1.connect(this.engineFilter);
      this.osc2.connect(g2); g2.connect(this.engineFilter);
      this.osc3.connect(g3); g3.connect(this.engineFilter);
      this.osc1.start(); this.osc2.start(); this.osc3.start();
      // rasp noise layer
      const engNoise = ctx.createBufferSource(); engNoise.buffer = this.noiseBuf; engNoise.loop = true;
      const engNoiseFilter = ctx.createBiquadFilter(); engNoiseFilter.type = 'bandpass'; engNoiseFilter.frequency.value = 180; engNoiseFilter.Q.value = 0.9;
      this.engNoiseGain = ctx.createGain(); this.engNoiseGain.gain.value = 0.0;
      engNoise.connect(engNoiseFilter); engNoiseFilter.connect(this.engNoiseGain); this.engNoiseGain.connect(this.master);
      engNoise.start();

      // --- Wind ---
      const wind = ctx.createBufferSource(); wind.buffer = this.noiseBuf; wind.loop = true;
      this.windFilter = ctx.createBiquadFilter(); this.windFilter.type = 'bandpass'; this.windFilter.frequency.value = 500; this.windFilter.Q.value = 0.55;
      this.windGain = ctx.createGain(); this.windGain.gain.value = 0;
      wind.connect(this.windFilter); this.windFilter.connect(this.windGain); this.windGain.connect(this.master);
      wind.start();

      // --- Tyre squeal ---
      const tire = ctx.createBufferSource(); tire.buffer = this.noiseBuf; tire.loop = true;
      this.tireFilter = ctx.createBiquadFilter(); this.tireFilter.type = 'bandpass'; this.tireFilter.frequency.value = 1150; this.tireFilter.Q.value = 2.2;
      this.tireGain = ctx.createGain(); this.tireGain.gain.value = 0;
      tire.connect(this.tireFilter); this.tireFilter.connect(this.tireGain); this.tireGain.connect(this.master);
      tire.start();
      // off-road rumble
      const rumble = ctx.createBufferSource(); rumble.buffer = this.noiseBuf; rumble.loop = true;
      const rumbleFilter = ctx.createBiquadFilter(); rumbleFilter.type = 'lowpass'; rumbleFilter.frequency.value = 190;
      this.rumbleGain = ctx.createGain(); this.rumbleGain.gain.value = 0;
      rumble.connect(rumbleFilter); rumbleFilter.connect(this.rumbleGain); this.rumbleGain.connect(this.master);
      rumble.start();

      // --- Music bus ---
      this.musicGain = ctx.createGain(); this.musicGain.gain.value = 0;
      const musicFilter = ctx.createBiquadFilter(); musicFilter.type = 'lowpass'; musicFilter.frequency.value = 1500; musicFilter.Q.value = 0.4;
      this.musicGain.connect(musicFilter); musicFilter.connect(this.master);
      this.musicGain.gain.setTargetAtTime(this.musicOn ? 0.42 : 0.0, ctx.currentTime, 1.2);
      this.ready = true;
      this.ctx.resume?.();
      this._scheduleChord();
    } catch (err) {
      console.warn('Audio unavailable', err);
      this.ready = false;
    }
  }

  _chords() {
    // Dmaj9 – Bm9 – Gmaj7 – A6/9 (dreamy, sun-drenched)
    return [
      [73.42, 110.0, 185.0, 277.18, 329.63, 369.99],
      [61.74, 92.5, 146.83, 220.0, 277.18, 329.63],
      [49.0, 98.0, 146.83, 196.0, 246.94, 293.66],
      [55.0, 110.0, 164.81, 246.94, 277.18, 329.63],
    ];
  }

  _scheduleChord() {
    if (!this.ready || !this.ctx) return;
    const ctx = this.ctx;
    const chord = this._chords()[this.chordIndex % 4];
    const now = ctx.currentTime + 0.05, dur = 5.4;
    chord.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = i < 2 ? 'triangle' : 'sine';
      osc.frequency.value = freq;
      osc.detune.value = (i % 2 ? 1 : -1) * (2 + i);
      const g = ctx.createGain();
      const level = (i < 2 ? 0.10 : 0.062) * (i === chord.length - 1 ? 0.7 : 1);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(level, now + 1.4);
      g.gain.setValueAtTime(level, now + dur - 2.0);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur + 0.8);
      osc.connect(g); g.connect(this.musicGain);
      osc.start(now); osc.stop(now + dur + 1.0);
    });
    // gentle plucked arpeggio on top
    const arp = [chord[3] * 2, chord[4] * 2, chord[5] * 2, chord[4] * 2, chord[2] * 2, chord[3] * 2, chord[4] * 2, chord[3] * 2];
    arp.forEach((f, i) => {
      const t = now + 0.5 + i * 0.62;
      const osc = ctx.createOscillator(); osc.type = 'triangle'; osc.frequency.value = f;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.035, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);
      const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      if (pan) { pan.pan.value = (i % 2 ? 0.35 : -0.35); osc.connect(g); g.connect(pan); pan.connect(this.musicGain); }
      else { osc.connect(g); g.connect(this.musicGain); }
      osc.start(t); osc.stop(t + 1.2);
    });
    this.chordIndex++;
    this.musicTimer = setTimeout(() => this._scheduleChord(), 5200);
  }

  updateEngine(state) {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const rpm = Math.max(0.08, Math.min(1, state.rpm || 0.1));
    const thr = Math.max(0, Math.min(1, state.throttle || 0));
    const speed = Math.max(0, state.speed || 0);
    const f = 40 + rpm * 208 + (state.gear || 1) * 1.2;
    this.osc1.frequency.setTargetAtTime(f, t, 0.045);
    this.osc2.frequency.setTargetAtTime(f * 0.5, t, 0.05);
    this.osc3.frequency.setTargetAtTime(f * 2.01, t, 0.045);
    this.engineFilter.frequency.setTargetAtTime(260 + rpm * 1750 + thr * 650, t, 0.06);
    const engVol = state.active ? 0.032 + thr * 0.035 + rpm * 0.026 : 0.0;
    this.engineGain.gain.setTargetAtTime(engVol, t, 0.08);
    this.engNoiseGain.gain.setTargetAtTime(state.active ? 0.012 + thr * 0.02 : 0, t, 0.1);
    this.windFilter.frequency.setTargetAtTime(320 + speed * 11, t, 0.2);
    this.windGain.gain.setTargetAtTime(Math.min(0.085, (speed / 65) * 0.075), t, 0.22);
    const drift = Math.max(0, Math.min(1, state.drift || 0));
    this.tireGain.gain.setTargetAtTime(state.active ? drift * 0.055 * Math.min(1, speed / 12) : 0, t, 0.06);
    this.tireFilter.frequency.setTargetAtTime(950 + drift * 520, t, 0.08);
    this.rumbleGain.gain.setTargetAtTime(state.active && state.offroad ? Math.min(0.11, speed / 40 * 0.1) : 0, t, 0.1);
  }

  setMuted(m) {
    this.muted = m;
    if (this.master) this.master.gain.setTargetAtTime(m ? 0 : this.volume, this.ctx.currentTime, 0.05);
  }
  toggleMute() { this.setMuted(!this.muted); return this.muted; }
  setMusic(on) {
    this.musicOn = on;
    if (this.musicGain) this.musicGain.gain.setTargetAtTime(on ? 0.42 : 0.0, this.ctx.currentTime, 0.4);
  }

  tone(freq, dur = 0.12, type = 'sine', gain = 0.18, slideTo = null, delay = 0) {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime + delay;
    const osc = ctx.createOscillator(); osc.type = type; osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g); g.connect(this.master);
    osc.start(t); osc.stop(t + dur + 0.03);
  }
  click() { this.tone(620, 0.06, 'triangle', 0.10, 880); }
  hover() { this.tone(480, 0.04, 'sine', 0.045, 540); }
  countdown(isGo = false) {
    if (isGo) {
      this.tone(880, 0.45, 'square', 0.2, 1320);
      this.tone(1320, 0.5, 'triangle', 0.1, 1760, 0.04);
    } else {
      this.tone(440, 0.16, 'square', 0.16, 440);
    }
  }
  checkpoint() { this.tone(760, 0.12, 'triangle', 0.16, 1140); this.tone(1140, 0.16, 'triangle', 0.1, 1520, 0.07); }
  bestLap() { [660, 880, 1100, 1320].forEach((f, i) => this.tone(f, 0.22, 'triangle', 0.14, null, i * 0.09)); }
  finish(win = true) {
    const notes = win ? [523.25, 659.25, 783.99, 1046.5, 1318.5] : [440, 523.25, 659.25, 523.25];
    notes.forEach((f, i) => { this.tone(f, 0.35, 'triangle', 0.18, null, i * 0.11); this.tone(f * 0.5, 0.4, 'sine', 0.1, null, i * 0.11); });
  }
  crash(intensity = 1) {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const src = ctx.createBufferSource(); src.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(700, t); f.frequency.exponentialRampToValueAtTime(120, t + 0.25);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(Math.min(0.45, 0.16 + intensity * 0.05), t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
    src.connect(f); f.connect(g); g.connect(this.master); src.start(t); src.stop(t + 0.4);
    this.tone(90, 0.22, 'sine', 0.25 * Math.min(1, intensity * 0.5), 45);
  }
  splash() {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const src = ctx.createBufferSource(); src.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.setValueAtTime(1500, t); f.frequency.exponentialRampToValueAtTime(420, t + 0.5); f.Q.value = 0.7;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.25, t + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);
    src.connect(f); f.connect(g); g.connect(this.master); src.start(t); src.stop(t + 0.7);
  }
  speedTrap() { [990, 1320, 1760].forEach((f, i) => this.tone(f, 0.16, 'sine', 0.16, null, i * 0.06)); }
}
