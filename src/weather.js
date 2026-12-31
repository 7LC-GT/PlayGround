// Driving Horizons: France — automatic dynamic weather system.
// Cycles golden hour, breezy sunshine, overcast, rain and valley mist with
// smooth transitions across the sky shader, lighting, fog, wet roads and rain.

import * as THREE from 'three';
import { clamp, smoothstep } from './utils.js';

const col = (r, g, b) => new THREE.Color(r, g, b);
const hex = (h) => new THREE.Color(h);

const RAW_STATES = [
  {
    id: 'golden', label: 'Golden Hour', icon: '☀', blurb: 'Clear skies · warm evening light',
    accent: '#ffd24a', hold: 42, transition: 9,
    sky: {
      zenith: [0.025, 0.105, 0.36], horizon: [1.12, 0.58, 0.31], ground: [0.20, 0.16, 0.13],
      sunDisc: [38, 26, 13], cloudCover: 0, cloudDark: [0.46, 0.46, 0.62], cloudLit: [1.34, 0.94, 0.70], cloudOpacity: 0.86,
    },
    sun: { color: 0xffd0a0, intensity: 3.7 },
    hemi: { sky: 0x9fc4ff, ground: 0x6e563b, intensity: 0.9 },
    rim: 0.55,
    fog: { color: 0xc79b7d, density: 0.00046 },
    exposure: 1.02, env: 0.75,
    flare: { color: [2.0, 1.3, 0.7], opacity: 0.9 },
    rain: 0, wet: 0, grip: 1.0, wind: 1.0,
  },
  {
    id: 'breezy', label: 'Breezy Sunshine', icon: '⛅', blurb: 'Sun and drifting clouds over the valley',
    accent: '#ffb347', hold: 36, transition: 9,
    sky: {
      zenith: [0.03, 0.13, 0.40], horizon: [0.82, 0.64, 0.50], ground: [0.18, 0.16, 0.14],
      sunDisc: [30, 23, 15], cloudCover: 0.26, cloudDark: [0.50, 0.52, 0.66], cloudLit: [1.25, 1.0, 0.82], cloudOpacity: 0.9,
    },
    sun: { color: 0xfff1dc, intensity: 3.4 },
    hemi: { sky: 0xa9ccff, ground: 0x705b42, intensity: 0.98 },
    rim: 0.5,
    fog: { color: 0xc4b6a2, density: 0.00055 },
    exposure: 1.04, env: 0.8,
    flare: { color: [1.9, 1.35, 0.85], opacity: 0.72 },
    rain: 0, wet: 0, grip: 1.0, wind: 1.7,
  },
  {
    id: 'overcast', label: 'Overcast', icon: '☁', blurb: 'Clouds rolling over the vineyards',
    accent: '#b9c6d6', hold: 32, transition: 9,
    sky: {
      zenith: [0.10, 0.13, 0.19], horizon: [0.44, 0.47, 0.52], ground: [0.15, 0.16, 0.17],
      sunDisc: [5, 5, 5.2], cloudCover: 0.86, cloudDark: [0.28, 0.31, 0.37], cloudLit: [0.62, 0.65, 0.70], cloudOpacity: 0.96,
    },
    sun: { color: 0xd8e1ee, intensity: 1.25 },
    hemi: { sky: 0xb4c4d9, ground: 0x5d5b55, intensity: 1.35 },
    rim: 0.35,
    fog: { color: 0x8a95a4, density: 0.00105 },
    exposure: 0.98, env: 0.55,
    flare: { color: [1.3, 1.2, 1.05], opacity: 0.06 },
    rain: 0, wet: 0.12, grip: 0.985, wind: 2.1,
  },
  {
    id: 'rain', label: 'Rain', icon: '☂', blurb: 'Wet roads · reduced grip · headlights on',
    accent: '#6fb7ff', hold: 40, transition: 9,
    sky: {
      zenith: [0.04, 0.07, 0.11], horizon: [0.24, 0.29, 0.36], ground: [0.08, 0.10, 0.12],
      sunDisc: [1.5, 1.6, 1.8], cloudCover: 1.0, cloudDark: [0.16, 0.20, 0.26], cloudLit: [0.38, 0.45, 0.54], cloudOpacity: 0.98,
    },
    sun: { color: 0xaebcd0, intensity: 0.55 },
    hemi: { sky: 0x8ea3bd, ground: 0x3c4045, intensity: 1.08 },
    rim: 0.25,
    fog: { color: 0x58697c, density: 0.00175 },
    exposure: 0.94, env: 0.42,
    flare: { color: [0.6, 0.65, 0.75], opacity: 0 },
    rain: 1.0, wet: 1.0, grip: 0.84, wind: 2.6,
  },
  {
    id: 'mist', label: 'Valley Mist', icon: '≋', blurb: 'Fog lifting over the lavender fields',
    accent: '#d9c7b0', hold: 30, transition: 9,
    sky: {
      zenith: [0.12, 0.20, 0.34], horizon: [0.82, 0.75, 0.68], ground: [0.24, 0.23, 0.22],
      sunDisc: [12, 8.5, 5.0], cloudCover: 0.4, cloudDark: [0.48, 0.48, 0.56], cloudLit: [1.15, 0.92, 0.78], cloudOpacity: 0.8,
    },
    sun: { color: 0xffe1c2, intensity: 1.85 },
    hemi: { sky: 0xd2d8ec, ground: 0x756655, intensity: 1.18 },
    rim: 0.38,
    fog: { color: 0xd3c7ba, density: 0.0022 },
    exposure: 0.99, env: 0.6,
    flare: { color: [1.8, 1.25, 0.85], opacity: 0.3 },
    rain: 0, wet: 0.42, grip: 0.92, wind: 1.2,
  },
];

