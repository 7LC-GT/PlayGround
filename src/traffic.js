// Driving Horizons: France — civilian traffic cruising the valley roads.
// Cars keep to their right-hand lane, travel in both directions, slow for
// corners and other vehicles, and can be bumped into by the player.

import { Vehicle } from './vehicle.js';
import { createCarLodProxy } from './carModel.js';
import { terrainHeight } from './terrain.js';
import { sampleRoute } from './events.js';
import { clamp, damp, angleDiff } from './utils.js';

const LANE = 1.75;

const TRAFFIC_DEFS = [
  // Route de la Vallée — two cars each way, spread around the long loop.
  { route: 'grand', start: 0.08, dir: 1, color: 0xdfe3e8, stripe: 0x252a32, accent: 0x252a32, pace: 0.9, plate: 'DH 204 · FR' },
  { route: 'grand', start: 0.36, dir: -1, color: 0x8e9bab, stripe: 0x1e242d, accent: 0x1e242d, pace: 0.84, plate: 'DH 417 · FR' },
  { route: 'grand', start: 0.62, dir: 1, color: 0x8a3440, stripe: 0xece7da, accent: 0x2a1c1e, pace: 0.94, plate: 'DH 532 · FR', model: 'kestrel-r' },
  { route: 'grand', start: 0.87, dir: -1, color: 0x466254, stripe: 0xe6e2d6, accent: 0x1c241f, pace: 0.8, plate: 'DH 688 · FR' },
  // Route des Lavandes — one car in each direction.
  { route: 'circuit', start: 0.06, dir: 1, color: 0xd4c5a2, stripe: 0x3a3328, accent: 0x3a3328, pace: 0.86, plate: 'DH 731 · FR' },
  { route: 'circuit', start: 0.56, dir: -1, color: 0x5d6878, stripe: 0xd9dde3, accent: 0x20242b, pace: 0.9, plate: 'DH 846 · FR' },
];

export class TrafficCars {
  constructor(scene, world) {
    this.scene = scene;
    this.world = world;
    this.items = [];
    this.visible = false;
    const lowTier = world.isSoftware || world.quality === 'low';
    this.lodNear = lowTier ? 26 : world.quality === 'ultra' ? 72 : world.quality === 'high' ? 60 : 48;
    this.lodFar = lowTier ? 190 : world.quality === 'ultra' ? 420 : world.quality === 'high' ? 360 : 300;
    for (let i = 0; i < TRAFFIC_DEFS.length; i++) {
      const def = TRAFFIC_DEFS[i];
      const route = world.routes[def.route];
      if (!route) continue;
      const model = lowTier ? 'nocturne-street' : (def.model || 'nocturne-street');
      const v = new Vehicle(scene, {
        color: def.color, stripe: def.stripe, accent: def.accent,
        plate: def.plate, model, simple: true, isPlayer: false,
      });
      v.root.visible = false;
      v.root.traverse((o) => { if (o.isMesh) o.castShadow = false; });
      const lod = createCarLodProxy({ color: def.color, stripe: def.stripe, model });
      lod.root.visible = false;
      scene.add(lod.root);
      const dir = def.dir || 1;
      const lane = dir > 0 ? -LANE : LANE;
      const item = {
        route, dir, vehicle: v, lod, color: def.color, lane, pace: def.pace,
        cum: route.length * def.start, lateral: lane, avoid: 0,
        speed: 10, wobble: i * 1.7 + 0.4, x: 0, z: 0, vx: 0, vz: 0,
        heading: 0, steer: 0, steerTarget: 0, roll: 0, rollTarget: 0,
        braking: false, spin: 0, contactCooldown: 0,
      };
      this.items.push(item);
      this._place(item, 0, true);
    }
  }

  setVisible(on) {
    if (this.visible === on) return;
    this.visible = on;
    for (const it of this.items) {
      it.vehicle.root.visible = on;
      it.lod.root.visible = false;
    }
  }

