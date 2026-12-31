import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { heightAt, clamp, lerp, smoothstep } from './terrain.js';

const WHEELBASE = 2.76;
const WHEEL_R = 0.37;
const CAR_HALF_WIDTH = 0.84;
const GEAR_LIMITS = [0, 38, 66, 98, 135, 176, 222, 272, 330];

// ---------------------------------------------------------------------------
// Small utilities for the hero car
// ---------------------------------------------------------------------------
function quadGeometry(corners, doubleSided = true) {
  // corners: 4 vec3 in order (bottom-left, bottom-right, top-right, top-left)
  const pos = new Float32Array(12);
  corners.forEach((c, i) => { pos[i * 3] = c[0]; pos[i * 3 + 1] = c[1]; pos[i * 3 + 2] = c[2]; });
  const idx = doubleSided ? [0, 1, 2, 0, 2, 3, 0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3];
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function sideWindowGeometry(x, pts) {
  // pts: polygon in (z,y), fan triangulated at x
  const pos = [];
  for (let i = 1; i < pts.length - 1; i++) {
    pos.push(x, pts[0][1], pts[0][0], x, pts[i][1], pts[i][0], x, pts[i + 1][1], pts[i + 1][0]);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.computeVertexNormals();
  return geo;
}

function makeRoundelTexture() {
  const c = document.createElement('canvas'); c.width = 128; c.height = 128;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);
  ctx.beginPath(); ctx.arc(64, 64, 58, 0, Math.PI * 2);
  ctx.fillStyle = '#f3efe5'; ctx.fill();
  ctx.lineWidth = 7; ctx.strokeStyle = '#152036'; ctx.stroke();
  ctx.fillStyle = '#152036'; ctx.font = 'italic 800 76px "Barlow Condensed", sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('01', 64, 68);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  return tex;
}

function makeSmokeTexture() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,0.85)'); g.addColorStop(0.45, 'rgba(255,255,255,0.38)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

// ---------------------------------------------------------------------------
// Hero car: Ventoux GT « Aurore »
// ---------------------------------------------------------------------------
export class PlayerCar {
  constructor(scene, options = {}) {
    this.scene = scene;
    this.root = new THREE.Group();
    this.root.rotation.order = 'YXZ';
    scene.add(this.root);

    this.chassis = new THREE.Group();
    this.chassis.position.y = 0.44;
    this.root.add(this.chassis);
    this.body = new THREE.Group();
    this.body.position.y = -0.44;
    this.chassis.add(this.body);

    this.x = 0; this.z = 0; this.yaw = 0;
    this.vx = 0; this.vz = 0;
    this.steer = 0; this.steerAngle = 0;
    this.wheelSpin = 0; this.rpm = 0.12; this.gear = 1;
    this.speedKmh = 0; this.forwardSpeed = 0; this.lateralSpeed = 0;
    this.slip = 0; this.drift = 0; this.offroad = false; this.inWater = false;
    this.collisionImpulse = 0; this.accel = 0; this.yawRate = 0;
    this.throttle = 0; this.braking = false; this.handbrake = false;
    this.brakingHard = false;
    this.lastSurface = 'road';
    this.emitAcc = 0;

    this._buildBody(options);
    this._buildWheels();
    this._buildEffects(scene);

    // dynamic state for visuals
    this.visPitch = 0; this.visRoll = 0; this.visBounce = 0;
    this._prevVF = 0;
  }