function resolve(def) {
  const z = def.sky;
  return {
    id: def.id, label: def.label, icon: def.icon, blurb: def.blurb, accent: def.accent,
    hold: def.hold, transition: def.transition,
    zenith: col(...z.zenith), horizon: col(...z.horizon), ground: col(...z.ground),
    sunDisc: col(...z.sunDisc), cloudCover: z.cloudCover,
    cloudDark: col(...z.cloudDark), cloudLit: col(...z.cloudLit), cloudOpacity: z.cloudOpacity,
    sunColor: hex(def.sun.color), sunIntensity: def.sun.intensity,
    hemiSky: hex(def.hemi.sky), hemiGround: hex(def.hemi.ground), hemiIntensity: def.hemi.intensity,
    rim: def.rim,
    fogColor: hex(def.fog.color), fogDensity: def.fog.density,
    exposure: def.exposure, env: def.env,
    flareColor: col(...def.flare.color), flareOpacity: def.flare.opacity,
    rain: def.rain, wet: def.wet, grip: def.grip, wind: def.wind,
  };
}

export class WeatherSystem {
  constructor(world, scene, renderer, opts = {}) {
    this.world = world;
    this.scene = scene;
    this.renderer = renderer;
    this.states = RAW_STATES.map(resolve);
    this.byId = new Map(this.states.map((s) => [s.id, s]));
    this.from = this.states[0];
    this.to = this.states[0];
    this.index = 0;
    this.phase = 'hold';
    this.k = 1;
    this.timer = this.to.hold;
    this.transitionDur = this.to.transition;
    this.auto = true;
    this.flash = 0;
    this.lightningT = 6 + Math.random() * 5;
    this.rain = 0;
    this.wet = 0;
    this.grip = 1;
    this.headlights = 0;
    this.wind = 1;
    this.onChange = opts.onChange || null;
    this.onLightning = opts.onLightning || null;
    this._rainAlive = false;
    this._buildRain();
    this._apply(1);
  }

  get label() { return this.to.label; }

