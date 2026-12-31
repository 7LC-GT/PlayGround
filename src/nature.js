import * as THREE from 'three';
import {
  heightAt, fbm, regionAt, REGIONS, mulberry32, smoothstep, clamp,
  FESTIVAL_CENTER, HALF_WORLD, sampleRoad, nearestU,
} from './terrain.js';
import { canvasTexture } from './environment.js';

// ---------------------------------------------------------------------------
// Painted crop fields
// ---------------------------------------------------------------------------
export const FIELDS = [
  // Provence — lavender country around the Horizon Festival
  { type: 'lavender', cx: 95, cz: 455, w: 185, d: 105, rot: 0.18, clumps: true },
  { type: 'lavender', cx: 310, cz: 530, w: 150, d: 110, rot: -0.22, clumps: true },
  { type: 'lavender', cx: -265, cz: 735, w: 190, d: 100, rot: 0.32 },
  { type: 'lavender', cx: 35, cz: 880, w: 170, d: 100, rot: 0.06 },
  { type: 'lavender', cx: 590, cz: 700, w: 155, d: 105, rot: 0.2 },
  { type: 'lavender', cx: 430, cz: 215, w: 140, d: 90, rot: -0.3 },
  { type: 'sunflower', cx: -570, cz: 810, w: 200, d: 120, rot: -0.16 },
  { type: 'sunflower', cx: 750, cz: 390, w: 170, d: 110, rot: 0.12 },
  { type: 'wheat', cx: -710, cz: 555, w: 190, d: 130, rot: 0.36 },
  { type: 'wheat', cx: -250, cz: 1000, w: 200, d: 100, rot: 0.05 },
  { type: 'vineyard', cx: -610, cz: 250, w: 130, d: 90, rot: -0.2 },
  // Val de Loire
  { type: 'vineyard', cx: -1010, cz: 300, w: 170, d: 120, rot: 0.15 },
  { type: 'vineyard', cx: -1330, cz: -90, w: 160, d: 120, rot: 0.3 },
  { type: 'wheat', cx: -1180, cz: -520, w: 190, d: 140, rot: -0.35 },
  { type: 'sunflower', cx: -1000, cz: -500, w: 140, d: 100, rot: 0.1 },
  { type: 'wheat', cx: -520, cz: 80, w: 150, d: 100, rot: 0.2 },
];

const FIELD_TILE = 12;