  _buildBody(options) {
    const bodyG = this.body;
    const paint = new THREE.MeshPhysicalMaterial({
      color: options.paint ?? 0x0c46d6, metalness: 0.72, roughness: 0.24,
      clearcoat: 1.0, clearcoatRoughness: 0.06, envMapIntensity: 1.55,
    });
    const carbon = new THREE.MeshStandardMaterial({ color: 0x101116, metalness: 0.55, roughness: 0.34, envMapIntensity: 1.0 });
    const darkMatte = new THREE.MeshStandardMaterial({ color: 0x0b0c10, metalness: 0.15, roughness: 0.7, envMapIntensity: 0.5 });
    const chrome = new THREE.MeshStandardMaterial({ color: 0xe9edf4, metalness: 1.0, roughness: 0.1, envMapIntensity: 1.8 });
    const gold = new THREE.MeshStandardMaterial({ color: 0xd9aa4d, metalness: 0.92, roughness: 0.22, envMapIntensity: 1.5 });
    const ivory = new THREE.MeshStandardMaterial({ color: 0xf2eee4, metalness: 0.35, roughness: 0.28, envMapIntensity: 1.2 });
    const glass = new THREE.MeshPhysicalMaterial({
      color: 0x0a111b, metalness: 0.88, roughness: 0.06, envMapIntensity: 1.9, clearcoat: 1.0, side: THREE.DoubleSide,
    });
    this.paintMat = paint; this.goldMat = gold;

    // --- Main body shell: extruded side silhouette for a sleek GT profile ---
    const s = new THREE.Shape();
    s.moveTo(-2.12, 0.30);
    s.lineTo(2.08, 0.30);
    s.quadraticCurveTo(2.26, 0.34, 2.28, 0.55);
    s.lineTo(2.16, 0.645);
    s.quadraticCurveTo(1.82, 0.73, 1.34, 0.805);
    s.quadraticCurveTo(0.98, 0.85, 0.68, 1.10);
    s.lineTo(0.26, 1.325);
    s.lineTo(-0.60, 1.345);
    s.quadraticCurveTo(-1.0, 1.25, -1.42, 0.975);
    s.quadraticCurveTo(-1.82, 0.90, -2.12, 0.875);
    s.quadraticCurveTo(-2.29, 0.80, -2.25, 0.52);
    s.closePath();
    const shellGeo = new THREE.ExtrudeGeometry(s, {
      depth: 1.64, bevelEnabled: true, bevelSegments: 4, bevelSize: 0.085, bevelThickness: 0.085, curveSegments: 8,
    });
    shellGeo.translate(0, 0, -0.82);
    shellGeo.rotateY(-Math.PI / 2);
    const shell = new THREE.Mesh(shellGeo, paint);
    shell.castShadow = true;
    bodyG.add(shell);

    // --- Glazing ---
    // side windows
    const winPts = [[0.56, 0.945], [0.25, 1.295], [-0.58, 1.312], [-1.16, 1.02], [-1.02, 0.94]];
    for (const side of [-1, 1]) {
      const win = new THREE.Mesh(sideWindowGeometry(side * 0.925, winPts), glass);
      bodyG.add(win);
      // B-pillar and window trim
      const trim = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.035, 1.5), chrome);
      trim.position.set(side * 0.93, 0.94, -0.26); trim.rotation.x = 0.02; bodyG.add(trim);
      const bpillar = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.36, 0.075), carbon);
      bpillar.position.set(side * 0.932, 1.13, -0.16); bpillar.rotation.x = 0.02; bodyG.add(bpillar);
    }
    // windshield
    const ws = new THREE.Mesh(quadGeometry([
      [-0.68, 0.905, 0.965], [0.68, 0.905, 0.965], [0.60, 1.342, 0.39], [-0.60, 1.342, 0.39],
    ]), glass);
    bodyG.add(ws);
    // rear glass
    const rg = new THREE.Mesh(quadGeometry([
      [-0.67, 1.012, -1.47], [0.67, 1.012, -1.47], [0.57, 1.362, -0.62], [-0.57, 1.362, -0.62],
    ]), glass);
    bodyG.add(rg);
    // window surround highlight along roof edge
    const roofTrim = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.03, 0.05), carbon);
    roofTrim.position.set(0, 1.35, 0.255); bodyG.add(roofTrim);

    // --- Aero & trim ---
    const splitter = new THREE.Mesh(new RoundedBoxGeometry(1.86, 0.07, 0.62, 2, 0.03), carbon);
    splitter.position.set(0, 0.265, 2.02); bodyG.add(splitter);
    const diffuser = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.16, 0.36), carbon);
    diffuser.position.set(0, 0.30, -2.13); bodyG.add(diffuser);
    for (let i = -2; i <= 2; i++) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.17, 0.45), carbon);
      fin.position.set(i * 0.27, 0.3, -2.1); bodyG.add(fin);
    }
    for (const side of [-1, 1]) {
      const skirt = new THREE.Mesh(new RoundedBoxGeometry(0.09, 0.13, 2.42, 2, 0.03), carbon);
      skirt.position.set(side * 0.915, 0.315, 0.02); bodyG.add(skirt);
      // gold pinstripe
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.028, 3.25), gold);
      stripe.position.set(side * 0.936, 0.735, -0.05); bodyG.add(stripe);
      // side intake
      const intake = new THREE.Mesh(new RoundedBoxGeometry(0.06, 0.2, 0.55, 2, 0.03), darkMatte);
      intake.position.set(side * 0.935, 0.58, -0.62); bodyG.add(intake);
      // mirror
      const stalk = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.035, 0.05), carbon);
      stalk.position.set(side * 0.955, 0.99, 0.62); bodyG.add(stalk);
      const mirror = new THREE.Mesh(new RoundedBoxGeometry(0.2, 0.1, 0.15, 2, 0.045), paint);
      mirror.position.set(side * 1.055, 1.02, 0.61); bodyG.add(mirror);
    }
    // front intakes & grille
    const grille = new THREE.Mesh(new RoundedBoxGeometry(1.05, 0.2, 0.08, 2, 0.04), darkMatte);
    grille.position.set(0, 0.48, 2.255); bodyG.add(grille);
    for (const side of [-1, 1]) {
      const intakeF = new THREE.Mesh(new RoundedBoxGeometry(0.46, 0.15, 0.08, 2, 0.04), darkMatte);
      intakeF.position.set(side * 0.66, 0.47, 2.21); intakeF.rotation.y = side * -0.2; bodyG.add(intakeF);
    }
    // hood vent & bonnet crease
    const vent = new THREE.Mesh(new RoundedBoxGeometry(0.95, 0.035, 0.52, 2, 0.02), carbon);
    vent.position.set(0, 0.808, 1.56); vent.rotation.x = 0.17; bodyG.add(vent);
    for (const side of [-1, 1]) {
      const louver = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.02, 0.04), darkMatte);
      louver.position.set(0, 0.827, 1.46 + (side + 1) * 0.09); louver.rotation.x = 0.17; bodyG.add(louver);
    }
    // roof scoop
    const scoop = new THREE.Mesh(new RoundedBoxGeometry(0.34, 0.09, 0.55, 2, 0.04), carbon);
    scoop.position.set(0, 1.375, -0.36); bodyG.add(scoop);

    // rear wing
    const wing = new THREE.Mesh(new RoundedBoxGeometry(1.64, 0.055, 0.36, 2, 0.025), carbon);
    wing.position.set(0, 1.10, -1.98); wing.rotation.x = -0.1; bodyG.add(wing);
    for (const side of [-1, 1]) {
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.22, 0.18), carbon);
      strut.position.set(side * 0.58, 0.99, -1.99); bodyG.add(strut);
      const endplate = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.18, 0.4), carbon);
      endplate.position.set(side * 0.82, 1.1, -1.98); bodyG.add(endplate);
    }

    // --- Racing stripes (ivory) ---
    const stripeW = 0.125;
    for (const sx of [-0.165, 0.165]) {
      const hoodStripe = new THREE.Mesh(new THREE.BoxGeometry(stripeW, 0.014, 0.92), ivory);
      hoodStripe.position.set(sx, 0.805, 1.7); hoodStripe.rotation.x = 0.17; bodyG.add(hoodStripe);
      const roofStripe = new THREE.Mesh(new THREE.BoxGeometry(stripeW, 0.014, 0.86), ivory);
      roofStripe.position.set(sx, 1.338, -0.19); bodyG.add(roofStripe);
      const deckStripe = new THREE.Mesh(new THREE.BoxGeometry(stripeW, 0.014, 0.65), ivory);
      deckStripe.position.set(sx, 0.898, -1.8); deckStripe.rotation.x = -0.19; bodyG.add(deckStripe);
      const noseStripe = new THREE.Mesh(new THREE.BoxGeometry(stripeW, 0.014, 0.2), ivory);
      noseStripe.position.set(sx, 0.652, 2.17); noseStripe.rotation.x = 0.42; bodyG.add(noseStripe);
    }
    // door roundels
    const roundelTex = makeRoundelTexture();
    for (const side of [-1, 1]) {
      const roundel = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.56), new THREE.MeshStandardMaterial({ map: roundelTex, transparent: true, roughness: 0.45, metalness: 0.1, polygonOffset: true, polygonOffsetFactor: -2 }));
      roundel.position.set(side * 0.934, 0.79, -0.02);
      roundel.rotation.y = side * Math.PI / 2;
      bodyG.add(roundel);
    }
    // rear badge + plate
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.12, 0.02), new THREE.MeshStandardMaterial({ color: 0xf2f0e8, roughness: 0.5 }));
    plate.position.set(0, 0.6, -2.185); bodyG.add(plate);
    const badge = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.03), chrome);
    badge.position.set(0, 0.86, -2.18); badge.rotation.z = Math.PI / 4; bodyG.add(badge);

    // --- Lights (HDR emissive) ---
    this.headMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(5.5, 6.0, 7.2) });
    this.tailMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.0, 0.1, 0.06) });
    for (const side of [-1, 1]) {
      const hl = new THREE.Mesh(new RoundedBoxGeometry(0.46, 0.075, 0.06, 2, 0.03), this.headMat);
      hl.position.set(side * 0.58, 0.635, 2.24); hl.rotation.set(-0.12, side * -0.16, side * 0.06); bodyG.add(hl);
      const drl = new THREE.Mesh(new RoundedBoxGeometry(0.3, 0.028, 0.05, 2, 0.012), this.headMat);
      drl.position.set(side * 0.62, 0.565, 2.23); drl.rotation.y = side * -0.2; bodyG.add(drl);
      const tailSide = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.2, 0.04), this.tailMat);
      tailSide.position.set(side * 0.78, 0.76, -2.235); bodyG.add(tailSide);
    }
    const tailBar = new THREE.Mesh(new RoundedBoxGeometry(1.36, 0.055, 0.05, 2, 0.02), this.tailMat);
    tailBar.position.set(0, 0.845, -2.24); bodyG.add(tailBar);

    // fender vents
    for (const side of [-1, 1]) {
      const fv = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.07, 0.3), carbon);
      fv.position.set(side * 0.925, 0.66, 0.82); fv.rotation.z = side * 0.15; bodyG.add(fv);
    }

    this.bodyMeshes = [];
    bodyG.traverse(o => { if (o.isMesh && o.material !== glass) { o.castShadow = true; } });
  }

  _buildWheels() {
    this.wheels = [];
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x131417, roughness: 0.88, metalness: 0.0, envMapIntensity: 0.3 });
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xe0b45a, metalness: 0.95, roughness: 0.2, envMapIntensity: 1.6 });
    const discMat = new THREE.MeshStandardMaterial({ color: 0x7d828a, metalness: 0.85, roughness: 0.42, envMapIntensity: 1.0 });
    const tireGeo = new THREE.CylinderGeometry(WHEEL_R, WHEEL_R, 0.3, 26, 1);
    tireGeo.rotateZ(Math.PI / 2);
    const rimOuterGeo = new THREE.TorusGeometry(0.245, 0.045, 8, 22);
    rimOuterGeo.rotateY(Math.PI / 2);
    const rimInnerGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.06, 18);
    rimInnerGeo.rotateZ(Math.PI / 2);
    const discGeo = new THREE.CylinderGeometry(0.165, 0.165, 0.04, 18);
    discGeo.rotateZ(Math.PI / 2);
    const spokeGeo = new THREE.BoxGeometry(0.045, 0.225, 0.06);
    const hubGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.08, 10);
    hubGeo.rotateZ(Math.PI / 2);

    const defs = [
      { x: CAR_HALF_WIDTH, z: 1.38, steer: true }, { x: -CAR_HALF_WIDTH, z: 1.38, steer: true },
      { x: CAR_HALF_WIDTH, z: -1.36, steer: false }, { x: -CAR_HALF_WIDTH, z: -1.36, steer: false },
    ];
    for (const def of defs) {
      const pivot = new THREE.Group();
      pivot.position.set(def.x, WHEEL_R, def.z);
      this.root.add(pivot);
      const spin = new THREE.Group();
      pivot.add(spin);
      const tire = new THREE.Mesh(tireGeo, tireMat); tire.castShadow = true; spin.add(tire);
      const side = Math.sign(def.x);
      // dark wheel barrel
      const barrel = new THREE.Mesh(rimInnerGeo, new THREE.MeshStandardMaterial({ color: 0x1a1b1f, metalness: 0.6, roughness: 0.5 })); barrel.scale.set(1, 1.02, 1.02); spin.add(barrel);
      // brake disc visible behind spokes
      const disc = new THREE.Mesh(discGeo, discMat); disc.position.x = side * 0.13; spin.add(disc);
      const rim = new THREE.Mesh(rimOuterGeo, rimMat); rim.position.x = side * 0.155; spin.add(rim);
      for (let k = 0; k < 5; k++) {
        const spoke = new THREE.Mesh(spokeGeo, rimMat);
        spoke.position.x = side * 0.168;
        spoke.rotation.x = k * Math.PI * 2 / 5;
        spoke.position.y = Math.cos(k * Math.PI * 2 / 5) * 0.0; spoke.position.z = 0;
        // offset spoke outward from center so it forms a star
        const a = k * Math.PI * 2 / 5;
        spoke.position.y = Math.cos(a) * 0.095; spoke.position.z = Math.sin(a) * 0.095;
        spin.add(spoke);
      }
      const hub = new THREE.Mesh(hubGeo, rimMat); hub.position.x = side * 0.175; spin.add(hub);
      // gold brake caliper (static, on pivot)
      const cal = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.16, 0.1), this.goldMat);
      cal.position.set(side * 0.145, 0.08, def.z > 0 ? -0.1 : 0.1); pivot.add(cal);
      this.wheels.push({ pivot, spin, steer: def.steer, x: def.x, z: def.z });
    }

    // soft contact shadow under the car
    const c = document.createElement('canvas'); c.width = 64; c.height = 128;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(32, 64, 4, 32, 64, 32);
    g.addColorStop(0, 'rgba(0,0,0,0.6)'); g.addColorStop(0.6, 'rgba(0,0,0,0.3)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.save(); ctx.scale(1, 0.62); ctx.translate(0, 12); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(32, 48, 32, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    const blobTex = new THREE.CanvasTexture(c);
    const blob = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 5.4), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, opacity: 0.75, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }));
    blob.rotation.x = -Math.PI / 2; blob.position.y = 0.03; blob.renderOrder = 1;
    this.root.add(blob);
  }

  _buildEffects(scene) {
    // Skid marks pool
    const markGeo = new THREE.PlaneGeometry(0.3, 0.78);
    markGeo.rotateX(-Math.PI / 2);
    const markMat = new THREE.MeshBasicMaterial({ color: 0x0c0b0d, transparent: true, opacity: 0.5, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });
    this.skids = [];
    for (let i = 0; i < 140; i++) {
      const m = new THREE.Mesh(markGeo, markMat);
      m.visible = false; m.frustumCulled = true; m.renderOrder = 2;
      scene.add(m); this.skids.push(m);
    }
    this.skidIdx = 0;

    // Tire smoke / dust sprites
    this.smokeTex = makeSmokeTexture();
    this.smoke = [];
    for (let i = 0; i < 34; i++) {
      const mat = new THREE.SpriteMaterial({ map: this.smokeTex, transparent: true, opacity: 0, depthWrite: false, color: 0xe9e2d6, fog: true });
      const sp = new THREE.Sprite(mat);
      sp.visible = false; scene.add(sp);
      this.smoke.push({ sp, life: 0, max: 1, vx: 0, vy: 0, vz: 0, grow: 2, startSize: 0.7 });
    }
    this.smokeIdx = 0;
    this.markTimer = 0; this.smokeTimer = 0;
  }

  reset(x, z, yaw) {
    this.x = x; this.z = z; this.yaw = yaw;
    this.vx = 0; this.vz = 0; this.steer = 0; this.steerAngle = 0;
    this.speedKmh = 0; this.forwardSpeed = 0; this.lateralSpeed = 0; this.drift = 0; this.slip = 0;
    this.rpm = 0.12; this.gear = 1; this._prevVF = 0; this.visPitch = 0; this.visRoll = 0;
    this.collisionImpulse = 0; this.inWater = false;
    this.root.position.set(x, heightAt(x, z) + 0.09, z);
    this.root.rotation.set(0, yaw, 0);
    this.updateVisual(0.016, { throttle: 0, brake: 0, steer: 0, handbrake: false }, true);
  }

  step(dt, input, world, opts = {}) {
    dt = Math.min(dt, 0.05);
    if (dt <= 0) return;
    const s = this;
    const locked = !!opts.locked;

    // Steering smoothing
    const steerTarget = locked ? 0 : clamp(input.steer, -1, 1);
    const steerRate = steerTarget === 0 ? 9.0 : 5.8;
    s.steer += (steerTarget - s.steer) * Math.min(1, dt * steerRate);

    // Current axes
    let fx = Math.sin(s.yaw), fz = Math.cos(s.yaw);
    let lx = Math.cos(s.yaw), lz = -Math.sin(s.yaw);
    let vF = s.vx * fx + s.vz * fz;
    let vL = s.vx * lx + s.vz * lz;

    // Surface
    const nr = world.roads.nearestRoad(s.x, s.z);
    const offroad = !nr || nr.dist > 5.65;
    const hHere = heightAt(s.x, s.z);
    const inWater = hHere < 0.02;
    s.offroad = offroad; s.inWater = inWater;

    // Steering geometry
    const absF = Math.abs(vF);
    const steerLimit = 0.62 / (1 + absF * 0.042);
    s.steerAngle = s.steer * steerLimit;
    const throttle = locked ? 0 : clamp(input.throttle, 0, 1);
    const brake = locked ? 0.6 : clamp(input.brake, 0, 1);
    const handbrake = !locked && !!input.handbrake;

    // Yaw rate from bicycle model, limited by lateral grip
    let latMax = offroad ? 8.6 : (handbrake ? 19.5 : 13.2);
    if (inWater) latMax = 4;
    let yawRate = (vF / WHEELBASE) * Math.tan(s.steerAngle);
    const maxYaw = latMax / Math.max(4.5, absF);
    yawRate = clamp(yawRate, -maxYaw, maxYaw);
    if (handbrake && absF > 7) yawRate += s.steer * 0.42 * Math.sign(vF) * smoothstep(7, 30, absF);
    if (!locked) s.yaw += yawRate * dt;
    s.yawRate = yawRate;

    // New axes after yaw
    fx = Math.sin(s.yaw); fz = Math.cos(s.yaw);
    lx = Math.cos(s.yaw); lz = -Math.sin(s.yaw);
    vF = s.vx * fx + s.vz * fz;
    vL = s.vx * lx + s.vz * lz;

    // Longitudinal forces
    const maxSpeed = 69.5;
    let longAccel = 0;
    if (throttle > 0) {
      if (vF > -0.8) {
        const curve = Math.max(0.06, 1 - Math.pow(Math.max(vF, 0) / maxSpeed, 1.65));
        longAccel += throttle * 16.8 * curve * (offroad ? 0.64 : 1);
      } else {
        longAccel += 23;
      }
    }
    s.braking = false;
    if (brake > 0) {
      if (vF > 0.7) { longAccel -= brake * 27.5; s.braking = true; }
      else {
        const revCurve = Math.max(0, 1 - Math.max(-vF, 0) / 15);
        longAccel -= brake * 9.5 * (0.4 + 0.6 * revCurve) * (offroad ? 0.7 : 1);
        if (vF < -0.5) s.braking = true;
      }
    }
    s.handbrake = handbrake;
    if (handbrake) longAccel -= Math.sign(vF) * 9.0;
    // aerodynamic + rolling drag
    const drag = 0.00072 * vF * Math.abs(vF) + (offroad ? 0.62 : 0.13) * vF + (offroad && Math.abs(vF) > 0.4 ? 1.5 * Math.sign(vF) : 0);
    longAccel -= drag;
    // gravity along slope
    const eps = 2.2;
    const slope = (heightAt(s.x + fx * eps, s.z + fz * eps) - heightAt(s.x - fx * eps, s.z - fz * eps)) / (2 * eps);
    longAccel -= 9.81 * clamp(slope, -0.38, 0.38) * 0.85;
    if (inWater) { longAccel = longAccel * 0.08 - 3.2 * vF; }

    let newVF = vF + longAccel * dt;
    if (throttle === 0 && brake === 0 && Math.abs(newVF) < 0.6) newVF *= Math.pow(0.02, dt);
    if (newVF < -16) newVF = -16;
    if (newVF > 88) newVF = 88;

    // Lateral tyre grip (HDR — Horizon Driving Response)
    let grip = offroad ? 2.9 : 7.3;
    if (handbrake) grip = offroad ? 1.9 : 3.0;
    if (!offroad && throttle > 0.82 && Math.abs(s.steer) > 0.5 && Math.abs(newVF) > 15) grip -= 1.9;
    if (inWater) grip = 3.2;
    grip = Math.max(1.25, grip);
    const newVL = vL * Math.exp(-grip * dt);

    s.vx = fx * newVF + lx * newVL;
    s.vz = fz * newVF + lz * newVL;
    s.x += s.vx * dt;
    s.z += s.vz * dt;

    // World collisions
    s.collisionImpulse = 0;
    for (const c of world.colliders) {
      const dx = s.x - c.x, dz = s.z - c.z;
      const minD = c.r + 1.5;
      const d2 = dx * dx + dz * dz;
      if (d2 < minD * minD && d2 > 0.0001) {
        const d = Math.sqrt(d2), nx = dx / d, nz = dz / d;
        s.x = c.x + nx * minD; s.z = c.z + nz * minD;
        const vn = s.vx * nx + s.vz * nz;
        if (vn < 0) {
          s.vx -= nx * vn * 1.28; s.vz -= nz * vn * 1.28;
          s.vx *= 0.93; s.vz *= 0.93;
          s.collisionImpulse = Math.max(s.collisionImpulse, -vn);
        }
      }
    }
    // World bounds
    const lim = 1915;
    if (s.x > lim) { s.x = lim; if (s.vx > 0) s.vx *= -0.25; }
    if (s.x < -lim) { s.x = -lim; if (s.vx < 0) s.vx *= -0.25; }
    if (s.z > lim) { s.z = lim; if (s.vz > 0) s.vz *= -0.25; }
    if (s.z < -lim) { s.z = -lim; if (s.vz < 0) s.vz *= -0.25; }

    // Telemetry
    s.forwardSpeed = newVF;
    s.lateralSpeed = newVL;
    s.speedKmh = Math.hypot(s.vx, s.vz) * 3.6;
    s.accel = (newVF - s._prevVF) / Math.max(dt, 0.001);
    s._prevVF = newVF;
    s.drift = clamp((Math.abs(newVL) - 1.8) / 8.5, 0, 1);
    if (handbrake && absF > 6 && Math.abs(s.steer) > 0.25) s.drift = Math.max(s.drift, 0.55);
    s.slip = Math.abs(newVL);
    s.throttle = throttle;
    s.brakingHard = s.braking && brake > 0.5;

    // Gear + RPM
    const kmh = Math.max(0, s.speedKmh);
    let gear = 1;
    for (let i = 0; i < GEAR_LIMITS.length - 1; i++) if (kmh >= GEAR_LIMITS[i]) gear = i + 1;
    gear = Math.min(gear, 7);
    s.gear = gear;
    const lo = GEAR_LIMITS[gear - 1], hi = GEAR_LIMITS[gear];
    const inGear = clamp((kmh - lo) / (hi - lo), 0, 1);
    let targetRpm = gear === 1 ? 0.14 + throttle * 0.32 + inGear * 0.42 : 0.34 + inGear * 0.55 + throttle * 0.08;
    if (kmh < 2) targetRpm = 0.12 + throttle * 0.55;
    if (s.drift > 0.3) targetRpm += s.drift * 0.12;
    targetRpm = clamp(targetRpm, 0.08, 1.0);
    s.rpm += (targetRpm - s.rpm) * Math.min(1, dt * 9);
    s.wheelSpin += (newVF / WHEEL_R) * dt;

    // Effects
    this._emitEffects(dt, { offroad, handbrake, speed: absF });
  }

  _emitEffects(dt, ctx) {
    const s = this;
    const fx = Math.sin(s.yaw), fz = Math.cos(s.yaw), lx = Math.cos(s.yaw), lz = -Math.sin(s.yaw);
    const drifting = (s.drift > 0.22 && Math.abs(s.forwardSpeed) > 5) || (ctx.handbrake && Math.abs(s.forwardSpeed) > 4);
    const dusty = ctx.offroad && !s.inWater && Math.abs(s.forwardSpeed) > 6;
    // Skid marks
    s.markTimer -= dt;
    if (drifting && !ctx.offroad && s.markTimer <= 0) {
      s.markTimer = 0.028;
      for (const side of [-1, 1]) {
        const wx = s.x - fx * 1.36 + lx * side * 0.83;
        const wz = s.z - fz * 1.36 + lz * side * 0.83;
        const m = s.skids[s.skidIdx];
        s.skidIdx = (s.skidIdx + 1) % s.skids.length;
        m.visible = true;
        m.position.set(wx, heightAt(wx, wz) + 0.145, wz);
        m.rotation.set(0, s.yaw + (Math.random() - 0.5) * 0.15, 0);
        const sc = 0.85 + Math.random() * 0.35;
        m.scale.set(sc, 1, 1 + Math.random() * 0.5);
      }
    } else if (!drifting) s.markTimer = 0;

    // Smoke / dust
    s.smokeTimer -= dt;
    const wantSmoke = drifting || dusty;
    if (wantSmoke && s.smokeTimer <= 0) {
      s.smokeTimer = drifting ? 0.045 : 0.07;
      const count = drifting ? 2 : 1;
      for (let k = 0; k < count; k++) {
        const p = s.smoke[s.smokeIdx];
        s.smokeIdx = (s.smokeIdx + 1) % s.smoke.length;
        const side = k === 0 ? -1 : 1;
        const rx = s.x - fx * 1.45 + (Math.random() - 0.5) * 0.4 + lx * side * 0.78;
        const rz = s.z - fz * 1.45 + (Math.random() - 0.5) * 0.4 + lz * side * 0.78;
        p.sp.visible = true;
        p.sp.position.set(rx, heightAt(rx, rz) + 0.28, rz);
        p.life = 0; p.max = 0.75 + Math.random() * 0.55;
        p.vx = s.vx * 0.12 + (Math.random() - 0.5) * 1.8;
        p.vz = s.vz * 0.12 + (Math.random() - 0.5) * 1.8;
        p.vy = 0.55 + Math.random() * 0.8;
        p.grow = drifting ? 2.9 : 2.2;
        p.startSize = drifting ? 0.75 : 0.9;
        const col = dusty ? [0.78, 0.66, 0.48] : [0.92, 0.9, 0.88];
        p.sp.material.color.setRGB(col[0], col[1], col[2]);
        p.sp.scale.setScalar(p.startSize);
        p.sp.material.opacity = 0.0;
        p.dusty = dusty;
      }
    }
    // update smoke particles
    for (const p of s.smoke) {
      if (!p.sp.visible) continue;
      p.life += dt;
      const t = p.life / p.max;
      if (t >= 1) { p.sp.visible = false; p.sp.material.opacity = 0; continue; }
      p.sp.position.x += p.vx * dt; p.sp.position.z += p.vz * dt; p.sp.position.y += p.vy * dt;
      p.vx *= 0.985; p.vz *= 0.985; p.vy *= 0.98;
      const scale = p.startSize + p.grow * t;
      p.sp.scale.setScalar(scale);
      p.sp.material.opacity = Math.sin(Math.min(1, t * 5) * Math.PI * 0.5) * (1 - t) * 0.55;
    }
  }

  updateVisual(dt, input, snap = false) {
    const s = this;
    const fx = Math.sin(s.yaw), fz = Math.cos(s.yaw), lx = Math.cos(s.yaw), lz = -Math.sin(s.yaw);
    const h = heightAt(s.x, s.z);
    const hF = heightAt(s.x + fx * 1.37, s.z + fz * 1.37);
    const hB = heightAt(s.x - fx * 1.37, s.z - fz * 1.37);
    const hL = heightAt(s.x + lx * 0.84, s.z + lz * 0.84);
    const hR = heightAt(s.x - lx * 0.84, s.z - lz * 0.84);
    const pitch = -Math.atan2(hF - hB, 2.74);
    const roll = Math.atan2(hL - hR, 1.68);
    s.root.position.set(s.x, h + 0.085, s.z);
    s.root.rotation.set(pitch, s.yaw, roll);

    // Body suspension motion
    const K = snap ? 1 : Math.min(1, dt * 7.5);
    const targetPitch = clamp(-s.accel * 0.0038, -0.05, 0.065);
    const targetRoll = clamp(s.yawRate * s.forwardSpeed * 0.0085 + s.lateralSpeed * 0.006, -0.085, 0.085);
    s.visPitch += (targetPitch - s.visPitch) * K;
    s.visRoll += (targetRoll - s.visRoll) * K;
    const bumpAmp = (s.offroad ? 0.017 : 0.003) * clamp(Math.abs(s.forwardSpeed) / 25, 0, 1);
    const bump = Math.sin(s.wheelSpin * 3.1) * bumpAmp + Math.sin(s.wheelSpin * 7.3 + 1.2) * bumpAmp * 0.5;
    s.chassis.position.y = 0.44 + bump;
    s.chassis.rotation.x = s.visPitch;
    s.chassis.rotation.z = s.visRoll;

    // Wheels
    for (const w of s.wheels) {
      w.spin.rotation.x = s.wheelSpin;
      if (w.steer) w.pivot.rotation.y = s.steer * 0.5 / (1 + Math.abs(s.forwardSpeed) * 0.015);
    }
    // brake lights
    const brakeGlow = s.braking || s.handbrake ? 1 : 0;
    const targetTail = brakeGlow ? 7.5 : 2.6;
    s.tailMat.color.setRGB(targetTail, 0.1 * targetTail * 0.4, 0.06 * targetTail * 0.4);
  }
}

