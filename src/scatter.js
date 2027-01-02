import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { WORLD, FIELDS } from './config.js';
import { terrainHeight, fieldLocal } from './terrain.js';
import { mulberry32, clamp } from './utils.js';

const ni = (g) => (g.index ? g.toNonIndexed() : g);

function normalizeGeo(g) {
  let out = ni(g);
  for (const k of Object.keys(out.attributes)) if (!['position', 'normal', 'uv'].includes(k)) out.deleteAttribute(k);
  if (!out.attributes.uv) out.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(out.attributes.position.count * 2), 2));
  return out;
}

function instanced(geo, mat, items, buildMatrix, colors = null) {
  const mesh = new THREE.InstancedMesh(geo, mat, items.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), s = new THREE.Vector3();
  items.forEach((it, i) => {
    buildMatrix(it, v, s, e, m, q);
    mesh.setMatrixAt(i, m);
    if (colors) mesh.setColorAt(i, colors(it, i));
  });
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

export function buildScatter(world) {
  const rng = mulberry32(987654);
  const routes = Object.values(world.routes);
  const fixedExclusions = [
    [426, 24, 26], [440, 44, 20], [44, 238, 24], [61, 228, 16], [-248, 146, 13], [-396, 66, 11],
    [-312, -352, 72], [481, -156, 0], // village handled separately
  ];
  const allowed = (x, z, margin, opts = {}) => {
    if (Math.hypot(x, z) > 1120) return false;
    const ri = world.roadInfo(x, z);
    if (ri.dist < 5.75 + margin) return false;
    for (const f of FIELDS) {
      const { u, v } = fieldLocal(f, x, z);
      if (Math.abs(u) < f.w / 2 + 4 && Math.abs(v) < f.d / 2 + 4) return false;
    }
    if (Math.hypot(x - WORLD.lake.x, z - WORLD.lake.z) < WORLD.lake.radius + 6) return false;
    if (Math.hypot(x - WORLD.village.x, z - WORLD.village.z) < 118) return false;
    if (Math.hypot(x - (-15), z - 28) < 168) return false;
    for (const [fx, fz, fr] of fixedExclusions) {
      if (fr > 0 && Math.hypot(x - fx, z - fz) < fr) return false;
    }
    return true;
  };
  const nearRoute = (marginMin, marginMax) => {
    const r = routes[Math.floor(rng() * routes.length)];
    const i = Math.floor(rng() * r.count);
    const side = rng() > 0.5 ? 1 : -1;
    const off = r.width / 2 + marginMin + rng() * (marginMax - marginMin);
    return { x: r.points[i].x + r.lx[i] * off * side, z: r.points[i].z + r.lz[i] * off * side };
  };

  const cypress = [], broad = [], shrubs = [];
  const cypColors = ['#2f4a2a', '#37552f', '#2a4230', '#3f5c33', '#314d2c', '#44603a'];
  const broadColors = ['#4d6b35', '#5b7a3b', '#6b8742', '#496334', '#7a8c45', '#58723a', '#91933f'];
  const goldColors = ['#b8862e', '#c99536', '#d1a03e', '#a87a2b'];
  const shrubColors = ['#566b39', '#6d7c43', '#7f8548', '#4a5e34', '#9a8f50', '#6f7f52'];

  // Broadleaf trees — mix of roadside allées and valley woodland
  let guard = 0;
  while (broad.length < 235 && guard++ < 12000) {
    const p = rng() < 0.48 ? nearRoute(5.5, 24) : { x: (rng() * 2 - 1) * 1040, z: (rng() * 2 - 1) * 1040 };
    if (!allowed(p.x, p.z, 4.2)) continue;
    // avoid dense overlaps
    if (broad.some((t) => Math.hypot(t.x - p.x, t.z - p.z) < 5.5)) continue;
    const golden = rng() < 0.14;
    broad.push({ x: p.x, z: p.z, s: 0.82 + rng() * 0.62, yScale: 0.86 + rng() * 0.38, rot: rng() * 6.28, palette: golden ? goldColors : broadColors });
  }
  // Village plaza trees
  for (const [tx, tz] of [[441, -150], [518, -169], [498, -136], [459, -135], [568, -150], [391, -181]]) {
    broad.push({ x: tx, z: tz, s: 0.95 + rng() * 0.18, yScale: 0.95, rot: rng() * 6.28, palette: broadColors });
  }
  // Poplars around Lac des Reflets
  for (let i = 0; i < 12; i++) {
    const a = 2.1 + i * 0.37;
    const rr = WORLD.lake.radius + 11 + rng() * 9;
    const x = WORLD.lake.x + Math.cos(a) * rr, z = WORLD.lake.z + Math.sin(a) * rr;
    if (!allowed(x, z, 3.5)) continue;
    broad.push({ x, z, s: 0.9 + rng() * 0.25, yScale: 1.25 + rng() * 0.25, rot: rng() * 6.28, palette: rng() > 0.5 ? goldColors : broadColors });
  }

  // Cypress — Provence signature. Clusters around fields, lanes, château
  guard = 0;
  while (cypress.length < 180 && guard++ < 12000) {
    let p;
    const mode = rng();
    if (mode < 0.3) p = nearRoute(4.5, 11);
    else if (mode < 0.52) {
      const f = FIELDS[0];
      const side = rng() > 0.5 ? 1 : -1;
      const u = (rng() * 2 - 1) * (f.w / 2 + 14);
      const v = side * (f.d / 2 + 5 + rng() * 16);
      const c = Math.cos(f.rot), s = Math.sin(f.rot);
      p = { x: f.x + u * c - v * s, z: f.z + u * s + v * c };
    } else p = { x: (rng() * 2 - 1) * 1040, z: (rng() * 2 - 1) * 1040 };
    if (!allowed(p.x, p.z, 3.2)) continue;
    if (cypress.some((t) => Math.hypot(t.x - p.x, t.z - p.z) < 3.2)) continue;
    cypress.push({ x: p.x, z: p.z, s: 0.72 + rng() * 0.55, yScale: 0.9 + rng() * 0.45, rot: rng() * 6.28 });
  }
  // Cypress row along the north edge of Plateau de Lavande
  {
    const f = FIELDS[0];
    const c = Math.cos(f.rot), s = Math.sin(f.rot);
    for (let k = 0; k < 13; k++) {
      const u = -f.w / 2 - 4 + k * (f.w + 8) / 12;
      const v = -f.d / 2 - 5.5 + (rng() - 0.5) * 2.2;
      cypress.push({ x: f.x + u * c - v * s, z: f.z + u * s + v * c, s: 0.82 + rng() * 0.3, yScale: 1.0 + rng() * 0.3, rot: rng() * 6.28 });
    }
    // south-east corner accents
    for (const [u, v] of [[f.w / 2 + 5, f.d / 2 + 4], [f.w / 2 + 5, f.d / 2 + 12], [-f.w / 2 - 5, -f.d / 2 - 5]]) {
      cypress.push({ x: f.x + u * c - v * s, z: f.z + u * s + v * c, s: 0.86, yScale: 1.1, rot: 1 });
    }
  }
  // Cypress allée along the château drive
  {
    const r = world.routes.drive;
    for (let i = 2; i < r.count - 1; i += 3) {
      const p = r.points[i];
      for (const side of [-1, 1]) {
        const off = 7.0 + (i % 2) * 0.5;
        const x = p.x + r.lx[i] * off * side, z = p.z + r.lz[i] * off * side;
        cypress.push({ x, z, s: 0.62 + rng() * 0.12, yScale: 0.8 + rng() * 0.12, rot: rng() * 6.28 });
      }
    }
  }
  // Cypresses framing the château courtyard
  {
    const { x, z, ry } = world.chateauInfo || { x: -312, z: -352, ry: -0.12 };
    const c = Math.cos(ry), s = Math.sin(ry);
    for (const lx of [-19.6, 19.6]) for (const lz of [13, 21.5, 30, 38]) {
      cypress.push({ x: x + lx * c + lz * s, z: z - lx * s + lz * c, s: 0.66 + rng() * 0.1, yScale: 0.95 + rng() * 0.15, rot: rng() * 6.28 });
    }
  }

  // Scrub & olive shrubs
  guard = 0;
  while (shrubs.length < 420 && guard++ < 9000) {
    const p = rng() < 0.45 ? nearRoute(3.0, 18) : { x: (rng() * 2 - 1) * 1120, z: (rng() * 2 - 1) * 1120 };
    if (!allowed(p.x, p.z, 1.5)) continue;
    shrubs.push({ x: p.x, z: p.z, s: 0.6 + rng() * 1.25, rot: rng() * 6.28 });
  }

  // ---------- Geometries ----------
  const cypFoliage = mergeGeometries([
    normalizeGeo(new THREE.ConeGeometry(1.0, 4.6, 6).translate(0, 3.5, 0)),
    normalizeGeo(new THREE.ConeGeometry(0.78, 3.4, 6).translate(0, 5.8, 0)),
    normalizeGeo(new THREE.ConeGeometry(0.5, 2.5, 6).translate(0, 7.6, 0)),
    normalizeGeo(new THREE.CylinderGeometry(0.55, 0.95, 1.2, 6).translate(0, 1.4, 0)),
  ]);
  const cypTrunk = normalizeGeo(new THREE.CylinderGeometry(0.16, 0.24, 1.8, 6).translate(0, 0.9, 0));
  // Low-detail icosahedra keep the stylised canopy silhouette but cut the
  // 250-tree crown from 80k triangles to 20k (and its shadow pass likewise).
  const broadCrown = mergeGeometries([
    normalizeGeo(new THREE.IcosahedronGeometry(2.35, 0).scale(1.15, 0.9, 1.15).translate(0, 5.25, 0)),
    normalizeGeo(new THREE.IcosahedronGeometry(1.75, 0).scale(1.05, 0.92, 1.0).translate(1.55, 4.55, 0.45)),
    normalizeGeo(new THREE.IcosahedronGeometry(1.65, 0).scale(1.05, 0.88, 1.1).translate(-1.45, 4.65, -0.55)),
    normalizeGeo(new THREE.IcosahedronGeometry(1.5, 0).translate(0.15, 6.65, -0.3)),
  ]);
  const broadTrunk = normalizeGeo(new THREE.CylinderGeometry(0.25, 0.42, 3.6, 6).translate(0, 1.8, 0));
  const shrubGeo = normalizeGeo(new THREE.IcosahedronGeometry(0.95, 0).scale(1.15, 0.72, 1.1).translate(0, 0.55, 0));

  const foliageMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
  const trunkMat = new THREE.MeshLambertMaterial({ color: 0x4f3b29 });
  const shrubMat = new THREE.MeshLambertMaterial({ color: 0xffffff });

  const posY = (it) => terrainHeight(it.x, it.z);
  const treeMatrix = (it, v, s, e, m, q, yOff = 0) => {
    e.set(0, it.rot, 0); q.setFromEuler(e);
    v.set(it.x, posY(it) + yOff, it.z);
    s.set(it.s, it.s * (it.yScale || 1), it.s);
    m.compose(v, q, s);
  };
  const lowTier = world.isSoftware || world.quality === 'low';
  const treeRadius = world.isSoftware ? 145 : lowTier ? 185 : world.quality === 'ultra' ? 300 : world.quality === 'high' ? 265 : 235;
  const shrubRadius = world.isSoftware ? 78 : lowTier ? 105 : world.quality === 'ultra' ? 185 : 150;

  const makeScatterMesh = (geo, mat, items, matrix, colors) => {
    const mesh = instanced(geo, mat, items, matrix, colors);
    // Instances are packed into the front of the instance buffers every
    // update. Only items inside the camera radius / view cone stay in the
    // prefix, so draw calls, vertex work and shadow-map work all shrink while
    // every original instance remains in the world (no content is deleted).
    mesh.frustumCulled = false;
    mesh.visibleRadius = treeRadius;
    mesh.userData.scatterItems = items;
    mesh.userData.scatterMatrix = matrix;
    mesh.userData.scatterColors = colors;
    mesh.userData.allCount = items.length;
    const baseMatrices = new Float32Array(mesh.instanceMatrix.array);
    const baseColors = mesh.instanceColor ? new Float32Array(mesh.instanceColor.array) : null;
    mesh.userData.scatterCull = {
      n: items.length,
      baseMatrices,
      baseColors,
      order: [],
      d2: new Float32Array(items.length),
      shadowCount: items.length,
      savedCount: items.length,
      lastX: Infinity, lastY: Infinity, lastZ: Infinity,
      lastFx: NaN, lastFz: NaN, lastRx: NaN, lastRz: NaN,
    };
    // Shadow pass uses the same distance-sorted prefix: only instances close
    // enough to touch the player-following shadow map are submitted.
    mesh.onBeforeShadow = function () {
      this.userData.scatterCull.savedCount = this.count;
      this.count = this.userData.scatterCull.shadowCount;
    };
    mesh.onAfterShadow = function () {
      this.count = this.userData.scatterCull.savedCount;
    };
    world.scatterMeshes.push(mesh);
    return mesh;
  };

  world.scatterMeshes = [];

  // Cypress
  world.scene.add(makeScatterMesh(cypFoliage, foliageMat, cypress, treeMatrix, (it) => new THREE.Color(cypColors[Math.floor(rng() * cypColors.length)])));
  world.scene.add(makeScatterMesh(cypTrunk, trunkMat, cypress, (it, v, s, e, m, q) => treeMatrix(it, v, s, e, m, q, -0.05), null));
  // Broadleaf
  world.scene.add(makeScatterMesh(broadCrown, foliageMat, broad, treeMatrix, (it) => new THREE.Color(it.palette[Math.floor(rng() * it.palette.length)])));
  world.scene.add(makeScatterMesh(broadTrunk, trunkMat, broad, (it, v, s, e, m, q) => treeMatrix(it, v, s, e, m, q, -0.05), null));
  // Shrubs (no shadows for perf)
  const shrubsMesh = makeScatterMesh(shrubGeo, shrubMat, shrubs, treeMatrix, (it) => new THREE.Color(shrubColors[Math.floor(rng() * shrubColors.length)]));
  shrubsMesh.castShadow = false;
  shrubsMesh.visibleRadius = shrubRadius;
  shrubsMesh.userData.isShrub = true;
  world.scene.add(shrubsMesh);

  world.treeCount = cypress.length + broad.length;
}

// Distance + view-cone culling for instanced scatter. Items are sorted by
// camera distance so the same prefix also services the shadow pass.
export function updateScatterCulling(meshes, camera, dt = 0) {
  if (!meshes || !camera) return;
  camera.updateMatrixWorld();
  const cx = camera.position.x, cy = camera.position.y, cz = camera.position.z;
  const m = camera.matrixWorld.elements;
  const fx = -m[8], fy = -m[9], fz = -m[10];
  const rx = m[0], ry = m[1], rz = m[2];
  const SHADOW_R2 = 58 * 58;
  for (const mesh of meshes) {
    const c = mesh.userData.scatterCull;
    if (!c) continue;
    const moved = Math.abs(cx - c.lastX) + Math.abs(cy - c.lastY) + Math.abs(cz - c.lastZ) > 1.1;
    const turned = Math.abs(fx - c.lastFx) + Math.abs(fz - c.lastFz) + Math.abs(rx - c.lastRx) + Math.abs(rz - c.lastRz) > 0.006;
    if (!moved && !turned && Number.isFinite(c.lastX)) continue;
    c.lastX = cx; c.lastY = cy; c.lastZ = cz;
    c.lastFx = fx; c.lastFz = fz; c.lastRx = rx; c.lastRz = rz;

    const radius = mesh.visibleRadius || 235;
    const r2 = radius * radius;
    const bm = c.baseMatrices;
    const d2arr = c.d2;
    const order = c.order;
    order.length = 0;
    for (let i = 0; i < c.n; i++) {
      const o = i * 16;
      const dx = bm[o + 12] - cx;
      const dy = bm[o + 13] - cy;
      const dz = bm[o + 14] - cz;
      const d2 = dx * dx + dy * dy + dz * dz;
      if (d2 > r2) continue;
      // Anything near enough for the shadow map is always kept, even behind
      // the camera, so shadows never lose nearby casters.
      if (d2 > SHADOW_R2) {
        const fw = dx * fx + dy * fy + dz * fz;
        if (fw < -14) continue;
        const side = dx * rx + dy * ry + dz * rz;
        if (Math.abs(side) > fw * 1.3 + 18) continue;
      }
      d2arr[i] = d2;
      order.push(i);
    }
    order.sort((a, b) => d2arr[a] - d2arr[b]);
    const out = order.length;
    let shadowCount = 0;
    while (shadowCount < out && d2arr[order[shadowCount]] <= SHADOW_R2) shadowCount++;

    const target = mesh.instanceMatrix.array;
    const bc = c.baseColors;
    const tc = mesh.instanceColor ? mesh.instanceColor.array : null;
    for (let k = 0; k < out; k++) {
      const src = order[k] * 16;
      const dst = k * 16;
      for (let j = 0; j < 16; j++) target[dst + j] = bm[src + j];
      if (bc && tc) {
        const cs = order[k] * 3, cd = k * 3;
        tc[cd] = bc[cs]; tc[cd + 1] = bc[cs + 1]; tc[cd + 2] = bc[cs + 2];
      }
    }
    mesh.count = out;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor && bc) mesh.instanceColor.needsUpdate = true;
    c.shadowCount = shadowCount;
  }
}
