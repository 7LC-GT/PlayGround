import * as THREE from 'three';
import { sampleRoad, nearestU, clamp } from './terrain.js';
import { createTrafficCar } from './car.js';

// ---------------------------------------------------------------------------
// Festival content: 6 races and 3 speed traps spread across France
// ---------------------------------------------------------------------------
export const EVENT_DEFS = [
  {
    id: 'lavender', name: 'Lavender Sprint', type: 'SPRINT', typeLabel: 'SPRINT',
    region: 'provence', roadKey: 'main', startAt: [560, 1000], length: 1600,
    color: '#ffd166', rivals: 3, rivalSpeeds: [27.6, 29.4, 31.2],
    rewardCR: 1800, rewardXP: 650, difficulty: 1, unlock: 0,
    desc: 'A flat-out blast through the lavender fields of Provence, under the festival arch and out into the golden hills.',
  },
  {
    id: 'loire', name: 'Loire Vignoble Dash', type: 'SPRINT', typeLabel: 'SPRINT',
    region: 'loire', roadKey: 'main', startAt: [-650, 520], length: 1150,
    color: '#ffb36b', rivals: 3, rivalSpeeds: [28.6, 30.4, 32.2],
    rewardCR: 2400, rewardXP: 820, difficulty: 2, unlock: 0,
    desc: 'Rolling vineyard roads beside the great châteaux of the Val de Loire. Fast sweepers reward a clean line.',
  },
  {
    id: 'paris', name: 'Lumières de Paris', type: 'SPRINT', typeLabel: 'SPRINT',
    region: 'paris', roadKey: 'main', startAt: [-1280, -360], length: 1350,
    color: '#ffd27a', rivals: 3, rivalSpeeds: [29.4, 31.4, 33.4],
    rewardCR: 3000, rewardXP: 1000, difficulty: 3, unlock: 0,
    desc: 'Grand boulevards beneath the iron lady. A quick, technical sprint through the City of Light.',
  },
  {
    id: 'alps', name: 'Alpine Ascent', type: 'HILL CLIMB', typeLabel: 'HILL CLIMB',
    region: 'alpes', roadKey: 'alps', startAt: [720, -620], length: 1150,
    color: '#9ed7ff', rivals: 3, rivalSpeeds: [24.4, 26.4, 28.4],
    rewardCR: 3600, rewardXP: 1200, difficulty: 3, unlock: 0,
    desc: 'Hairpin after hairpin, climbing from the foothills to a snow-dusted col. Momentum is everything.',
  },
  {
    id: 'cote', name: "Côte d'Azur Cruise", type: 'SPRINT', typeLabel: 'SPRINT',
    region: 'cote', roadKey: 'coast', startAt: [1460, 680], length: 1000,
    color: '#5fe0e6', rivals: 3, rivalSpeeds: [27.8, 29.6, 31.4],
    rewardCR: 3200, rewardXP: 1000, difficulty: 2, unlock: 0,
    desc: 'Azure water, palm-lined corniches and a sunset at full throttle along the Riviera.',
  },
  {
    id: 'finale', name: 'Route des Grandes Alpes', type: 'FINALE', typeLabel: 'FINALE',
    region: 'alpes', roadKey: 'main', startAt: [420, -720], length: 2300,
    color: '#c5b3ff', rivals: 4, rivalSpeeds: [28.2, 29.8, 31.4, 33.0],
    rewardCR: 5200, rewardXP: 1600, difficulty: 4, unlock: 3,
    desc: 'The Horizon Finale. Down from the high Alps, through the foothills and on toward the Riviera. Four rivals, no mercy.',
  },
];

export const TRAP_DEFS = [
  { id: 'trap-lavande', name: 'Lavande Burn', region: 'provence', roadKey: 'main', at: [-90, 650], color: '#63e6b0', rewardCR: 500, rewardXP: 200 },
  { id: 'trap-loire', name: 'Loire Straight', region: 'loire', roadKey: 'main', at: [-900, 340], color: '#63e6b0', rewardCR: 650, rewardXP: 250 },
  { id: 'trap-riviera', name: 'Riviera Corniche', region: 'cote', roadKey: 'coast', at: [1500, 880], color: '#63e6b0', rewardCR: 800, rewardXP: 300 },
];