function makeFieldTexture(type) {
  return canvasTexture(256, 256, (ctx, w, h) => {
    const rand = mulberry32(type.length * 977 + 13);
    const rows = 8, cw = w / rows;
    if (type === 'lavender') {
      ctx.fillStyle = '#5f7040'; ctx.fillRect(0, 0, w, h);
      const pal = ['#684dbb', '#8065d4', '#59409b', '#947ce2', '#725bc4', '#4f3b8e'];
      for (let r = 0; r < rows; r++) {
        const c = (r + 0.5) * cw;
        for (let y = -10; y < h + 10; y += 7) {
          for (const dy of [0, -h, h]) {
            const col = pal[Math.floor(rand() * pal.length)];
            ctx.fillStyle = col;
            ctx.beginPath();
            ctx.ellipse(c + (rand() - 0.5) * cw * 0.26, y + dy + (rand() - 0.5) * 5, cw * (0.20 + rand() * 0.09), 4.6 + rand() * 2.5, 0, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        // a few silvery-green leaf gaps
        for (let k = 0; k < 12; k++) {
          ctx.fillStyle = 'rgba(150,170,115,0.30)';
          ctx.fillRect(c - cw * 0.26 + rand() * cw * 0.5, rand() * h, 2, 3);
        }
      }
    } else if (type === 'sunflower') {
      ctx.fillStyle = '#53642c'; ctx.fillRect(0, 0, w, h);
      const pal = ['#e2aa1c', '#f4c22c', '#cc9115', '#ffd447', '#e8b522'];
      for (let r = 0; r < rows; r++) {
        const c = (r + 0.5) * cw;
        for (let y = 3; y < h; y += 12) {
          for (const dy of [0, -h, h]) {
            const px = c + (rand() - 0.5) * cw * 0.42, py = y + dy + (rand() - 0.5) * 7;
            ctx.fillStyle = pal[Math.floor(rand() * pal.length)];
            ctx.beginPath(); ctx.arc(px, py, 6.5 + rand() * 2.4, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#4a2f16';
            ctx.beginPath(); ctx.arc(px, py, 2.4, 0, Math.PI * 2); ctx.fill();
          }
        }
      }
    } else if (type === 'wheat') {
      ctx.fillStyle = '#b08c4c'; ctx.fillRect(0, 0, w, h);
      const g = ctx.createLinearGradient(0, 0, w, 0);
      for (let i = 0; i <= 16; i++) {
        g.addColorStop(i / 16, i % 2 ? 'rgba(225,186,105,0.34)' : 'rgba(126,95,47,0.30)');
      }
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 950; i++) {
        const light = rand() > 0.5;
        ctx.fillStyle = light ? `rgba(245,213,140,${0.2 + rand() * 0.35})` : `rgba(105,78,38,${0.18 + rand() * 0.3})`;
        ctx.fillRect(rand() * w, rand() * h, 1.5, 4 + rand() * 8);
      }
      // harvester tramlines
      ctx.fillStyle = 'rgba(100,76,40,0.28)';
      ctx.fillRect(w * 0.185, 0, 6, h); ctx.fillRect(w * 0.815, 0, 6, h);
    } else {
      // vineyard
      ctx.fillStyle = '#7a684b'; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 500; i++) {
        ctx.fillStyle = `rgba(${rand() > 0.5 ? '160,138,105' : '88,72,52'},${0.15 + rand() * 0.2})`;
        ctx.fillRect(rand() * w, rand() * h, 2, 2);
      }
      const pal = ['#3d6330', '#4a7438', '#335628', '#568040'];
      for (let r = 0; r < rows; r++) {
        const c = (r + 0.5) * cw;
        for (let y = -8; y < h + 8; y += 8) {
          for (const dy of [0, -h, h]) {
            ctx.fillStyle = pal[Math.floor(rand() * pal.length)];
            ctx.beginPath();
            ctx.ellipse(c + (rand() - 0.5) * cw * 0.2, y + dy + (rand() - 0.5) * 4, cw * 0.26, 6 + rand() * 2, 0, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        // vine posts
        for (let y = 16; y < h; y += 64) {
          ctx.fillStyle = 'rgba(70,55,40,0.7)'; ctx.fillRect(c - 1.5, y, 3, 9);
        }
      }
    }
  }, { anisotropy: 8 });
}

function fieldToWorld(f, lx, lz) {
  const c = Math.cos(f.rot), s = Math.sin(f.rot);
  return { x: f.cx + lx * c + lz * s, z: f.cz - lx * s + lz * c };
}
export function pointInField(x, z, margin = 0) {
  for (const f of FIELDS) {
    const dx = x - f.cx, dz = z - f.cz;
    const c = Math.cos(f.rot), s = Math.sin(f.rot);
    const lx = dx * c - dz * s, lz = dx * s + dz * c;
    if (Math.abs(lx) < f.w / 2 + margin && Math.abs(lz) < f.d / 2 + margin) return true;
  }
  return false;
}

export function createFields(scene, roads) {
  const textures = {
    lavender: makeFieldTexture('lavender'),
    sunflower: makeFieldTexture('sunflower'),
    wheat: makeFieldTexture('wheat'),
    vineyard: makeFieldTexture('vineyard'),
  };
  const mats = {};
  for (const k of Object.keys(textures)) {
    mats[k] = new THREE.MeshStandardMaterial({ map: textures[k], roughness: 1.0, metalness: 0.0, envMapIntensity: 0.22, side: THREE.DoubleSide });
  }
  for (const f of FIELDS) {
    if (heightAt(f.cx, f.cz) < 0.4) continue;
    const sx = Math.max(2, Math.ceil(f.w / 16));
    const sz = Math.max(2, Math.ceil(f.d / 16));
    const positions = [], uvs = [], indices = [];
    for (let j = 0; j <= sz; j++) {
      for (let i = 0; i <= sx; i++) {
        const lx = -f.w / 2 + (i / sx) * f.w;
        const lz = -f.d / 2 + (j / sz) * f.d;
        const p = fieldToWorld(f, lx, lz);
        positions.push(p.x, heightAt(p.x, p.z) + 0.055, p.z);
        uvs.push((lx + f.w / 2) / FIELD_TILE, (lz + f.d / 2) / FIELD_TILE);
      }
    }
    for (let j = 0; j < sz; j++) {
      for (let i = 0; i < sx; i++) {
        const a = i + j * (sx + 1), b = a + 1, c = a + sx + 1, d = c + 1;
        indices.push(a, c, b, b, c, d);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, mats[f.type]);
    mesh.receiveShadow = true;
    mesh.matrixAutoUpdate = false;
    scene.add(mesh);
  }

  // Close-up 3D lavender rows for the fields next to the festival
  const clumpGeo = new THREE.IcosahedronGeometry(1, 0);
  const clumpMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92, metalness: 0.0, envMapIntensity: 0.3 });
  const xforms = [];
  const rand = mulberry32(99);
  const pal = ['#6c50c2', '#8165d6', '#5a419c', '#947de0', '#725bc8'];
  for (const f of FIELDS) {
    if (!f.clumps) continue;
    const rows = Math.floor(f.w / 1.55);
    for (let r = 0; r < rows; r++) {
      const lx = -f.w / 2 + (r + 0.5) * 1.55;
      for (let lz = -f.d / 2 + 0.6; lz < f.d / 2 - 0.6; lz += 0.72) {
        const jx = lx + (rand() - 0.5) * 0.4, jz = lz + (rand() - 0.5) * 0.35;
        const p = fieldToWorld(f, jx, jz);
        if (roads.roadDistance(p.x, p.z) < 7.0) continue;
        const distF = Math.hypot(p.x - FESTIVAL_CENTER.x, p.z - FESTIVAL_CENTER.z);
        if (distF < 44) continue;
        if (rand() < 0.08) continue;
        xforms.push({ x: p.x, y: heightAt(p.x, p.z) + 0.42, z: p.z, sx: 0.48 + rand() * 0.2, sy: 0.42 + rand() * 0.16, sz: 0.48 + rand() * 0.2, rot: rand() * 6.28, color: pal[Math.floor(rand() * pal.length)] });
      }
    }
  }
  const clumps = new THREE.InstancedMesh(clumpGeo, clumpMat, xforms.length);
  const dummy = new THREE.Object3D();
  const col = new THREE.Color();
  xforms.forEach((t, i) => {
    dummy.position.set(t.x, t.y, t.z);
    dummy.rotation.set(0, t.rot, 0);
    dummy.scale.set(t.sx, t.sy, t.sz);
    dummy.updateMatrix();
    clumps.setMatrixAt(i, dummy.matrix);
    clumps.setColorAt(i, col.set(t.color).offsetHSL(0, 0, (rand() - 0.5) * 0.08));
  });
  clumps.instanceMatrix.needsUpdate = true;
  if (clumps.instanceColor) clumps.instanceColor.needsUpdate = true;
  clumps.computeBoundingSphere?.();
  scene.add(clumps);
  return { mats, clumps };
}

// ---------------------------------------------------------------------------
// Trees (instanced forests, cypresses, poplars, pines, palms)
// ---------------------------------------------------------------------------
function instanced(scene, geo, mat, list, colorFn) {
  if (!list.length) return null;
  const mesh = new THREE.InstancedMesh(geo, mat, list.length);
  const dummy = new THREE.Object3D();
  const c = new THREE.Color();
  list.forEach((t, i) => {
    dummy.position.set(t.x, t.y, t.z);
    dummy.rotation.set(0, t.rot || 0, 0);
    dummy.scale.set(t.sx ?? t.s ?? 1, t.sy ?? t.s ?? 1, t.sz ?? t.s ?? 1);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
    if (colorFn) mesh.setColorAt(i, colorFn(t, c, i));
  });
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.computeBoundingSphere?.();
  scene.add(mesh);
  return mesh;
}

export function createVegetation(scene, roads) {
  const rand = mulberry32(2026);
  const planeTrunk = [], planeCanopy = [];
  const poplarTrunk = [], poplarCanopy = [];
  const cypress = [];
  const pineTrunk = [], pine1 = [], pine2 = [], pine3 = [];
  const palmTrunk = [], palmCrown = [];

  const canopyColors = ['#4f6e32', '#5d7d38', '#6c8640', '#48652d', '#7a8a3c', '#8d8a3f'];
  const cypressColors = ['#22422c', '#2a4d33', '#1d3a28', '#31563a'];
  const palmColors = ['#3d6a35', '#4a7a3c', '#35602f'];

  function addPlane(x, z, s, rot) {
    const y = heightAt(x, z);
    planeTrunk.push({ x, y, z, s, rot });
    planeCanopy.push({ x, y: y + 5.4 * s, z, s, rot, c: canopyColors[Math.floor(rand() * canopyColors.length)] });
  }
  function addPoplar(x, z, s, rot) {
    const y = heightAt(x, z);
    poplarTrunk.push({ x, y, z, s, rot });
    poplarCanopy.push({ x, y: y + 6.1 * s, z, s, rot, c: canopyColors[Math.floor(rand() * 4)] });
  }
  function addCypress(x, z, s, rot) {
    const y = heightAt(x, z);
    cypress.push({ x, y, z, s, rot, c: cypressColors[Math.floor(rand() * cypressColors.length)] });
  }
  function addPine(x, z, s, rot) {
    const y = heightAt(x, z);
    pineTrunk.push({ x, y, z, s, rot });
    pine1.push({ x, y, z, s, rot, c: canopyColors[Math.floor(rand() * 3)] });
    pine2.push({ x, y, z, s, rot, c: canopyColors[Math.floor(rand() * 3)] });
    pine3.push({ x, y, z, s, rot, c: canopyColors[Math.floor(rand() * 3)] });
  }
  function addPalm(x, z, s, rot) {
    const y = heightAt(x, z);
    palmTrunk.push({ x, y, z, s, rot });
    palmCrown.push({ x, y: y + 5.6 * s, z, s, rot, c: palmColors[Math.floor(rand() * palmColors.length)] });
  }

  // Tree-lined routes de France along the main loop
  const main = roads.main;
  const startU = nearestU(main, 120, 560);
  const treeEvery = Math.max(8, Math.round(52 / 3.2));
  let count = 0;
  for (let off = 26; off < main.n - 14; off += treeEvery) {
    const s = main.samples[off % main.n];
    const r = regionAt(s.x, s.z);
    if (r.id === 'alpes') continue;
    // Keep the festival clearing open
    if (Math.hypot(s.x - FESTIVAL_CENTER.x, s.z - FESTIVAL_CENTER.z) < 115) continue;
    for (const side of [-1, 1]) {
      if ((count + (side > 0 ? 1 : 0)) % 2 === 0 && r.id !== 'paris') continue;
      const lat = side * (11.8 + rand() * 2.2);
      const x = s.x + s.lx * lat + (rand() - 0.5) * 2, z = s.z + s.lz * lat + (rand() - 0.5) * 2;
      if (roads.roadDistance(x, z) < 9.5) continue;
      if (heightAt(x, z) < 0.8) continue;
      if (pointInField(x, z, 2)) continue;
      const rot = rand() * 6.28;
      if (r.id === 'cote') addPalm(x, z, 0.85 + rand() * 0.35, rot);
      else if (rand() < 0.22) addPoplar(x, z, 0.9 + rand() * 0.25, rot);
      else addPlane(x, z, 0.9 + rand() * 0.4, rot);
    }
    count++;
  }
  // Palms lining the Riviera coast road
  const coast = roads.coast;
  for (let i = 6; i < coast.n - 6; i += 10) {
    const s = coast.samples[i];
    for (const side of [-1, 1]) {
      if (rand() < 0.35) continue;
      const lat = side * (11 + rand() * 2.5);
      const x = s.x + s.lx * lat, z = s.z + s.lz * lat;
      if (roads.roadDistance(x, z) < 9) continue;
      if (heightAt(x, z) < 0.45) continue;
      addPalm(x, z, 0.95 + rand() * 0.45, rand() * 6.28);
    }
  }

  // Broad woodland scatter
  let attempts = 0;
  const forestTarget = { plane: 250, poplar: 130, cypress: 230, pine: 330, palm: 40 };
  const forestCount = { plane: 0, poplar: 0, cypress: 0, pine: 0, palm: 0 };
  while (attempts++ < 9000) {
    const x = (rand() * 2 - 1) * 1860, z = (rand() * 2 - 1) * 1860;
    const h = heightAt(x, z);
    if (h < 0.9) continue;
    if (roads.roadDistance(x, z) < 13) continue;
    if (pointInField(x, z, 5)) continue;
    if (Math.hypot(x - FESTIVAL_CENTER.x, z - FESTIVAL_CENTER.z) < 150) continue;
    // Clumpy distribution
    const density = fbm(x * 0.004 + 31, z * 0.004 + 57, 3);
    if (density < 0.47 && rand() < 0.72) continue;
    const r = regionAt(x, z);
    const rot = rand() * 6.28;
    const roll = rand();
    if (r.id === 'alpes' || h > 30) {
      if (h > 150) continue;
      if (forestCount.pine >= forestTarget.pine) continue;
      addPine(x, z, 0.9 + rand() * 0.65, rot); forestCount.pine++;
    } else if (r.id === 'cote') {
      if (forestCount.palm >= forestTarget.palm) continue;
      if (h < 1.3 || rand() < 0.5) continue;
      addPalm(x, z, 0.85 + rand() * 0.45, rot); forestCount.palm++;
    } else if (r.id === 'provence') {
      if (roll < 0.46) {
        if (forestCount.cypress >= forestTarget.cypress) continue;
        addCypress(x, z, 0.85 + rand() * 0.5, rot); forestCount.cypress++;
      } else if (roll < 0.72) {
        if (forestCount.pine >= forestTarget.pine) continue;
        addPine(x, z, 0.8 + rand() * 0.45, rot); forestCount.pine++;
      } else if (roll < 0.9) {
        if (forestCount.plane >= forestTarget.plane) continue;
        addPlane(x, z, 0.85 + rand() * 0.45, rot); forestCount.plane++;
      } else {
        if (forestCount.poplar >= forestTarget.poplar) continue;
        addPoplar(x, z, 0.9 + rand() * 0.35, rot); forestCount.poplar++;
      }
    } else if (r.id === 'paris' || r.id === 'loire') {
      if (forestCount.plane >= forestTarget.plane) continue;
      if (roll < 0.72) { addPlane(x, z, 0.95 + rand() * 0.5, rot); forestCount.plane++; }
      else if (forestCount.poplar < forestTarget.poplar) { addPoplar(x, z, 0.95 + rand() * 0.4, rot); forestCount.poplar++; }
    }
  }

  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6a4b32, roughness: 0.95 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, envMapIntensity: 0.28 });
  const cypMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92, envMapIntensity: 0.25 });
  const col = (t, c) => c.set(t.c || '#557338');

  const trunkGeo = new THREE.CylinderGeometry(0.22, 0.36, 4.9, 6);
  const canopyGeo = new THREE.IcosahedronGeometry(1, 1);
  const cypGeo = new THREE.ConeGeometry(0.92, 6.9, 7);
  const pineTrunkGeo = new THREE.CylinderGeometry(0.2, 0.34, 5.2, 6);
  const pineGeo = new THREE.ConeGeometry(2.5, 4.2, 8);
  const popTrunkGeo = new THREE.CylinderGeometry(0.16, 0.28, 5.4, 6);
  const palmTrunkGeo = new THREE.CylinderGeometry(0.15, 0.28, 5.7, 6);
  const palmCrownGeo = new THREE.ConeGeometry(3.1, 1.7, 8, 1, true);

  // plane trees
  instanced(scene, trunkGeo, trunkMat, planeTrunk.map(t => ({ ...t, y: t.y + 2.45 * t.s, sy: t.s, sx: t.s, sz: t.s })));
  instanced(scene, canopyGeo, leafMat, planeCanopy.map(t => ({ ...t, sx: 2.55 * t.s, sy: 2.65 * t.s, sz: 2.55 * t.s })), col);
  // poplars
  instanced(scene, popTrunkGeo, trunkMat, poplarTrunk.map(t => ({ ...t, y: t.y + 2.7 * t.s, sx: t.s, sy: t.s, sz: t.s })));
  instanced(scene, canopyGeo, leafMat, poplarCanopy.map(t => ({ ...t, sx: 1.35 * t.s, sy: 5.3 * t.s, sz: 1.35 * t.s })), col);
  // cypresses
  instanced(scene, cypGeo, cypMat, cypress.map(t => ({ ...t, y: t.y + 3.45 * t.s, sx: t.s, sy: t.s, sz: t.s })), col);
  // pines
  instanced(scene, pineTrunkGeo, trunkMat, pineTrunk.map(t => ({ ...t, y: t.y + 2.6 * t.s, sx: t.s, sy: t.s, sz: t.s })));
  instanced(scene, pineGeo, cypMat, pine1.map(t => ({ ...t, y: t.y + 4.1 * t.s, sx: t.s, sy: t.s, sz: t.s })), col);
  instanced(scene, pineGeo, cypMat, pine2.map(t => ({ ...t, y: t.y + 6.3 * t.s, sx: t.s * 0.76, sy: t.s * 0.85, sz: t.s * 0.76 })), col);
  instanced(scene, pineGeo, cypMat, pine3.map(t => ({ ...t, y: t.y + 8.3 * t.s, sx: t.s * 0.5, sy: t.s * 0.7, sz: t.s * 0.5 })), col);
  // palms
  instanced(scene, palmTrunkGeo, trunkMat, palmTrunk.map(t => ({ ...t, y: t.y + 2.85 * t.s, sx: t.s, sy: t.s, sz: t.s })));
  instanced(scene, palmCrownGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, side: THREE.DoubleSide, envMapIntensity: 0.25 }),
    palmCrown.map(t => ({ ...t, y: t.y + 5.7 * t.s, sx: t.s, sy: t.s, sz: t.s })), col);

  return { counts: { plane: planeTrunk.length, poplar: poplarTrunk.length, cypress: cypress.length, pine: pineTrunk.length, palm: palmTrunk.length } };
}
