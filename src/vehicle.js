import { createCarModel } from './carModel.js';
import { VehiclePhysics } from './physics.js';
import { terrainHeight } from './terrain.js';
import { damp } from './utils.js';

export class Vehicle {
  constructor(scene, opts = {}) {
    this.physics = new VehiclePhysics();
    if (opts.vehicleId || opts.model) this.physics.setVehicle(opts.vehicleId || opts.model);
    this.model = createCarModel(opts);
    this.root = this.model.root;
    this.scene = scene;
    scene.add(this.root);
    this.wheelSpin = 0;
    this.bodyY = 0;
    this.isPlayer = opts.isPlayer !== false;
    this.simple = !!opts.simple;
  }

  reset(x, z, yaw) {
    this.physics.reset(x, z, yaw);
    this.sync(0, true);
  }

  sync(dt, force = false) {
    const p = this.physics;
    const y = terrainHeight(p.x, p.z);
    this.root.position.set(p.x, y + (this.yOffset ?? 0.015), p.z);
    this.root.rotation.y = p.yaw;
    // body attitude
    const b = this.model.body;
    b.rotation.x = damp(b.rotation.x, p.bodyPitch, 14, dt || 1);
    b.rotation.z = damp(b.rotation.z, p.bodyRoll, 14, dt || 1);
    // subtle suspension squat
    const targetY = -Math.abs(p.longAccel) * 0.0022 - Math.abs(p.latAccel) * 0.0012;
    this.bodyY = damp(this.bodyY, targetY, 8, dt || 1);
    b.position.y = this.bodyY + 0.012;
    // wheels
    this.wheelSpin += (p.vLong / 0.35) * (dt || 0) * (1 + p.wheelSpin * 0.6);
    if (this.wheelSpin > Math.PI * 200) this.wheelSpin -= Math.PI * 200;
    for (const w of this.model.wheels) {
      if (w.front) w.pivot.rotation.y = p.steer * 0.92;
      w.spin.rotation.x = this.wheelSpin * (w.front ? 1 : 1 + p.wheelSpin * 0.5);
      // tiny steering camber
      if (w.front) w.pivot.rotation.z = -p.bodyRoll * 0.4;
    }
    // Steering wheel turns with the front wheels (~5.2:1 ratio) and the
    // cockpit screens refresh from live telemetry.
    if (this.model.steering) this.model.steering.spin.rotation.z = p.steer * 5.2;
    // Cockpit displays repaint a 512px canvas; skip it when software mode
    // keeps the cabin group hidden outside the interior camera.
    const interior = this.model.interior;
    if (interior && interior.group?.visible !== false) interior.update?.(dt || 0, p);
    // lights — warmed by the weather (rain / overcast turn the lamps up)
    const m = this.model.mats;
    const boost = this.lightBoost ?? 0;
    const braking = p.brake > 0.08 && p.vLong > 0.3;
    m.headMat.emissiveIntensity = 5.2 + boost * 3.8;
    m.drlMat.emissiveIntensity = 6.5 + boost * 2.0;
    m.tailMat.emissiveIntensity = braking ? 9.0 + boost * 2 : 2.8 + boost * 1.4;
    m.reverseMat.emissiveIntensity = p.vLong < -0.25 ? 4.0 : 0.15;
  }

  get pos() { return this.physics; }
}
