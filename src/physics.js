// Driving Horizons: France — vehicle dynamics.
// A lightweight bicycle model with load transfer, combined-slip grip ellipse,
// speed-sensitive steering and a rear-handbrake drift.

import { clamp, lerp, smoothstep, damp } from './utils.js';

export const CAR_SPECS = {
  wheelbase: 2.72,
  a: 1.24,
  b: 1.48,
  track: 1.64,
  wheelRadius: 0.34,
  mass: 1280,
  muFront: 1.34,
  muRear: 1.38,
  cornerFront: 82,
  cornerRear: 98,
  topSpeed: 64,
  gearRatios: [3.45, 2.28, 1.66, 1.28, 1.02, 0.84],
  gearTopKmh: [52, 88, 126, 164, 202, 252],
};

const GEAR_TOP_KMH = CAR_SPECS.gearTopKmh;

export class VehiclePhysics {
  constructor() {
    this.x = 0; this.z = 0; this.yaw = 0;
    this.vx = 0; this.vz = 0;
    this.yawRate = 0;
    this.steer = 0;
    this.speed = 0;
    this.vLong = 0; this.vLat = 0;
    this.gear = 1;
    this.rpm = 950;
    this.shiftTimer = 0;
    this.throttle = 0; this.brake = 0; this.handbrake = 0; this.steerInput = 0;
    this.longAccel = 0; this.latAccel = 0;
    this.bodyPitch = 0; this.bodyRoll = 0;
    this.slipAngle = 0;
    this.slipRear = 0; this.slipFront = 0;
    this.drifting = false; this.driftIntensity = 0;
    this.tireSmoke = 0;
    this.wheelSpin = 0;
    this.onRoad = false;
    this.surface = { type: 'asphalt', grip: 1.0, drag: 0.0, rough: 0.0 };
    this.reverse = false;
    this.airTime = 0;
  }

  reset(x, z, yaw) {
    this.x = x; this.z = z; this.yaw = yaw;
    this.vx = 0; this.vz = 0; this.yawRate = 0; this.steer = 0;
    this.speed = 0; this.vLong = 0; this.vLat = 0;
    this.gear = 1; this.rpm = 950; this.shiftTimer = 0;
    this.throttle = 0; this.brake = 0; this.handbrake = 0; this.steerInput = 0;
    this.longAccel = 0; this.latAccel = 0;
    this.bodyPitch = 0; this.bodyRoll = 0;
    this.slipAngle = 0; this.slipRear = 0; this.slipFront = 0;
    this.drifting = false; this.driftIntensity = 0; this.tireSmoke = 0; this.wheelSpin = 0;
  }

  step(dt, input, surface, slope) {
    dt = Math.min(dt, 0.05);
    if (dt <= 0) return;
    if (!slope) slope = { gx: 0, gz: 0 };
    slope.gx = slope.gx || 0; slope.gz = slope.gz || 0;
    const S = CAR_SPECS;
    this.surface = surface;
    const gripMul = surface.grip ?? 1;

    // ---- Driver inputs ----
    const throttle = clamp(input.throttle || 0, 0, 1);
    const brake = clamp(input.brake || 0, 0, 1);
    const handbrake = clamp(input.handbrake || 0, 0, 1);
    const steerInput = clamp(input.steer || 0, -1, 1);
    this.throttle = damp(this.throttle, throttle, 10, dt);
    this.brake = damp(this.brake, brake, 14, dt);
    this.handbrake = damp(this.handbrake, handbrake, 16, dt);
    this.steerInput = steerInput;

    // ---- Local frame ----
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);     // forward
    const lx = Math.cos(this.yaw), lz = -Math.sin(this.yaw);    // left
    let vLong = this.vx * fx + this.vz * fz;
    let vLat = this.vx * lx + this.vz * lz;
    const absSpeed = Math.hypot(vLong, vLat);

    // ---- Steering (speed sensitive) ----
    const maxSteer = 0.56 / (1 + absSpeed * 0.052) + 0.028;
    const targetSteer = steerInput * maxSteer;
    const steerSpeed = (Math.abs(targetSteer) < Math.abs(this.steer) ? 5.4 : 3.9);
    this.steer += clamp(targetSteer - this.steer, -steerSpeed * dt, steerSpeed * dt);

    // ---- Gearbox ----
    const kmh = Math.abs(vLong) * 3.6;
    if (this.shiftTimer > 0) this.shiftTimer -= dt;
    if (this.gear < 6 && kmh > GEAR_TOP_KMH[this.gear - 1] - 2 && throttle > 0.25) {
      this.gear++; this.shiftTimer = 0.16;
    } else if (this.gear > 1 && kmh < GEAR_TOP_KMH[this.gear - 2] - 12) {
      this.gear--; this.shiftTimer = 0.1;
    }

