import * as THREE from 'three';
import { Builder, roofGable, gableGeo } from './builder.js';
import { terrainHeight } from './terrain.js';
import { addHouse, addSignPost, addWindow } from './buildingKit.js';
import * as TX from './textures.js';
import { mulberry32, smoothstep } from './utils.js';

function makePavingTexture() {
  return TX.makeCanvasTexture(512, 512, (ctx, w, h) => {
    const rng = mulberry32(303);
    ctx.fillStyle = '#b8a487'; ctx.fillRect(0, 0, w, h);
    // warm stone slabs in offset courses
    const rows = 8, cols = 8;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols + 1; c++) {
        const off = (r % 2) * (w / cols / 2);
        const x = c * w / cols - off, y = r * h / rows;
        const tone = 165 + Math.floor(rng() * 45);
        ctx.fillStyle = `rgb(${tone + 12},${tone},${tone - 22})`;
        ctx.fillRect(x + 2, y + 2, w / cols - 4, h / rows - 4);
        ctx.fillStyle = 'rgba(255,240,210,0.12)';
        ctx.fillRect(x + 4, y + 4, w / cols - 8, 3);
      }
    }
    // speckle / wear
    for (let i = 0; i < 9000; i++) {
      ctx.fillStyle = rng() > 0.5 ? 'rgba(70,55,40,0.16)' : 'rgba(255,240,215,0.12)';
      ctx.fillRect(rng() * w, rng() * h, 1 + rng() * 2, 1 + rng() * 2);
    }
    // subtle moss in joints
    for (let i = 0; i < 60; i++) {
      ctx.fillStyle = 'rgba(92,105,58,0.18)';
      ctx.beginPath(); ctx.ellipse(rng() * w, rng() * h, 4 + rng() * 10, 2 + rng() * 5, rng() * 3, 0, 6.3); ctx.fill();
    }
  }, { repeat: true });
}