export const RIVAL_ROSTER = [
  { name: 'Camille Laurent', color: '#c9483e' },
  { name: 'Étienne Moreau', color: '#e2b23c' },
  { name: 'Sofia Bellini', color: '#dfe2e8' },
  { name: 'Luc Marchand', color: '#2f8f72' },
  { name: 'Aya Nakamura', color: '#8b63d6' },
];

const CHECKPOINT_COUNT = [0, 4, 4, 4, 4, 4, 5];
const CHECKPOINT_RADIUS = 15;

function buildRoute(road, uStart, length, steps = 64) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const p = sampleRoad(road, uStart + (i / steps) * length / road.length);
    pts.push([p.x, p.z]);
  }
  return pts;
}

export function buildEvents(roads) {
  return EVENT_DEFS.map((def) => {
    const road = roads[def.roadKey];
    const uStart = nearestU(road, def.startAt[0], def.startAt[1]);
    const nCp = CHECKPOINT_COUNT[def.rivals] || 4;
    const checkpoints = [];
    for (let k = 1; k <= nCp; k++) {
      const dist = (def.length * k) / nCp;
      const p = sampleRoad(road, uStart + dist / road.length);
      checkpoints.push({ dist, x: p.x, z: p.z, y: p.y, yaw: p.yaw, isFinish: k === nCp });
    }
    const start = sampleRoad(road, uStart);
    const markerSample = sampleRoad(road, uStart, 8.0);
    const isOpen = !road.closed;
    const uAt = (dist) => uStart + dist / road.length;
    return {
      ...def,
      road, roadClosed: road.closed, uStart, uAt, start, checkpoints,
      startPos: { x: start.x, z: start.z, yaw: start.yaw },
      markerPos: { x: markerSample.x, z: markerSample.z },
      lengthKm: def.length / 1000,
      route: buildRoute(road, uStart, def.length),
    };
  });
}

export function buildTraps(roads) {
  return TRAP_DEFS.map((def) => {
    const road = roads[def.roadKey];
    const u = nearestU(road, def.at[0], def.at[1]);
    const p = sampleRoad(road, u);
    const side = sampleRoad(road, u, 6.5);
    return {
      ...def, road, u,
      x: p.x, z: p.z, y: p.y, yaw: p.yaw,
      markerPos: { x: side.x, z: side.z },
      startPos: { x: p.x, z: p.z, yaw: p.yaw },
    };
  });
}