  _updateLod(it, px, pz) {
    if (px == null) {
      it.vehicle.root.visible = this.visible;
      it.lod.root.visible = false;
      return;
    }
    const dx = it.x - px, dz = it.z - pz;
    const d2 = dx * dx + dz * dz;
    const near = d2 <= this.lodNear * this.lodNear;
    const far = d2 <= this.lodFar * this.lodFar;
    it.vehicle.root.visible = this.visible && near;
    it.lod.root.visible = this.visible && !near && far;
  }

  update(dt, t, playerP, lightBoost = 0, racers = null) {
    if (!this.visible) return;

    // Snapshot every vehicle so traffic can react to the player, ambient
    // racers and other traffic cars without order-dependent jitter.
    const obstacles = [];
    if (playerP) {
      obstacles.push({
        x: playerP.x, z: playerP.z, speed: Math.abs(playerP.speed || 0),
        vx: playerP.vx || 0, vz: playerP.vz || 0,
      });
    }
    if (racers) {
      for (const a of racers.items) {
        obstacles.push({
          x: a.x, z: a.z, speed: a.speed,
          vx: a.speed * Math.sin(a.heading), vz: a.speed * Math.cos(a.heading),
        });
      }
    }
    for (const it of this.items) {
      obstacles.push({
        x: it.x, z: it.z, speed: it.speed, vx: it.vx, vz: it.vz, self: it,
      });
    }

    for (const it of this.items) {
      it.contactCooldown = Math.max(0, (it.contactCooldown || 0) - dt);
      const r = it.route;
      const L = r.length;
      const dir = it.dir;
      const flip = dir < 0 ? Math.PI : 0;
      const cur = sampleRoute(r, it.cum, it.lateral);
      const near = sampleRoute(r, it.cum + dir * 8, it.lateral);
      const far = sampleRoute(r, it.cum + dir * 26, it.lateral);
      const curH = cur.heading + flip;
      const nearH = near.heading + flip;
      const farH = far.heading + flip;
      const dh = angleDiff(farH, nearH);
      const dhNow = angleDiff(nearH, curH);
      const curv = Math.abs(dh) / 18;
      let target = clamp(Math.sqrt(5.8 / Math.max(curv, 0.0012)), 6.5, 17.5) * it.pace;
      let avoidTarget = 0;
      let braking = false;

      const fx = Math.sin(curH), fz = Math.cos(curH);
      const lx = Math.cos(curH), lz = -Math.sin(curH);
      for (const o of obstacles) {
        if (o.self === it) continue;
        const dx = o.x - cur.x, dz = o.z - cur.z;
        if (Math.abs(dx) > 22 || Math.abs(dz) > 22) continue;
        const ahead = dx * fx + dz * fz;
        if (ahead < 0.6 || ahead > 20) continue;
        const side = dx * lx + dz * lz;
        if (Math.abs(side) > 4.4) continue;

        if (Math.abs(side) < 2.9) {
          // Another vehicle is in our lane ahead: ease over and slow down.
          const away = (side >= 0 ? -1 : 1) * dir;
          avoidTarget += away * 1.7;
          if (ahead < 6.5) {
            target = Math.min(target, Math.max(1.8, (o.speed || 0) * 0.55));
            braking = true;
          } else if (ahead < 13) {
            target = Math.min(target, Math.max(3.2, (o.speed || 0) * 0.88));
            braking = true;
          } else if (ahead < 18) {
            target *= 0.84;
          }
        } else if (ahead < 10) {
          // Adjacent lane: stay clear without braking hard.
          avoidTarget += (side >= 0 ? -1 : 1) * dir * 0.55;
        }
      }

      avoidTarget = clamp(avoidTarget, -1.7, 1.7);
      it.braking = braking;
      it.avoid = damp(it.avoid, avoidTarget, 2.6, dt);
      const latTarget = it.lane + it.avoid + Math.sin(t * 0.42 + it.wobble) * 0.16;
      it.lateral = clamp(damp(it.lateral, latTarget, 1.8, dt), -r.width / 2 + 1.05, r.width / 2 - 1.05);
      const accel = target > it.speed ? 2.2 : 6.2;
      it.speed += clamp(target - it.speed, -accel * dt, accel * dt);
      it.cum += dir * it.speed * dt;
      if (r.closed) it.cum = ((it.cum % L) + L) % L;
      else it.cum = clamp(it.cum, 0, L);
      it.steerTarget = clamp(dhNow * 1.5, -0.42, 0.42);
      it.rollTarget = clamp(dhNow * 1.4, -0.05, 0.05);
      this._place(it, dt, false, lightBoost);
      this._updateLod(it, playerP ? playerP.x : null, playerP ? playerP.z : null);
    }
  }

