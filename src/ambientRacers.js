// Driving Horizons: France — ambient AI racers cruising the open-world routes.
// Three rivals lap the Route de la Vallée and one laps the Lavender circuit,
// yielding to the player and lighting up their tail lights in the rain.

import { Vehicle } from './vehicle.js';
import { createCarLodProxy } from './carModel.js';
import { terrainHeight } from './terrain.js';
import { sampleRoute } from './events.js';
import { clamp, damp, angleDiff } from './utils.js';

const AMBIENT_DEFS = [
  { name: 'Manon Dubois', route: 'grand', start: 0.16, color: 0xd93b3b, stripe: 0xf5f0e4, accent: 0x14161c, pace: 0.9, lane: -1.7, model: 'kestrel-r' },
  { name: 'Jules Bernard', route: 'grand', start: 0.54, color: 0xe6b23c, stripe: 0x1a1a1a, accent: 0x1a1a1a, pace: 0.84, lane: -1.6 },
  { name: 'Inès Petit', route: 'circuit', start: 0.12, color: 0x2f8f6b, stripe: 0xf5f0e4, accent: 0x111111, pace: 0.88, lane: -1.5 },
  { name: 'Hugo Leroy', route: 'grand', start: 0.82, color: 0x7a56c9, stripe: 0xf5f0e4, accent: 0x111111, pace: 0.94, lane: -1.8 },
];