export function ordinal(n) {
  const s = ['TH', 'ST', 'ND', 'RD'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

// ---------------------------------------------------------------------------
// Race session: countdown, rivals, checkpoints, timing and classification
// ---------------------------------------------------------------------------
export class RaceSession {
  constructor(scene, roads, car, callbacks = {}) {
    this.scene = scene;
    this.roads = roads;
    this.car = car;
    this.cb = callbacks;
    this.active = false;
    this.phase = 'idle';
    this.event = null;
    this.time = 0;
    this.clock = 0;
    this.nextCp = 0;
    this.playerProgress = 0;
    this.position = 1;
    this.topSpeed = 0;
    this.rivals = [];
    this.gates = [];
    this.rivalPool = [];
    this.countdownT = 0;
    this.lastCount = 0;
    this.gateGeos = null;
  }

  _makeGateResources() {
    if (this.gateGeos) return;
    this.gateGeos = {
      ring: new THREE.TorusGeometry(6.2, 0.32, 10, 56),
      glow: new THREE.TorusGeometry(6.2, 1.05, 8, 40),
      beam: new THREE.CylinderGeometry(0.5, 1.0, 90, 10, 1, true),
      gem: new THREE.OctahedronGeometry(0.85, 0),
    };
  }

  _spawnGates(event) {
    this._makeGateResources();
    for (let i = 0; i < event.checkpoints.length; i++) {
      const cp = event.checkpoints[i];
      const g = new THREE.Group();
      g.position.set(cp.x, cp.y + 0.05, cp.z);
      g.rotation.y = cp.yaw;
      const col = cp.isFinish ? new THREE.Color(0.5, 3.4, 1.5) : new THREE.Color(3.4, 2.2, 0.55);
      const ringMat = new THREE.MeshBasicMaterial({
        color: col, transparent: true, opacity: 0.95, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
      });
      const glowMat = new THREE.MeshBasicMaterial({
        color: col.clone().multiplyScalar(0.35), transparent: true, opacity: 0.32, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
      });
      const ring = new THREE.Mesh(this.gateGeos.ring, ringMat);
      ring.position.y = 6.2;
      g.add(ring);
      const glow = new THREE.Mesh(this.gateGeos.glow, glowMat);
      glow.position.y = 6.2;
      g.add(glow);
      // ground marker rings
      const baseMat = new THREE.MeshBasicMaterial({
        color: col.clone().multiplyScalar(0.6), transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
      });
      const baseRing = new THREE.Mesh(new THREE.RingGeometry(6.7, 7.15, 48), baseMat);
      baseRing.rotation.x = -Math.PI / 2;
      baseRing.position.y = 0.16;
      g.add(baseRing);
      // far-visible light pillar
      const beamMat = new THREE.MeshBasicMaterial({
        color: col.clone().multiplyScalar(0.55), transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
      });
      const beam = new THREE.Mesh(this.gateGeos.beam, beamMat);
      beam.position.y = 45;
      g.add(beam);
      const gem = new THREE.Mesh(this.gateGeos.gem, new THREE.MeshBasicMaterial({ color: col.clone().multiplyScalar(1.6), fog: false }));
      gem.position.y = 14.5;
      g.add(gem);
      g.visible = false;
      this.scene.add(g);
      this.gates.push({ group: g, ring, glow, gem, baseRing, mats: [ringMat, glowMat, baseMat, beamMat, gem.material], baseGeo: baseRing.geometry });
    }
  }

  _disposeGates() {
    for (const gate of this.gates) {
      this.scene.remove(gate.group);
      gate.baseGeo.dispose();
      gate.mats.forEach((m) => m.dispose());
    }
    this.gates = [];
  }

  _ensureRivalCars(max) {
    while (this.rivalPool.length < max) {
      const idx = this.rivalPool.length;
      const api = createTrafficCar(this.scene, RIVAL_ROSTER[idx % RIVAL_ROSTER.length].color);
      api.setVisible(false);
      this.rivalPool.push(api);
    }
  }

  _gridSlots(total) {
    const slots = [];
    const rows = Math.ceil(total / 2);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < 2; c++) {
        if (slots.length >= total) break;
        slots.push({ dist: -(6.5 + r * 6.8), lat: c === 0 ? -1.85 : 1.85 });
      }
    }
    return slots;
  }

  start(event) {
    this.dispose();
    this.event = event;
    this.active = true;
    this.phase = 'countdown';
    this.time = 0;
    this.clock = 0;
    this.nextCp = 0;
    this.position = event.rivals + 1;
    this.topSpeed = 0;
    this.playerFinished = false;
    this.rivals = [];
    this.lastCount = 0;

    const road = event.road;
    const uAt = event.uAt;
    const totalRacers = event.rivals + 1;
    const slots = this._gridSlots(totalRacers);
    const playerSlot = slots[slots.length - 1];
    this.playerGridDist = playerSlot.dist;
    this.playerProgress = playerSlot.dist;

    const s0 = sampleRoad(road, uAt(0));
    this.startPoint = { dist: 0, x: s0.x, z: s0.z };

    // Player on the grid (back of the pack)
    const ps = sampleRoad(road, uAt(playerSlot.dist), playerSlot.lat);
    this.car.reset(ps.x, ps.z, ps.yaw);
    this.carGrid = { x: ps.x, z: ps.z, yaw: ps.yaw };

    // Rivals
    this._ensureRivalCars(event.rivals);
    this.rivalPool.forEach((api, i) => api.setVisible(i < event.rivals));
    for (let i = 0; i < event.rivals; i++) {
      const slot = slots[i];
      const roster = RIVAL_ROSTER[i % RIVAL_ROSTER.length];
      const base = (event.rivalSpeeds[i] ?? event.rivalSpeeds[event.rivalSpeeds.length - 1]) + ((i * 37) % 7) * 0.07 - 0.2;
      const r = {
        name: roster.name, color: roster.color, car: this.rivalPool[i],
        base, speed: 0, progress: slot.dist, lane: slot.lat, finished: false, finishTime: Infinity,
        reaction: 0.12 + i * 0.11, x: 0, z: 0, startDist: slot.dist,
        targetSpeed: base,
      };
      // initial pose
      const p = sampleRoad(road, uAt(r.progress), r.lane);
      r.x = p.x; r.z = p.z;
      r.car.setPose(p.x, p.z, p.yaw, 0);
      this.rivals.push(r);
    }

    this.player = { name: 'You', color: '#3e7bff', finished: false, finishTime: Infinity, progress: this.playerProgress, me: true };

    // Checkpoint gates
    this._spawnGates(event);
    if (this.gates.length) this.gates[0].group.visible = true;

    // Countdown
    this.countdownT = 3.75;
    this.lastCount = 4;
    this._countdownLabel = '3';
    this.cb.onStart?.(this);
    this.cb.onCountdown?.('3', false);
  }

  update(dt) {
    if (!this.active) return;
    this.clock += dt;

    if (this.phase === 'countdown') {
      this.countdownT -= dt;
      const count = Math.ceil(this.countdownT);
      if (this.countdownT <= 0) {
        this.phase = 'racing';
        this.time = 0;
        this.cb.onGo?.();
      } else if (count !== this.lastCount) {
        this.lastCount = count;
        this._countdownLabel = String(count);
        this.cb.onCountdown?.(String(count), false);
      }
      this._updateRivalVisuals(dt);
      this._updateGateVisuals();
      return;
    }

    if (this.phase !== 'racing') {
      this._updateGateVisuals();
      return;
    }

    this.time += dt;
    const car = this.car;
    this.topSpeed = Math.max(this.topSpeed, car.speedKmh);

    // player distance estimate from the previous checkpoint anchor
    const cp = this.event.checkpoints[this.nextCp];
    if (cp) {
      const anchor = this.nextCp === 0 ? this.startPoint : this.event.checkpoints[this.nextCp - 1];
      const fromAnchor = Math.hypot(car.x - anchor.x, car.z - anchor.z);
      const guess = anchor.dist + fromAnchor;
      if (guess > this.playerProgress) this.playerProgress = Math.min(cp.dist, guess);

      const dx = car.x - cp.x, dz = car.z - cp.z;
      if (dx * dx + dz * dz < CHECKPOINT_RADIUS * CHECKPOINT_RADIUS) {
        this.playerProgress = cp.dist;
        const passed = cp;
        this.nextCp++;
        if (this.nextCp >= this.event.checkpoints.length) {
          this._finish();
          return;
        }
        this.cb.onCheckpoint?.({ index: this.nextCp, total: this.event.checkpoints.length, cp: passed });
        if (this.gates[this.nextCp - 1]) this.gates[this.nextCp - 1].group.visible = false;
        if (this.gates[this.nextCp]) this.gates[this.nextCp].group.visible = true;
      }
    }

    this._updateRivals(dt);
    this._updateRivalVisuals(dt);
    this._updateGateVisuals();

    // live position
    const ahead = this.rivals.filter((r) => r.finished || r.progress > this.playerProgress).length;
    this.position = Math.min(this.rivals.length + 1, ahead + 1);
  }

  _updateRivals(dt) {
    const total = this.event.length;
    const playerProg = this.playerProgress;
    for (const r of this.rivals) {
      if (r.finished) continue;
      let target = r.base;
      const delta = r.progress - playerProg;
      if (delta > 55) target *= 0.93;
      else if (delta < -55) target *= 1.065;
      // small lift-off in the last metres so they don't overshoot wildly
      const remain = total - r.progress;
      if (remain < 12) target = Math.max(8, target * clamp(remain / 12, 0.3, 1));
      if (this.time < r.reaction) target = 0;
      const diff = target - r.speed;
      r.speed += clamp(diff, -10 * dt, 5.6 * dt);
      r.progress += r.speed * dt;
      if (r.progress >= total) {
        r.progress = total;
        r.finished = true;
        r.finishTime = this.time;
        r.speed = 0;
        r.targetSpeed = 0;
      }
      r.targetSpeed = target;
    }
  }

  _updateRivalVisuals(dt) {
    const road = this.event.road;
    const uAt = this.event.uAt;
    for (const r of this.rivals) {
      if (!r.car.group.visible) continue;
      const p = sampleRoad(road, uAt(r.progress), r.lane);
      r.x = p.x; r.z = p.z;
      r.car.setPose(p.x, p.z, p.yaw, 0);
      r.car.roll(dt, r.speed || 0);
    }
  }

  _updateGateVisuals() {
    for (let i = 0; i < this.gates.length; i++) {
      const gate = this.gates[i];
      if (!gate.group.visible) continue;
      const active = i === this.nextCp;
      const pulse = 1 + Math.sin(this.clock * 4.2 + i) * (active ? 0.035 : 0);
      gate.ring.scale.setScalar(pulse);
      gate.glow.scale.setScalar(pulse * (1 + Math.sin(this.clock * 2.6) * 0.04));
      gate.gem.rotation.y = this.clock * 1.8;
      gate.gem.position.y = 14.5 + Math.sin(this.clock * 2.4) * 0.5;
      if (gate.baseRing) gate.baseRing.rotation.z = this.clock * 0.3;
    }
  }

  _finish() {
    this.phase = 'finished';
    const total = this.event.length;
    const time = this.time;
    this.player.finished = true;
    this.player.finishTime = time;
    this.player.progress = total;
    this.playerProgress = total;

    const rows = [];
    rows.push({ name: 'You', color: '#3e7bff', time, me: true, est: false });
    for (const r of this.rivals) {
      let t;
      if (r.finished) t = r.finishTime;
      else t = time + (total - r.progress) / Math.max(9, r.speed || r.base * 0.7);
      rows.push({ name: r.name, color: r.color, time: t, me: false, est: !r.finished });
    }
    rows.sort((a, b) => a.time - b.time);
    const place = rows.findIndex((r) => r.me) + 1;
    this.position = place;

    const event = this.event;
    const rewardFactor = [0.4, 0.55, 0.72, 0.86, 1.0][Math.min(4, place - 1)];
    const stars = place === 1 ? 3 : place === 2 ? 2 : place === 3 ? 1 : 0;

    this.lastResult = {
      event, time, place, totalRacers: rows.length, rows, stars,
      topSpeed: Math.round(this.topSpeed),
      credits: Math.round(event.rewardCR * rewardFactor),
      xp: Math.round(event.rewardXP * rewardFactor),
      isBest: false, improved: false,
    };
    this.cb.onFinish?.(this.lastResult);
  }

  /** Called by main when the player presses R and the car is recovered to the road. */
  onPlayerRecovered() {
    // Player progress is monotonic, so a recovery never counts as forward progress
    // unless the car was genuinely between checkpoints. Nothing to do.
  }

  /** Racer positions for the minimap. */
  racerStates() {
    if (!this.active) return [];
    const list = this.rivals.map((r) => ({ x: r.x, z: r.z, color: r.color, me: false }));
    list.push({ x: this.car.x, z: this.car.z, color: '#ffffff', me: true });
    return list;
  }

  currentCheckpoint() {
    if (!this.active || this.phase === 'finished') return null;
    return this.event.checkpoints[this.nextCp] || null;
  }

  dispose() {
    this.active = false;
    this.phase = 'idle';
    this._disposeGates();
    for (const r of this.rivals) r.car?.setVisible(false);
    this.rivals = [];
    this.rivalPool.forEach((api) => api.setVisible(false));
    this.currentRaceEvent = null;
    this.nextCp = 0;
  }
}