    const gearLow = this.gear === 1 ? 0 : GEAR_TOP_KMH[this.gear - 2] - 8;
    const gearHigh = GEAR_TOP_KMH[this.gear - 1];
    let rpm = 950 + clamp((kmh - gearLow) / (gearHigh - gearLow), 0, 1.08) * 6500;
    if (absSpeed < 3) rpm = 950 + throttle * 2400;
    if (kmh > 250) rpm = 7600 * clamp(kmh / 255, 0.9, 1.02);
    this.rpm = damp(this.rpm, clamp(rpm, 900, 7900), 9, dt);

    // ---- Longitudinal forces ----
    const speedFrac = clamp(Math.abs(vLong) / (S.topSpeed * 1.12), 0, 1);
    let engineAccel = throttle * 12.4 * Math.pow(1 - speedFrac, 0.72);
    if (throttle < 0.05 && Math.abs(vLong) > 0.5) engineAccel -= Math.sign(vLong) * 0.85; // engine braking
    if (this.shiftTimer > 0) engineAccel *= 0.25;

    let brakeAccel = 0;      // positive = decelerating forward motion, negative = decelerating reverse
    let reverseAccel = 0;
    let reversing = false;
    if (brake > 0.01) {
      if (vLong > 0.45) brakeAccel = brake * 16.5;
      else if (vLong > -13 && throttle < 0.2) {
        const reverseBlend = smoothstep(0.45, 2.8, -vLong);
        reverseAccel = -brake * lerp(7.2, 5.8, reverseBlend);
        reversing = true;
      } else if (vLong <= -0.45) brakeAccel = -brake * 13.0;
    }
    if (throttle > 0.01 && vLong < -0.5) {
      const transition = clamp((-vLong - 0.5) / 4.5, 0, 1);
      brakeAccel = throttle * lerp(12.0, 7.5, transition);
      engineAccel = 0;
      reverseAccel = 0;
      reversing = false;
    }
    this.reverse = reversing || (vLong < -0.3 && brake > 0.1);

    // ---- Load transfer ----
    const accelG = clamp(this.longAccel / 9.81, -1.15, 1.15);
    const loadFront = clamp(0.5 - accelG * 0.105, 0.24, 0.76);
    const loadRear = 1 - loadFront;
    const maxF = S.muFront * loadFront * 9.81 * gripMul;
    const maxR = S.muRear * loadRear * 9.81 * gripMul;

    // Traction limit at the rear axle (launch control keeps it driveable)
    if (engineAccel > 0) {
      const traction = maxR * 0.94;
      if (engineAccel > traction) {
        this.wheelSpin = clamp((engineAccel - traction) / 5, 0, 1);
        engineAccel = traction;
      } else this.wheelSpin = damp(this.wheelSpin, 0, 5, dt);
    } else this.wheelSpin = damp(this.wheelSpin, 0, 4, dt);

    const surfaceDrag = 0.016 + (surface.drag || 0) * 0.035;
    let longAccel = engineAccel + reverseAccel - Math.sign(vLong) * brakeAccel;
    if (handbrake > 0.05 && Math.abs(vLong) > 0.2) longAccel -= Math.sign(vLong) * handbrake * 5.2;
    longAccel -= 0.00048 * vLong * Math.abs(vLong);
    longAccel -= surfaceDrag * vLong;
    longAccel -= Math.sign(vLong) * (0.16 + (surface.drag || 0) * 0.26) * clamp(Math.abs(vLong) / 0.8, 0, 1);
    const slopeLong = slope.gx * fx + slope.gz * fz;

    // ---- Lateral tyre forces (slip angles, left-positive) ----
    const vRef = Math.abs(vLong) + 0.75;
    const dir = vLong >= 0 ? 1 : -1;
    const slipF = Math.atan2(vLat + this.yawRate * S.a, vRef) - this.steer * dir;
    const slipR = Math.atan2(vLat - this.yawRate * S.b, vRef);
    this.slipFront = slipF;
    this.slipRear = slipR;

    // Rear lateral capacity shrinks as drive / brake force uses the grip circle
    const rearLongUse = clamp(Math.abs(engineAccel - Math.sign(vLong) * (brakeAccel * 0.35 + handbrake * 4.0)) / Math.max(maxR, 1), 0, 1.15);
    let rearCap = maxR * Math.sqrt(Math.max(0.1, 1 - 0.78 * rearLongUse * rearLongUse));
    if (handbrake > 0.05) rearCap *= lerp(1, 0.3, handbrake);
    if (!reversing) rearCap *= lerp(0.9, 1.08, clamp(absSpeed / 18, 0, 1));
    rearCap *= (this.rearGripMul ?? 1);
    if (surface.grip < 0.8) rearCap *= 0.97; // loose surfaces are a little more progressive
    const frontCap = maxF * Math.sqrt(Math.max(0.2, 1 - 0.28 * clamp(brakeAccel * 0.55 / Math.max(maxF, 1), 0, 1) ** 2));