  // Resolve an oriented-box overlap between the traffic car and the player.
  // Called during the player's physics substeps (traffic is static for that
  // frame), so high-speed impacts cannot tunnel through a car.
  collidePlayer(p) {
    if (!this.visible) return false;
    let hit = false;
    for (const it of this.items) {
      const dx = p.x - it.x, dz = p.z - it.z;
      if (Math.abs(dx) > 6 || Math.abs(dz) > 6) continue;
      const h = it.heading;
      const fx = Math.sin(h), fz = Math.cos(h);
      const lx = Math.cos(h), lz = -Math.sin(h);
      const relF = dx * fx + dz * fz;
      const relS = dx * lx + dz * lz;
      const halfF = 2.45, halfS = 1.12;
      const penF = halfF - Math.abs(relF);
      const penS = halfS - Math.abs(relS);
      if (penF <= 0 || penS <= 0) continue;

      let nx, nz, pen;
      if (penS < penF) {
        const sgn = relS >= 0 ? 1 : -1;
        nx = lx * sgn; nz = lz * sgn; pen = penS;
      } else {
        const sgn = relF >= 0 ? 1 : -1;
        nx = fx * sgn; nz = fz * sgn; pen = penF;
      }
      // Push the player clear of the traffic car.
      p.x += nx * (pen + 0.02);
      p.z += nz * (pen + 0.02);

      const rvx = p.vx - it.vx, rvz = p.vz - it.vz;
      const vn = rvx * nx + rvz * nz;
      if (vn < 0 && it.contactCooldown <= 0) {
        const j = -(1 + 0.22) * vn;
        p.vx += nx * j;
        p.vz += nz * j;
        p.vx *= 0.86; p.vz *= 0.86;
        it.speed *= 0.72;
        it.contactCooldown = 0.35;
        hit = true;
      }
    }
    return hit;
  }

  _place(it, dt, instant, lightBoost = 0) {
    const s = sampleRoute(it.route, it.cum, it.lateral);
    const heading = s.heading + (it.dir < 0 ? Math.PI : 0);
    const v = it.vehicle;
    it.x = s.x; it.z = s.z; it.heading = heading;
    it.vx = it.speed * Math.sin(heading);
    it.vz = it.speed * Math.cos(heading);
    const y = terrainHeight(s.x, s.z) + 0.03;
    v.root.position.set(s.x, y, s.z);
    v.root.rotation.y = heading;
    if (!instant) {
      it.roll = damp(it.roll, it.rollTarget || 0, 4.5, dt);
      it.steer = damp(it.steer, it.steerTarget || 0, 6, dt);
      it.spin += (it.speed / 0.35) * dt;
      if (it.spin > Math.PI * 200) it.spin -= Math.PI * 200;
    }
    const b = v.model.body;
    b.rotation.z = it.roll;
    for (const w of v.model.wheels) {
      if (w.front) w.pivot.rotation.y = it.steer;
      w.spin.rotation.x = it.spin;
    }
    const m = v.model.mats;
    m.headMat.emissiveIntensity = 4.6 + lightBoost * 3.4;
    m.drlMat.emissiveIntensity = 5.8 + lightBoost * 1.8;
    m.tailMat.emissiveIntensity = it.braking ? 7.6 + lightBoost * 1.8 : 2.6 + lightBoost * 1.2;
    m.reverseMat.emissiveIntensity = 0.15;
    const lod = it.lod;
    if (lod) {
      lod.root.position.set(s.x, y, s.z);
      lod.root.rotation.y = heading;
      lod.body.rotation.z = it.roll;
      lod.setLights(lightBoost, it.braking);
    }
  }
}