  _buildRain() {
    const quality = this.world.quality || 'medium';
    const counts = { low: 180, medium: 480, high: 760, ultra: 900 };
    const count = this.world.isSoftware ? 220 : (counts[quality] ?? 480);
    this._rainCount = count;
    this._rainData = new Float32Array(count * 4);
    const pos = new Float32Array(count * 6);
    for (let i = 0; i < count; i++) {
      const o = i * 4;
      this._rainData[o] = (Math.random() - 0.5) * 72;
      this._rainData[o + 1] = -12 + Math.random() * 38;
      this._rainData[o + 2] = (Math.random() - 0.5) * 72;
      this._rainData[o + 3] = 17 + Math.random() * 13;
    }
    const geo = new THREE.BufferGeometry();
    const attr = new THREE.BufferAttribute(pos, 3);
    attr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('position', attr);
    const mat = new THREE.LineBasicMaterial({
      color: 0xc3d9f2, transparent: true, opacity: 0, depthWrite: false, fog: false,
    });
    this._rainMat = mat;
    this._rainMesh = new THREE.LineSegments(geo, mat);
    this._rainMesh.frustumCulled = false;
    this._rainMesh.visible = false;
    this._rainMesh.renderOrder = 5;
    this.scene.add(this._rainMesh);
  }

  _seedRain(cx, cy, cz) {
    const d = this._rainData;
    for (let i = 0; i < this._rainCount; i++) {
      const o = i * 4;
      d[o] = cx + (Math.random() - 0.5) * 76;
      d[o + 1] = cy - 14 + Math.random() * 40;
      d[o + 2] = cz + (Math.random() - 0.5) * 76;
      d[o + 3] = 17 + Math.random() * 13;
    }
    this._rainCx = cx; this._rainCy = cy; this._rainCz = cz;
  }

  _updateRain(dt, camera) {
    if (!camera) return;
    const amt = this.rain;
    if (amt <= 0.004) {
      if (this._rainMesh.visible) this._rainMesh.visible = false;
      this._rainAlive = false;
      return;
    }
    this._rainMesh.visible = true;
    const cx = camera.position.x, cy = camera.position.y, cz = camera.position.z;
    if (!this._rainAlive || Math.abs(cx - this._rainCx) > 48 || Math.abs(cy - this._rainCy) > 30 || Math.abs(cz - this._rainCz) > 48) {
      this._seedRain(cx, cy, cz);
      this._rainAlive = true;
    }
    const d = this._rainData;
    const attr = this._rainMesh.geometry.attributes.position;
    const pos = attr.array;
    const windX = 3.0 * this.wind, windZ = 1.0 * this.wind;
    for (let i = 0; i < this._rainCount; i++) {
      const o = i * 4;
      let x = d[o], y = d[o + 1], z = d[o + 2];
      const sp = d[o + 3];
      y -= sp * dt; x += windX * dt; z += windZ * dt;
      const rx = x - cx, rz = z - cz;
      if (rx < -38) x += 76; else if (rx > 38) x -= 76;
      if (rz < -38) z += 76; else if (rz > 38) z -= 76;
      if (y < cy - 16) y += 40;
      d[o] = x; d[o + 1] = y; d[o + 2] = z;
      const p = i * 6;
      const L = 0.065;
      pos[p] = x; pos[p + 1] = y; pos[p + 2] = z;
      pos[p + 3] = x - windX * L; pos[p + 4] = y + sp * L; pos[p + 5] = z - windZ * L;
    }
    attr.needsUpdate = true;
    this._rainMat.opacity = clamp(amt, 0, 1) * 0.52;
  }

  _beginTransition(idx, dur) {
    const s = this.states[idx];
    if (!s) return;
    this.from = this.to;
    this.to = s;
    this.index = idx;
    this.k = 0;
    this.phase = 'transition';
    this.transitionDur = Math.max(0.01, dur);
    this.timer = this.transitionDur;
    if (s.id === 'rain') this.lightningT = 2.5 + Math.random() * 3;
    if (this.onChange) this.onChange(s);
  }

  /** Jump or blend to a named weather state. */
  force(id, duration = 1.5) {
    const idx = this.states.findIndex((s) => s.id === id);
    if (idx < 0) return;
    if (duration <= 0) {
      this.index = idx;
      this.from = this.to = this.states[idx];
      this.k = 1; this.phase = 'hold'; this.timer = this.to.hold;
      this.transitionDur = this.to.transition;
      this._apply(1);
      if (this.onChange) this.onChange(this.to);
    } else {
      this._beginTransition(idx, duration);
    }
  }

  next() {
    const idx = (this.index + 1) % this.states.length;
    this._beginTransition(idx, this.states[idx].transition);
  }

  setAuto(on) { this.auto = !!on; }

