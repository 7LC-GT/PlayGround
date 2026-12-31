import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import * as TX from './textures.js';

function R(w, h, d, r = 0.08, seg = 4) {
  return new RoundedBoxGeometry(w, h, d, seg, r);
}

function part(geo, mat, parent, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, cast = true) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  m.castShadow = cast;
  m.receiveShadow = false;
  parent.add(m);
  return m;
}

export function createCarModel({ color = 0x1747c8, stripe = 0xf4f1e8, accent = 0xe4372f, plate = 'DH 512 · FR', simple = false } = {}) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  body.position.y = 0.0;
  root.add(body);

  const paint = new THREE.MeshPhysicalMaterial({
    color, metalness: 0.66, roughness: 0.24, clearcoat: 1.0, clearcoatRoughness: 0.045, envMapIntensity: 1.5,
  });
  const paintDark = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(color).multiplyScalar(0.55), metalness: 0.7, roughness: 0.3, clearcoat: 1.0, clearcoatRoughness: 0.06, envMapIntensity: 1.3,
  });
  const stripeMat = new THREE.MeshPhysicalMaterial({ color: stripe, metalness: 0.35, roughness: 0.3, clearcoat: 0.9, clearcoatRoughness: 0.08, envMapIntensity: 1.2 });
  const accentMat = new THREE.MeshPhysicalMaterial({ color: accent, metalness: 0.4, roughness: 0.3, clearcoat: 0.9, envMapIntensity: 1.2 });
  const carbon = new THREE.MeshStandardMaterial({ color: 0x0d0f13, metalness: 0.5, roughness: 0.34, envMapIntensity: 1.2 });
  const plastic = new THREE.MeshStandardMaterial({ color: 0x0a0b0d, metalness: 0.1, roughness: 0.66, envMapIntensity: 0.7 });
  const rubber = new THREE.MeshStandardMaterial({ color: 0x0b0b0c, metalness: 0.0, roughness: 0.9 });
  const chrome = new THREE.MeshStandardMaterial({ color: 0xd9dee6, metalness: 1.0, roughness: 0.12, envMapIntensity: 1.8 });
  const rimDark = new THREE.MeshStandardMaterial({ color: 0x1b1e24, metalness: 0.85, roughness: 0.3, envMapIntensity: 1.3 });
  const rimSilver = new THREE.MeshStandardMaterial({ color: 0xc7ccd5, metalness: 0.95, roughness: 0.2, envMapIntensity: 1.6 });
  const caliperMat = new THREE.MeshStandardMaterial({ color: 0xe0322b, metalness: 0.3, roughness: 0.4, emissive: 0x3a0604, emissiveIntensity: 0.4 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x0a1722, metalness: 0.55, roughness: 0.045, clearcoat: 1.0, clearcoatRoughness: 0.03, envMapIntensity: 1.9 });
  const headMat = new THREE.MeshStandardMaterial({ color: 0xe8f2ff, emissive: 0xcfe4ff, emissiveIntensity: 5.2, roughness: 0.25, metalness: 0.2 });
  const drlMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xdcecff, emissiveIntensity: 6.5, roughness: 0.3 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0x5a0606, emissive: 0xff1a12, emissiveIntensity: 2.6, roughness: 0.3 });
  const reverseMat = new THREE.MeshStandardMaterial({ color: 0xdddddd, emissive: 0xffffff, emissiveIntensity: 0.2, roughness: 0.3 });
  const plateTex = TX.makeCanvasTexture(512, 128, (ctx, w, h) => {
    ctx.fillStyle = '#f3f1ea'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#20242c'; ctx.lineWidth = 8; ctx.strokeRect(6, 6, w - 12, h - 12);
    ctx.fillStyle = '#1b3fa0'; ctx.fillRect(6, 6, 58, h - 12);
    ctx.fillStyle = '#f3f1ea'; ctx.font = '700 34px "Manrope", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('F', 35, h / 2 + 2);
    ctx.fillStyle = '#15181d'; ctx.font = '800 72px "Manrope", sans-serif';
    ctx.fillText(plate, w / 2 + 26, h / 2 + 4);
    ctx.fillStyle = '#c02424'; ctx.fillRect(w - 58, 6, 52, h - 12);
  });
  const plateMat = new THREE.MeshStandardMaterial({ map: plateTex, roughness: 0.55, metalness: 0.15 });

  // ---------- Lower chassis + main body ----------
  part(R(1.80, 0.22, 4.3, 0.09, 4), carbon, body, 0, 0.36, 0);
  part(R(1.91, 0.48, 4.38, 0.19, 6), paint, body, 0, 0.665, 0);
  // sculpted side skirts
  part(R(0.12, 0.14, 2.3, 0.05, 3), carbon, body, 0.95, 0.4, 0);
  part(R(0.12, 0.14, 2.3, 0.05, 3), carbon, body, -0.95, 0.4, 0);
  // front nose and hood
  part(R(1.84, 0.34, 0.62, 0.16, 5), paint, body, 0, 0.67, 2.05);
  part(R(1.66, 0.22, 1.42, 0.11, 5), paint, body, 0, 0.9, 1.35, 0.035, 0, 0);
  // hood crease lines
  part(R(0.05, 0.025, 1.28, 0.012, 2), paintDark, body, 0.36, 1.012, 1.32, 0.035, 0, 0);
  part(R(0.05, 0.025, 1.28, 0.012, 2), paintDark, body, -0.36, 1.012, 1.32, 0.035, 0, 0);
  // front splitter & canards
  part(R(1.9, 0.065, 0.58, 0.03, 3), carbon, body, 0, 0.365, 2.1);
  part(R(0.22, 0.04, 0.34, 0.02, 2), carbon, body, 0.91, 0.5, 2.08);
  part(R(0.22, 0.04, 0.34, 0.02, 2), carbon, body, -0.91, 0.5, 2.08);
  // grille + intakes
  part(R(1.02, 0.2, 0.1, 0.045, 3), plastic, body, 0, 0.59, 2.325);
  for (let i = 0; i < 5; i++) part(R(0.96, 0.018, 0.03, 0.005, 2), carbon, body, 0, 0.52 + i * 0.035, 2.38);
  part(R(0.38, 0.16, 0.1, 0.04, 3), plastic, body, 0.68, 0.63, 2.31, 0, 0.32, 0);
  part(R(0.38, 0.16, 0.1, 0.04, 3), plastic, body, -0.68, 0.63, 2.31, 0, -0.32, 0);
  // badge
  const badge = part(new THREE.CylinderGeometry(0.06, 0.06, 0.025, 6), new THREE.MeshStandardMaterial({ color: 0xf1c14e, metalness: 0.95, roughness: 0.22, envMapIntensity: 1.6 }), body, 0, 0.775, 2.365, Math.PI / 2, 0, 0);
  badge.castShadow = false;

  // headlights — slim angry eyes
  for (const s of [1, -1]) {
    part(R(0.46, 0.095, 0.16, 0.04, 3), headMat, body, s * 0.6, 0.815, 2.23, 0, s * 0.26, s * -0.1, false);
    part(R(0.3, 0.035, 0.07, 0.015, 2), drlMat, body, s * 0.63, 0.742, 2.315, 0, s * 0.26, s * -0.08, false);
    part(R(0.07, 0.19, 0.08, 0.025, 2), drlMat, body, s * 0.83, 0.77, 2.17, 0, s * 0.4, 0, false);
    part(R(0.36, 0.06, 0.12, 0.025, 3), carbon, body, s * 0.6, 0.86, 2.24, 0.02, s * 0.26, s * -0.1);
  }

  // ---------- Cabin / greenhouse ----------
  part(R(1.52, 0.46, 2.02, 0.22, 6), paint, body, 0, 1.1, -0.34);
  part(R(1.28, 0.11, 1.42, 0.055, 5), paint, body, 0, 1.385, -0.4);
  if (!simple) {
    // windshield + rear window
    part(R(1.43, 0.76, 0.055, 0.045, 4), glass, body, 0, 1.185, 0.635, -0.86, 0, 0, false);
    part(R(1.3, 0.6, 0.055, 0.045, 4), glass, body, 0, 1.22, -1.26, 0.98, 0, 0, false);
    // side glass + B pillar
    for (const s of [1, -1]) {
      part(R(0.045, 0.29, 1.36, 0.05, 4), glass, body, s * 0.752, 1.205, -0.3, 0, 0, s * -0.12, false);
      part(R(0.06, 0.34, 0.1, 0.025, 2), carbon, body, s * 0.765, 1.19, -0.36, 0, 0, s * -0.12);
      // roof rail / A pillar accents
      part(R(0.075, 0.075, 1.32, 0.03, 3), paint, body, s * 0.655, 1.415, -0.42);
    }
  }
  // racing stripes
  if (!simple) {
    for (const s of [1, -1]) {
      part(R(0.2, 0.03, 1.35, 0.012, 2), stripeMat, body, s * 0.235, 1.018, 1.35, 0.035, 0, 0, false);
      part(R(0.2, 0.025, 1.34, 0.012, 2), stripeMat, body, s * 0.235, 1.447, -0.4, 0, 0, 0, false);
      part(R(0.2, 0.03, 0.9, 0.012, 2), stripeMat, body, s * 0.235, 0.94, -1.72, 0.07, 0, 0, false);
    }
    // side tricolor flash
    for (const s of [1, -1]) {
      part(R(0.03, 0.055, 0.36, 0.012, 2), stripeMat, body, s * 0.958, 0.78, -0.92, 0, 0, 0, false);
      part(R(0.03, 0.055, 0.2, 0.012, 2), accentMat, body, s * 0.958, 0.73, -0.96, 0, 0, 0, false);
    }
    // mirrors
    for (const s of [1, -1]) {
      part(R(0.32, 0.09, 0.06, 0.03, 2), carbon, body, s * 0.97, 1.0, 0.46);
      part(R(0.2, 0.13, 0.16, 0.05, 3), paint, body, s * 1.08, 1.035, 0.48);
    }
    // door seams / handle
    for (const s of [1, -1]) {
      part(R(0.035, 0.035, 0.24, 0.012, 2), carbon, body, s * 0.958, 0.9, -0.2);
      part(R(0.07, 0.34, 0.05, 0.02, 2), carbon, body, s * 0.77, 0.96, 0.62, -0.55, 0, 0);
    }
  }
  // rear deck
  part(R(1.79, 0.2, 1.15, 0.1, 4), paint, body, 0, 0.915, -1.64, -0.025, 0, 0);
  // ducktail / spoiler
  part(R(1.68, 0.06, 0.36, 0.03, 3), carbon, body, 0, 1.085, -2.08, 0.12, 0, 0);
  for (const s of [1, -1]) {
    part(R(0.065, 0.19, 0.24, 0.025, 2), carbon, body, s * 0.64, 1.005, -2.08);
    part(R(0.045, 0.11, 0.38, 0.02, 2), accentMat, body, s * 0.86, 1.085, -2.08, 0.12, 0, 0);
  }
  // rear bumper + diffuser
  part(R(1.84, 0.32, 0.32, 0.13, 4), paintDark, body, 0, 0.58, -2.1);
  part(R(1.56, 0.18, 0.28, 0.05, 3), carbon, body, 0, 0.41, -2.1);
  for (let i = -3; i <= 3; i++) part(R(0.045, 0.2, 0.36, 0.015, 2), carbon, body, i * 0.2, 0.38, -2.16);
  // exhaust tips
  for (const s of [1, -1]) {
    part(new THREE.CylinderGeometry(0.075, 0.085, 0.26, 16, 1, true), chrome, body, s * 0.46, 0.47, -2.23, Math.PI / 2, 0, 0);
    part(new THREE.CylinderGeometry(0.058, 0.07, 0.12, 16), plastic, body, s * 0.46, 0.47, -2.25, Math.PI / 2, 0, 0);
  }
  // full-width taillight bar + claws
  part(R(1.5, 0.075, 0.09, 0.03, 3), tailMat, body, 0, 0.855, -2.285, 0, 0, 0, false);
  for (const s of [1, -1]) {
    part(R(0.1, 0.22, 0.09, 0.035, 3), tailMat, body, s * 0.73, 0.78, -2.27, 0, s * -0.25, 0.15, false);
    part(R(0.16, 0.06, 0.07, 0.02, 2), reverseMat, body, s * 0.42, 0.66, -2.295, 0, 0, 0, false);
  }
  // rear plate + badge
  const plateMesh = part(new THREE.PlaneGeometry(0.6, 0.15), plateMat, body, 0, 0.655, -2.321, 0, Math.PI, 0, false);
  // fender flares over wheels
  for (const s of [1, -1]) for (const zz of [1.36, -1.36]) {
    part(R(0.2, 0.28, 1.02, 0.11, 4), paint, body, s * 0.925, 0.72, zz);
    // wheel arch shadow
    part(R(0.24, 0.42, 0.86, 0.16, 4), plastic, body, s * 0.9, 0.46, zz);
  }

  // ---------- Wheels ----------
  const wheels = [];
  const wheelR = 0.35, wheelW = 0.28;
  const tireGeo = new THREE.CylinderGeometry(wheelR, wheelR, wheelW, 28, 1, false);
  tireGeo.rotateZ(Math.PI / 2);
  const sidewallGeo = new THREE.TorusGeometry(wheelR - 0.055, 0.052, 8, 30);
  sidewallGeo.rotateY(Math.PI / 2);
  const rimBarrelGeo = new THREE.CylinderGeometry(0.25, 0.25, wheelW + 0.014, 24, 1, true);
  rimBarrelGeo.rotateZ(Math.PI / 2);
  const rimFaceGeo = new THREE.CylinderGeometry(0.252, 0.252, 0.035, 24);
  rimFaceGeo.rotateZ(Math.PI / 2);
  const lipGeo = new THREE.TorusGeometry(0.252, 0.022, 8, 30);
  lipGeo.rotateY(Math.PI / 2);
  const hubGeo = new THREE.CylinderGeometry(0.07, 0.075, 0.06, 14);
  hubGeo.rotateZ(Math.PI / 2);
  const spokeGeo = R(0.05, 0.425, 0.058, 0.018, 2);

  const mkWheel = (x, z, outer) => {
    const pivot = new THREE.Group();
    pivot.position.set(x, wheelR, z);
    root.add(pivot);
    const spin = new THREE.Group();
    pivot.add(spin);
    const tire = new THREE.Mesh(tireGeo, rubber);
    tire.castShadow = true; spin.add(tire);
    for (const sx of [-1, 1]) {
      const sw = new THREE.Mesh(sidewallGeo, rubber); sw.position.x = sx * (wheelW / 2 - 0.018); spin.add(sw);
    }
    const barrel = new THREE.Mesh(rimBarrelGeo, rimDark); barrel.castShadow = false; spin.add(barrel);
    const face = new THREE.Mesh(rimFaceGeo, rimDark); face.position.x = outer * 0.129; spin.add(face);
    const lip = new THREE.Mesh(lipGeo, chrome); lip.position.x = outer * 0.146; spin.add(lip);
    const hub = new THREE.Mesh(hubGeo, chrome); hub.position.x = outer * 0.155; spin.add(hub);
    for (let k = 0; k < 5; k++) {
      const a = k * Math.PI * 2 / 5;
      const sp = new THREE.Mesh(spokeGeo, rimSilver);
      sp.position.set(outer * 0.152, Math.cos(a) * 0.137, Math.sin(a) * 0.137);
      sp.rotation.x = -a;
      spin.add(sp);
      // split spoke
      for (const ds of [-1, 1]) {
        const sp2 = new THREE.Mesh(spokeGeo, rimSilver);
        const a2 = a + ds * 0.15;
        sp2.position.set(outer * 0.145, Math.cos(a2) * 0.13, Math.sin(a2) * 0.13);
        sp2.rotation.x = -a2;
        sp2.scale.set(0.7, 0.78, 0.8);
        spin.add(sp2);
      }
    }
    // brake caliper (red) — fixed to pivot, not spinning
    const cal = new THREE.Mesh(R(0.075, 0.17, 0.11, 0.03, 2), caliperMat);
    cal.position.set(outer * 0.09, 0.04, -0.165);
    pivot.add(cal);
    wheels.push({ pivot, spin, outer, front: z > 0 });
    return pivot;
  };
  mkWheel(0.865, 1.36, 1);
  mkWheel(-0.865, 1.36, -1);
  mkWheel(0.865, -1.36, 1);
  mkWheel(-0.865, -1.36, -1);

  return {
    root, body, wheels, mats: { paint, tailMat, reverseMat, headMat, drlMat, glass, accentMat },
    dims: { length: 4.62, width: 1.98, height: 1.46 },
  };
}