function buildChurch(world, b, x, z, ry) {
  const y = terrainHeight(x, z);
  b.push(x, y, z, ry);
  // Nave
  b.box('stone', 13.2, 3.4, 20.4, 0, -1.2, -1);
  b.box('wallBeige', 12.4, 9.2, 19.6, 0, 4.6, -1);
  roofGable(b, 'roofTerracottaDark', 'wallBeige', 12.4, 19.6, 0, 9.2, -1, 3.6, 0.5);
  // buttresses
  for (const sx of [-1, 1]) for (let k = 0; k < 5; k++) {
    b.box('stone', 0.85, 6.8, 1.0, sx * 6.55, 3.4, -9.2 + k * 4.1);
    b.box('stone', 0.6, 1.8, 0.9, sx * 6.55, 7.6, -9.2 + k * 4.1);
  }
  // Tall side windows
  for (const sx of [-1, 1]) for (let k = 0; k < 4; k++) {
    const zz = -7.2 + k * 4.1;
    b.box(k % 2 ? 'glassLit' : 'glass', 0.1, 2.6, 0.85, sx * 6.23, 5.8, zz);
    b.box('trim', 0.16, 2.9, 0.14, sx * 6.25, 5.8, zz - 0.52);
    b.box('trim', 0.16, 2.9, 0.14, sx * 6.25, 5.8, zz + 0.52);
  }
  // Front facade (z = +8.8)
  const zF = 8.82;
  b.box('trim', 2.9, 3.9, 0.2, 1.0, 2.2, zF);
  b.box('woodDark', 2.2, 3.5, 0.16, 1.0, 2.05, zF + 0.1);
  b.box('gold', 0.12, 0.12, 0.08, 1.55, 2.0, zF + 0.2);
  // stone arch above door
  b.add('stone', new THREE.CylinderGeometry(1.55, 1.55, 0.32, 18, 1, false, 0, Math.PI), 1.0, 4.1, zF + 0.02, Math.PI / 2, Math.PI / 2, 0);
  // Rose window
  b.cyl('trim', 1.85, 1.85, 0.16, 24, 1.0, 7.4, zF + 0.06, Math.PI / 2, 0, 0);
  b.cyl('glassLit', 1.42, 1.42, 0.18, 24, 1.0, 7.4, zF + 0.11, Math.PI / 2, 0, 0);
  for (let a = 0; a < 8; a++) {
    b.box('stoneDark', 0.09, 2.85, 0.1, 1.0, 7.4, zF + 0.23, 0, 0, a * Math.PI / 8);
    b.box('stoneDark', 0.09, 2.85, 0.1, 1.0, 7.4, zF + 0.24, 0, 0, a * Math.PI / 8 + Math.PI / 2);
  }
  // Bell tower, front-left
  const tx = -6.9, tz = 6.2;
  b.box('stone', 5.9, 3.4, 5.9, tx, -1.2, tz);
  b.box('wallBeige', 5.2, 19.0, 5.2, tx, 9.5, tz);
  b.box('trim', 5.7, 0.42, 5.7, tx, 18.85, tz);
  b.box('trim', 5.6, 0.3, 5.6, tx, 13.2, tz);
  // belfry openings
  for (const s of [-1, 1]) {
    b.box('iron', 1.3, 2.7, 0.16, tx + s * 2.62, 16.5, tz);
    b.box('iron', 0.16, 2.7, 1.3, tx, 16.5, tz + s * 2.62);
    b.add('trim', new THREE.CylinderGeometry(0.65, 0.65, 0.18, 14, 1, false, 0, Math.PI), tx + s * 2.64, 17.85, tz, Math.PI / 2, Math.PI / 2, 0);
    b.add('trim', new THREE.CylinderGeometry(0.65, 0.65, 0.18, 14, 1, false, 0, Math.PI), tx, 17.85, tz + s * 2.64, Math.PI / 2, 0, 0);
  }
  // Spire
  b.box('roofSlateDark', 5.6, 0.35, 5.6, tx, 19.15, tz);
  b.add('roofSlate', new THREE.ConeGeometry(4.25, 8.6, 4), tx, 19.3 + 4.3, tz, 0, Math.PI / 4, 0);
  b.box('gold', 0.13, 1.9, 0.13, tx, 28.3, tz);
  b.box('gold', 0.8, 0.13, 0.13, tx, 28.55, tz);
  b.sphere('gold', 0.25, 10, 8, tx, 27.5, tz);
  b.pop();
  // colliders
  const c = Math.cos(ry), s = Math.sin(ry);
  const toW = (lx, lz) => ({ x: x + lx * c + lz * s, z: z - lx * s + lz * c });
  const a = toW(0, -1); world.colliders.push({ x: a.x, z: a.z, r: 9.2, kind: 'church' });
  const t = toW(tx, tz); world.colliders.push({ x: t.x, z: t.z, r: 3.8, kind: 'tower' });
}

function buildFountain(world, b, x, z) {
  const y = terrainHeight(x, z);
  b.push(x, y, z, 0);
  b.cyl('stone', 3.15, 3.3, 0.95, 28, 0, 0.45, 0);
  b.cyl('stoneDark', 3.4, 3.4, 0.16, 28, 0, 0.08, 0);
  b.cyl('stone', 2.82, 2.82, 0.2, 28, 0, 0.9, 0);
  b.cyl('stone', 0.55, 0.75, 2.0, 12, 0, 1.65, 0);
  b.cyl('stone', 1.55, 1.15, 0.4, 20, 0, 2.75, 0);
  b.cyl('stone', 0.3, 0.45, 1.4, 10, 0, 3.45, 0);
  b.sphere('gold', 0.28, 12, 10, 0, 4.28, 0);
  b.cyl('gold', 0.06, 0.1, 0.7, 8, 0, 4.75, 0);
  b.pop();
  const waterMat = world.materials.water;
  const basin = new THREE.Mesh(new THREE.CircleGeometry(2.86, 32), waterMat);
  basin.rotation.x = -Math.PI / 2; basin.position.set(x, y + 0.97, z);
  const bowl = new THREE.Mesh(new THREE.CircleGeometry(1.42, 24), waterMat);
  bowl.rotation.x = -Math.PI / 2; bowl.position.set(x, y + 2.98, z);
  world.scene.add(basin, bowl);
  world.colliders.push({ x, z, r: 3.7, kind: 'fountain' });
}