// ---------------------------------------------------------------------------
// Lightweight traffic / rival car
// ---------------------------------------------------------------------------
const trafficGeo = {};
function getTrafficGeo() {
  if (!trafficGeo.body) {
    trafficGeo.body = new RoundedBoxGeometry(1.84, 0.62, 4.15, 3, 0.2);
    trafficGeo.cabin = new RoundedBoxGeometry(1.56, 0.56, 2.05, 3, 0.22);
    trafficGeo.roof = new RoundedBoxGeometry(1.38, 0.08, 1.5, 2, 0.04);
    trafficGeo.tire = new THREE.CylinderGeometry(0.34, 0.34, 0.25, 14, 1); trafficGeo.tire.rotateZ(Math.PI / 2);
    trafficGeo.rim = new THREE.CylinderGeometry(0.2, 0.2, 0.27, 12, 1); trafficGeo.rim.rotateZ(Math.PI / 2);
    trafficGeo.lightF = new THREE.BoxGeometry(0.42, 0.09, 0.06);
    trafficGeo.lightR = new THREE.BoxGeometry(0.5, 0.09, 0.06);
    trafficGeo.glassMat = new THREE.MeshPhysicalMaterial({ color: 0x0b111a, metalness: 0.85, roughness: 0.08, envMapIntensity: 1.6 });
    trafficGeo.tireMat = new THREE.MeshStandardMaterial({ color: 0x15161a, roughness: 0.9 });
    trafficGeo.rimMat = new THREE.MeshStandardMaterial({ color: 0xc9ccd2, metalness: 0.9, roughness: 0.25, envMapIntensity: 1.2 });
    trafficGeo.darkMat = new THREE.MeshStandardMaterial({ color: 0x14151a, roughness: 0.6, metalness: 0.3 });
    trafficGeo.headMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 5.2, 6) });
    trafficGeo.tailMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 0.15, 0.08) });
  }
  return trafficGeo;
}