export class AmbientRacers {
  constructor(scene, world) {
    this.scene = scene;
    this.world = world;
    this.items = [];
    this.visible = false;
    const lowTier = world.isSoftware || world.quality === 'low';
    this.lodNear = lowTier ? 26 : world.quality === 'ultra' ? 72 : world.quality === 'high' ? 60 : 48;
    this.lodFar = lowTier ? 190 : world.quality === 'ultra' ? 420 : world.quality === 'high' ? 360 : 300;
    for (let i = 0; i < AMBIENT_DEFS.length; i++) {
      const def = AMBIENT_DEFS[i];
      const route = world.routes[def.route];
      if (!route) continue;
      const model = lowTier ? 'nocturne-street' : (def.model || 'nocturne-street');
      const v = new Vehicle(scene, {
        color: def.color, stripe: def.stripe, accent: def.accent,
        plate: `DH ${310 + i * 41} · FR`, model, simple: true, isPlayer: false,
      });
      v.root.visible = false;
      v.root.traverse((o) => { if (o.isMesh) o.castShadow = false; });
      const lod = createCarLodProxy({ color: def.color, stripe: def.stripe, model });
      lod.root.visible = false;
      scene.add(lod.root);
      const item = {
        name: def.name, route, vehicle: v, lod, color: def.color, lane: def.lane, pace: def.pace,
        cum: route.length * def.start, lateral: def.lane, avoid: 0,
        speed: 13, wobble: i * 1.9 + 0.7, x: 0, z: 0, heading: 0, steer: 0,
        braking: false, roll: 0, spin: 0,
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

  update(dt, t, playerP, lightBoost = 0, traffic = null) {
    if (!this.visible) return;
    for (const it of this.items) {
      const r = it.route;
      const L = r.length;
      const cur = sampleRoute(r, it.cum, it.lateral);
      const near = sampleRoute(r, it.cum + 10, it.lateral);
      const far = sampleRoute(r, it.cum + 30, it.lateral);
      const dh = angleDiff(near.heading, far.heading);
      const dhNow = angleDiff(cur.heading, near.heading);
      const curv = Math.abs(dh) / 20;
      let target = clamp(Math.sqrt(6.0 / Math.max(curv, 0.0012)), 10, 30) * it.pace;
      let avoidTarget = 0;
      let braking = false;

      // Yield / drift around the player if they share the lane ahead.
      if (playerP) {
        const dx = playerP.x - cur.x, dz = playerP.z - cur.z;
        const d = Math.hypot(dx, dz);
        if (d < 14) {
          const fx = Math.sin(cur.heading), fz = Math.cos(cur.heading);
          const ahead = dx * fx + dz * fz;
          const side = dx * Math.cos(cur.heading) - dz * Math.sin(cur.heading);
          if (ahead > -2 && ahead < 15 && Math.abs(side) < 4.4) {
            avoidTarget = side >= 0 ? -2.5 : 2.5;
            if (ahead > 0 && ahead < 10 && Math.abs(side) < 2.6) {
              target = Math.min(target, Math.max(3.5, Math.abs(playerP.speed || 0) * 0.55));
              braking = true;
            }
          }
        }
      }

      // Civilian traffic shares the road: pass same-direction cars and ease
      // off for oncoming ones instead of driving through them.
      if (traffic && traffic.visible) {
        const fx = Math.sin(cur.heading), fz = Math.cos(cur.heading);
        for (const o of traffic.items) {
          const dx = o.x - cur.x, dz = o.z - cur.z;
          if (Math.abs(dx) > 26 || Math.abs(dz) > 26) continue;
          const ahead = dx * fx + dz * fz;
          if (ahead < 0.5 || ahead > 24) continue;
          const side = dx * Math.cos(cur.heading) - dz * Math.sin(cur.heading);
          if (Math.abs(side) > 3.4) continue;
          const oncoming = Math.abs(angleDiff(cur.heading, o.heading)) > Math.PI / 2;
          if (oncoming) {
            if (ahead < 14) {
              target = Math.min(target, Math.max(4, o.speed * 0.7));
              braking = true;
            }
          } else {
            // Hold station behind slower traffic rather than squeezing past
            // in the opposite lane.
            target = Math.min(target, Math.max(3, o.speed * 0.9));
            if (ahead < 12) braking = true;
          }
        }
      }
      it.braking = braking;
      it.avoid = damp(it.avoid, avoidTarget, 2.2, dt);
      const latTarget = it.lane + it.avoid + Math.sin(t * 0.45 + it.wobble) * 0.22;
      it.lateral = damp(it.lateral, latTarget, 1.5, dt);
      const accel = target > it.speed ? 4.2 : 8.5;
      it.speed += clamp(target - it.speed, -accel * dt, accel * dt);
      it.cum += it.speed * dt;
      if (r.closed) it.cum = ((it.cum % L) + L) % L;
      else it.cum = clamp(it.cum, 0, L);
      it.steerTarget = clamp(dhNow * 1.6, -0.5, 0.5);
      it.rollTarget = clamp(dhNow * 1.6, -0.055, 0.055);
      this._place(it, dt, false, lightBoost);
      this._updateLod(it, playerP ? playerP.x : null, playerP ? playerP.z : null);
    }
  }

  collidePlayer(p) {
    if (!this.visible || !p) return false;
    let collided = false;
    for (const it of this.items) {
      const dx = p.x - it.x, dz = p.z - it.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 3.25) continue;

      const cos = Math.cos(it.heading), sin = Math.sin(it.heading);
      const localX = dx * cos - dz * sin;
      const localZ = dx * sin + dz * cos;
      if (Math.abs(localX) > 2.25 || Math.abs(localZ) > 4.05) continue;

      const nx = dist > 0.01 ? dx / dist : -Math.sin(it.heading);
      const nz = dist > 0.01 ? dz / dist : Math.cos(it.heading);
      const overlap = 2.75 - dist;
      if (overlap > 0) {
        p.x += nx * overlap * 0.62;
        p.z += nz * overlap * 0.62;
      }

      const closing = p.vx * nx + p.vz * nz - it.speed * (nx * Math.sin(it.heading) + nz * Math.cos(it.heading));
      const impact = clamp(Math.abs(closing), 0, 18);
      p.vx += nx * (2.8 + impact * 0.48);
      p.vz += nz * (2.8 + impact * 0.48);
      p.yawRate += (localX >= 0 ? 1 : -1) * clamp(impact * 0.035, 0.08, 0.62);
      p.speed = Math.hypot(p.vx, p.vz);
      collided = true;
    }
    return collided;
  }

  _place(it, dt, instant, lightBoost = 0) {
    const s = sampleRoute(it.route, it.cum, it.lateral);
    const v = it.vehicle;
    it.x = s.x; it.z = s.z; it.heading = s.heading;
    const y = terrainHeight(s.x, s.z) + 0.03;
    v.root.position.set(s.x, y, s.z);
    v.root.rotation.y = s.heading;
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
    m.headMat.emissiveIntensity = 5.2 + lightBoost * 3.8;
    m.drlMat.emissiveIntensity = 6.5 + lightBoost * 2.0;
    m.tailMat.emissiveIntensity = it.braking ? 9.0 + lightBoost * 2 : 3.2 + lightBoost * 1.5;
    const lod = it.lod;
    if (lod) {
      lod.root.position.set(s.x, y, s.z);
      lod.root.rotation.y = s.heading;
      lod.body.rotation.z = it.roll;
      lod.setLights(lightBoost, it.braking);
    }
  }
}