function addLamp(b, x, z, ry = 0, h = 4.6) {
  const y = terrainHeight(x, z);
  b.push(x, y, z, ry);
  b.cyl('iron', 0.07, 0.12, h, 8, 0, h / 2, 0);
  b.cyl('iron', 0.2, 0.28, 0.35, 10, 0, 0.17, 0);
  b.box('iron', 0.9, 0.08, 0.08, 0.4, h - 0.1, 0);
  b.box('iron', 0.3, 0.1, 0.3, 0.82, h - 0.25, 0);
  b.box('lampGlow', 0.26, 0.46, 0.26, 0.82, h - 0.52, 0);
  b.box('iron', 0.38, 0.08, 0.38, 0.82, h - 0.79, 0);
  b.pop();
}

export function buildVillage(world) {
  const b = new Builder();
  const rng = mulberry32(4242);
  const r = world.routes.grand;
  const n = r.count;
  const i0 = world.nearestOnRoute('grand', 556, -155).idx;
  const stepIdx = Math.max(1, Math.round(14.3 / r.step));
  const walls = ['wallCream', 'wallOchre', 'wallRose', 'wallWhite', 'wallBeige', 'wallOchre'];
  const shutters = ['shutterBlue', 'shutterSage', 'shutterBlue', 'shutterRed', 'shutterLav', 'shutterSage'];
  const doors = ['doorGreen', 'doorRed', 'wood', 'doorGreen'];
  const roofKeys = ['roofTerracotta', 'roofTerracottaDark', 'roofTerracotta', 'roofTerracotta'];

  // ---------- Plaza paving ----------
  world.materials.plaza = new THREE.MeshStandardMaterial({ map: makePavingTexture(), roughness: 0.9, metalness: 0.0, envMapIntensity: 0.4 });
  world.materials.plaza.map.repeat.set(9, 4.4);
  const plazaCenter = { x: 481, z: -156.5 };
  const plazaY = terrainHeight(plazaCenter.x, plazaCenter.z);
  const plaza = new THREE.Mesh(new THREE.PlaneGeometry(96, 44, 1, 1), world.materials.plaza);
  plaza.rotation.x = -Math.PI / 2;
  plaza.position.set(plazaCenter.x, plazaY + 0.075, plazaCenter.z);
  plaza.receiveShadow = true;
  world.scene.add(plaza);

  // ---------- Houses lining the main street ----------
  let step = 0;
  let cafeDone = false, bakeryDone = false;
  for (let s = 0; s < 46; s++) {
    const k = i0 + s * stepIdx;
    const idx = ((k % n) + n) % n;
    const p = r.points[idx];
    const px = r.tx[idx], pz = r.tz[idx];
    const lx = r.lx[idx], lz = r.lz[idx];
    const yawBase = Math.atan2(px, pz);
    if (p.x > 562) continue;
    if (p.x < 364) break;

    const inPlaza = p.x > 431 && p.x < 531;
    for (const side of [-1, 1]) {
      // side=+1 => left of travel (south side), side=-1 => right (north/plaza side)
      const isRight = side === -1;
      if (isRight && inPlaza) continue;
      if (s % 7 === 3 && side === 1) continue; // occasional narrow lane
      const w = 10.2 + rng() * 2.3;
      const d = 8.4 + rng() * 1.4;
      const floors = rng() > 0.72 ? 3 : 2;
      const h = floors === 3 ? 8.6 + rng() * 0.5 : 6.2 + rng() * 1.0;
      const clear = 3.9 + rng() * 0.7;
      const off = clear + d / 2;
      const cx = p.x + lx * off * side;
      const cz = p.z + lz * off * side;
      const yaw = yawBase + (side === 1 ? -Math.PI / 2 : Math.PI / 2);
      const wall = walls[Math.floor(rng() * walls.length)];
      const shutter = shutters[Math.floor(rng() * shutters.length)];
      const roof = roofKeys[Math.floor(rng() * roofKeys.length)];
      const door = doors[Math.floor(rng() * doors.length)];
      let shop = null;
      // Put café / boulangerie shopfronts on street houses close to the plaza edges
      if (!cafeDone && p.x < 442 && p.x > 392) {
        shop = { x: -w * 0.12, awningA: 'fabricRed', awningB: 'whiteFabric', w: 3.6 };
        cafeDone = true;
      } else if (!bakeryDone && p.x > 530 && p.x < 560) {
        shop = { x: w * 0.1, awningA: 'fabricBlue', awningB: 'whiteFabric', w: 3.3 };
        bakeryDone = true;
      } else if (rng() < 0.18) {
        shop = { x: (rng() - 0.5) * w * 0.25, awningA: rng() > 0.5 ? 'fabricYellow' : 'shutterSage', awningB: 'whiteFabric', w: 2.8 };
      }
      addHouse(b, {
        x: cx, z: cz, ry: yaw, w, d, h, floors, baseY: terrainHeight(cx, cz),
        wall, roof, shutter, door, rng, litProb: 0.42, shop,
      });
      world.colliders.push({ x: cx, z: cz, r: Math.max(w, d) * 0.47, kind: 'house' });
      step++;
    }
  }

  // ---------- Church & fountain ----------
  buildChurch(world, b, 510.5, -148.5, 0.10);
  buildFountain(world, b, 479, -157.5);

  // ---------- Street lamps ----------
  const lampSpots = [
    [442, -176, 0], [466, -168, 0], [494, -169, 0], [520, -176, 0],
    [447, -142, Math.PI], [469, -137, Math.PI], [514, -133, Math.PI],
    [538, -181, Math.PI / 2], [414, -186, -Math.PI / 2], [567, -166, 0.4],
    [386, -196, 0.2], [491, -186, Math.PI],
  ];
  for (const [x, z, ry] of lampSpots) addLamp(b, x, z, ry);

  // ---------- Bollards around plaza ----------
  for (let i = 0; i < 9; i++) {
    const x = 438 + i * 10.2;
    for (const z of [-177.5, -135.2]) {
      if (z < -170 && x > 452 && x < 470) continue;
      const y = terrainHeight(x, z);
      b.cyl('stoneDark', 0.2, 0.25, 0.85, 8, x, y + 0.42, z);
      b.sphere('stoneDark', 0.24, 8, 6, x, y + 0.9, z);
    }
  }

  b.build(world.scene, world.materials, { cast: true, receive: true });

  // ---------- Hanging signs ----------
  addSignPost(world, 439.5, -175.5, 0.06, ['BOULANGERIE', 'ARTISAN · DEPUIS 1926'], { bg: '#173a6b', accent: '#ffd24a', postH: 3.6 });
  addSignPost(world, 523.5, -175.0, -0.06, ['CAFÉ DE LA PLACE', 'CAFÉ · GLACES · APÉRO'], { bg: '#6a1c24', accent: '#ffe2a8', postH: 3.6 });
  addSignPost(world, 577, -142, -0.5, ['LUMIÈRE-SUR-VALLÉE', 'Village fleuri · 1 240 hab.'], { bg: '#f3efe2', fg: '#1b2a46', accent: '#1f4fd8', postH: 2.9, width: 3.0, height: 1.3 });

  // ---------- Flower planters around fountain ----------
  const fb = new Builder();
  for (const [dx, dz] of [[-10, -7], [10, -7], [-10, 9], [10, 9]]) {
    const x = 479 + dx, z = -157.5 + dz, y = terrainHeight(x, z);
    fb.box('stone', 2.4, 0.7, 0.9, x, y + 0.38, z);
    fb.box('soil', 2.15, 0.12, 0.68, x, y + 0.76, z);
    for (let i = 0; i < 7; i++) {
      fb.sphere(i % 2 ? 'flowerPurple' : 'flowerPink', 0.24, 7, 6, x - 0.85 + i * 0.28, y + 0.95 + (i % 3) * 0.06, z + Math.sin(i * 3) * 0.16);
    }
  }
  fb.build(world.scene, world.materials, { cast: true, receive: false });

  world.villageInfo = { plazaCenter, plazaY };
}