export function createTrafficCar(scene, color = '#b03a34') {
  const G = getTrafficGeo();
  const group = new THREE.Group();
  group.rotation.order = 'YXZ';
  scene.add(group);
  const paint = new THREE.MeshPhysicalMaterial({ color, metalness: 0.65, roughness: 0.3, clearcoat: 0.9, clearcoatRoughness: 0.12, envMapIntensity: 1.25 });
  const body = new THREE.Mesh(G.body, paint); body.position.y = 0.62; body.castShadow = false; group.add(body);
  const cabin = new THREE.Mesh(G.cabin, G.glassMat); cabin.position.set(0, 1.12, -0.15); group.add(cabin);
  const roof = new THREE.Mesh(G.roof, paint); roof.position.set(0, 1.41, -0.2); group.add(roof);
  // hood/trunk accent & bumpers
  const bumperF = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.22, 0.18), G.darkMat); bumperF.position.set(0, 0.38, 2.02); group.add(bumperF);
  const bumperR = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.2, 0.16), G.darkMat); bumperR.position.set(0, 0.38, -2.04); group.add(bumperR);
  for (const sx of [-0.56, 0.56]) {
    const hl = new THREE.Mesh(G.lightF, G.headMat); hl.position.set(sx, 0.68, 2.06); group.add(hl);
    const tl = new THREE.Mesh(G.lightR, G.tailMat); tl.scale.x = 0.8; tl.position.set(sx, 0.74, -2.06); group.add(tl);
  }
  // license plate
  const plate = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.11, 0.03), new THREE.MeshStandardMaterial({ color: 0xf0eee6, roughness: 0.5 }));
  plate.position.set(0, 0.52, -2.13); group.add(plate);
  const wheels = [];
  const defs = [[0.84, 1.34], [-0.84, 1.34], [0.84, -1.32], [-0.84, -1.32]];
  for (const [wx, wz] of defs) {
    const pivot = new THREE.Group(); pivot.position.set(wx, 0.34, wz); group.add(pivot);
    const spin = new THREE.Group(); pivot.add(spin);
    const t = new THREE.Mesh(G.tire, G.tireMat); spin.add(t);
    const rim = new THREE.Mesh(G.rim, G.rimMat); rim.position.x = Math.sign(wx) * 0.02; spin.add(rim);
    wheels.push({ pivot, spin, steer: wz > 0 });
  }
  // contact shadow
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 5.0), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.28, depthWrite: false }));
  sh.rotation.x = -Math.PI / 2; sh.position.y = 0.035; group.add(sh);

  let spinAcc = 0;
  return {
    group, wheels, paint,
    setPose(x, z, yaw, steer = 0) {
      const fx = Math.sin(yaw), fz = Math.cos(yaw), lx = Math.cos(yaw), lz = -Math.sin(yaw);
      const h = heightAt(x, z);
      const hF = heightAt(x + fx * 1.34, z + fz * 1.34), hB = heightAt(x - fx * 1.34, z - fz * 1.34);
      const hL = heightAt(x + lx * 0.84, z + lz * 0.84), hR = heightAt(x - lx * 0.84, z - lz * 0.84);
      group.position.set(x, h + 0.04, z);
      group.rotation.set(-Math.atan2(hF - hB, 2.68), yaw, Math.atan2(hL - hR, 1.68));
    },
    roll(dt, speed) {
      spinAcc += speed * dt / 0.34;
      for (const w of wheels) w.spin.rotation.x = spinAcc;
    },
    setSteer(angle) { for (const w of wheels) if (w.steer) w.pivot.rotation.y = angle; },
    setVisible(v) { group.visible = v; },
    setTailBright(b) { /* shared material across traffic; no-op for now */ },
  };
}