  getHud() {
    const transitioning = this.phase === 'transition';
    return {
      id: this.to.id, label: this.to.label, icon: this.to.icon, accent: this.to.accent,
      blurb: this.to.blurb, phase: this.phase,
      timer: transitioning ? Math.max(0, (1 - this.k) * this.transitionDur) : this.timer,
      auto: this.auto, rain: this.rain, wet: this.wet, grip: this.grip, headlights: this.headlights,
    };
  }

  update(dt, camera) {
    if (dt > 0) {
      if (this.phase === 'hold') {
        if (this.auto) {
          this.timer -= dt;
          if (this.timer <= 0) {
            const idx = (this.index + 1) % this.states.length;
            this._beginTransition(idx, this.states[idx].transition);
          }
        }
      } else {
        this.k = Math.min(1, this.k + dt / Math.max(0.001, this.transitionDur));
        this.timer = Math.max(0, (1 - this.k) * this.transitionDur);
        if (this.k >= 0.999) {
          this.from = this.to;
          this.k = 1;
          this.phase = 'hold';
          this.timer = this.to.hold;
          this.index = this.states.indexOf(this.to);
        }
      }
      this.flash = Math.max(0, this.flash - dt * 4.2);
      if (this.to.id === 'rain' && this.k > 0.55) {
        this.lightningT -= dt;
        if (this.lightningT <= 0) {
          this.lightningT = 5 + Math.random() * 6;
          this.flash = 1;
          if (this.onLightning) this.onLightning();
        }
      }
    }
    const k = this.phase === 'hold' ? 1 : smoothstep(0, 1, this.k);
    this._apply(k);
    this._updateRain(dt, camera);
  }

  _apply(k) {
    const a = this.from, b = this.to;
    const L = (x, y) => x + (y - x) * k;
    const w = this.world;
    const u = w.skyUniforms;
    u.zenith.value.lerpColors(a.zenith, b.zenith, k);
    u.horizon.value.lerpColors(a.horizon, b.horizon, k);
    u.groundCol.value.lerpColors(a.ground, b.ground, k);
    u.sunColor.value.copy(a.sunDisc).lerp(b.sunDisc, k);
    u.cloudCover.value = L(a.cloudCover, b.cloudCover);
    u.cloudDark.value.lerpColors(a.cloudDark, b.cloudDark, k);
    u.cloudLit.value.lerpColors(a.cloudLit, b.cloudLit, k);
    u.cloudOpacity.value = L(a.cloudOpacity, b.cloudOpacity);

    const flash = this.flash;
    if (u.flash) u.flash.value = flash;
    w.sun.color.lerpColors(a.sunColor, b.sunColor, k);
    w.hemi.color.lerpColors(a.hemiSky, b.hemiSky, k);
    w.hemi.groundColor.lerpColors(a.hemiGround, b.hemiGround, k);
    w.sun.intensity = L(a.sunIntensity, b.sunIntensity) + flash * 3.0;
    w.hemi.intensity = L(a.hemiIntensity, b.hemiIntensity) + flash * 2.2;
    w.rim.intensity = L(a.rim, b.rim) + flash * 0.8;
    w.scene.fog.color.lerpColors(a.fogColor, b.fogColor, k);
    w.scene.fog.density = L(a.fogDensity, b.fogDensity);
    w.scene.environmentIntensity = L(a.env, b.env);
    w.flare.material.opacity = clamp(L(a.flareOpacity, b.flareOpacity), 0, 1);
    w.flare.material.color.lerpColors(a.flareColor, b.flareColor, k);
    w.windSpeed = L(a.wind, b.wind);
    this.wind = w.windSpeed;
    this.renderer.toneMappingExposure = L(a.exposure, b.exposure);

    this.rain = L(a.rain, b.rain);
    this.wet = L(a.wet, b.wet);
    this.grip = L(a.grip, b.grip);
    const sunI = L(a.sunIntensity, b.sunIntensity);
    const fogD = L(a.fogDensity, b.fogDensity);
    this.headlights = clamp((1 - sunI / 3.7) * 1.05 + this.rain * 0.95 + (fogD - 0.00046) * 260, 0, 1);
    w.setWetness(this.wet);
  }
}