    const lowSpeedFade = smoothstep(0.2, 2.6, absSpeed);
    let Ff = clamp(-S.cornerFront * slipF, -frontCap, frontCap) * lowSpeedFade;
    let Fr = clamp(-S.cornerRear * slipR, -rearCap, rearCap) * lowSpeedFade;
    if (reversing) { Ff = -Ff * 0.7; Fr = -Fr * 0.7; }
    const latAccel = Ff * Math.cos(this.steer) + Fr;

    // ---- Integrate linear ----
    let ax = fx * longAccel + lx * latAccel - 9.81 * slope.gx * 0.92;
    let az = fz * longAccel + lz * latAccel - 9.81 * slope.gz * 0.92;
    // When parked, static friction holds the car on gentle slopes
    const grounded = Math.abs(vLong) < 0.4 && throttle < 0.02 && brake > 0.02;
    if (grounded && Math.abs(brakeAccel) > Math.abs(-9.81 * slopeLong) * 1.2) {
      ax = 0; az = 0;
    }

    this.vx += ax * dt;
    this.vz += az * dt;

    // Low-speed settling: kill tiny residual velocities
    if (Math.hypot(this.vx, this.vz) < 0.06 && throttle < 0.02) { this.vx = 0; this.vz = 0; }

    // ---- Yaw dynamics ----
    const yawAcc = (S.a * Ff * Math.cos(this.steer) - S.b * Fr) / (S.a * S.a + S.b * S.b);
    this.yawRate += yawAcc * dt;
    // Natural damping + stability control (gentle, preserves drifts)
    this.yawRate *= Math.exp(-(0.35 + (surface.type === 'grass' ? 0.5 : 0)) * dt);
    // Kinematic blend at very low speed so parking manoeuvres feel natural
    const lowK = 1 - smoothstep(2.5, 9, absSpeed);
    if (lowK > 0 && !this.drifting) {
      const kinematic = (vLong / S.wheelbase) * Math.tan(this.steer);
      this.yawRate = lerp(this.yawRate, kinematic, lowK * 0.2);
    }
    // Cap yaw rate to keep things stable at very high speed
    this.yawRate = clamp(this.yawRate, -2.7, 2.7);
    this.yaw += this.yawRate * dt;

    // ---- Integrate position ----
    this.x += this.vx * dt;
    this.z += this.vz * dt;

    // ---- Telemetry ----
    this.vLong = this.vx * fx + this.vz * fz;
    this.vLat = this.vx * lx + this.vz * lz;
    this.speed = Math.hypot(this.vx, this.vz);
    this.slipAngle = Math.atan2(this.vLat, Math.abs(this.vLong) + 0.4);
    this.longAccel = damp(this.longAccel, this.vLong > 0.2 ? ax * fx + az * fz : longAccel, 6, dt);
    this.latAccel = damp(this.latAccel, latAccel, 7, dt);

    const driftNow = this.speed > 6.5 && Math.abs(this.slipAngle) > 0.115
      && (Math.abs(this.yawRate) > 0.14 || handbrake > 0.25);
    this.drifting = driftNow;
    this.driftIntensity = driftNow
      ? clamp((Math.abs(this.slipAngle) - 0.08) / 0.55, 0, 1.5) * clamp(this.speed / 16, 0.2, 1.25)
      : 0;

    const slide = Math.max(Math.abs(slipR) - 0.13, 0) + Math.max(Math.abs(slipF) - 0.16, 0) * 0.6;
    const lock = handbrake > 0.4 && this.speed > 4 ? 0.35 : 0;
    this.tireSmoke = clamp(slide * 3.2 + lock + this.wheelSpin * 0.55, 0, 1);
    this.screech = clamp(slide * 4.2 + lock * 0.8, 0, 1);

    // Visual body attitude (smoothed)
    const targetPitch = clamp(-this.longAccel * 0.0065, -0.06, 0.07);
    const targetRoll = clamp(this.latAccel * 0.0075, -0.085, 0.085);
    this.bodyPitch = damp(this.bodyPitch, targetPitch, 7, dt);
    this.bodyRoll = damp(this.bodyRoll, targetRoll, 7, dt);
  }
}
