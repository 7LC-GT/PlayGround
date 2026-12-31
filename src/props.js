import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import {
  heightAt, FESTIVAL_CENTER, sampleRoad, mulberry32, clamp, smoothstep,
  ROAD_POINTS,
} from './terrain.js';
import { canvasTexture } from './environment.js';

export function box(parent, w, h, d, mat, x, y, z, ry = 0, rx = 0, rz = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  parent.add(m);
  return m;
}

export function makeFacadeTexture(kind = 'haussmann') {
  return canvasTexture(256, 256, (ctx, w, h) => {
    const rand = mulberry32(kind === 'chateau' ? 88 : 31);
    ctx.fillStyle = kind === 'chateau' ? '#dcc8a4' : '#e7d8be';
    ctx.fillRect(0, 0, w, h);
    // stone courses
    for (let y = 0; y < h; y += 20) {
      ctx.fillStyle = y % 40 === 0 ? 'rgba(110,85,60,0.16)' : 'rgba(255,245,220,0.12)';
      ctx.fillRect(0, y, w, 2);
    }
    const cols = kind === 'chateau' ? 6 : 5, rows = kind === 'chateau' ? 3 : 4;
    const cw = w / cols, ch = h / (rows + 0.4);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const wx = c * cw + cw * 0.26, wy = (r + 0.32) * ch, ww = cw * 0.48, wh = ch * 0.62;
        // window frame
        ctx.fillStyle = 'rgba(60,48,38,0.55)'; ctx.fillRect(wx - 4, wy - 4, ww + 8, wh + 8);
        const g = ctx.createLinearGradient(wx, wy, wx + ww, wy + wh);
        g.addColorStop(0, kind === 'chateau' ? '#3e5e86' : '#5e7188'); g.addColorStop(0.55, '#243347'); g.addColorStop(1, '#141e2c');
        ctx.fillStyle = g; ctx.fillRect(wx, wy, ww, wh);
        // mullions
        ctx.fillStyle = 'rgba(235,225,205,0.75)';
        ctx.fillRect(wx + ww / 2 - 1.5, wy, 3, wh);
        ctx.fillRect(wx, wy + wh * 0.48, ww, 3);
        // warm interior light in a few windows
        if (rand() < 0.23) {
          ctx.fillStyle = 'rgba(255,196,96,0.42)';
          ctx.fillRect(wx + 2, wy + 2, ww - 4, wh - 4);
        }
        // shutters for château
        if (kind === 'chateau') {
          ctx.fillStyle = '#6c86a6'; ctx.fillRect(wx - 10, wy, 8, wh); ctx.fillRect(wx + ww + 2, wy, 8, wh);
        }
        // balcony rail
        if (kind !== 'chateau' && (r === 1 || r === 2)) {
          ctx.strokeStyle = 'rgba(35,30,28,0.75)'; ctx.lineWidth = 2.5;
          ctx.strokeRect(wx - 8, wy + wh - 2, ww + 16, 15);
          ctx.beginPath();
          for (let k = 0; k <= 6; k++) { const bx = wx - 8 + k * (ww + 16) / 6; ctx.moveTo(bx, wy + wh - 2); ctx.lineTo(bx, wy + wh + 13); }
          ctx.stroke();
        }
      }
    }
    // ground-floor band
    ctx.fillStyle = 'rgba(75,62,52,0.22)'; ctx.fillRect(0, h - 22, w, 22);
  }, { wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping, anisotropy: 8 });
}

const facadeMatCache = {};
export function getFacadeMat(kind) {
  if (!facadeMatCache[kind]) {
    facadeMatCache[kind] = new THREE.MeshStandardMaterial({
      map: makeFacadeTexture(kind), roughness: 0.88, metalness: 0.0, envMapIntensity: 0.3,
    });
  }
  return facadeMatCache[kind];
}

export function gableHouse(parent, x, z, rot, w, d, h, roofH, wallMat, roofMat, opts = {}) {
  const g = new THREE.Group();
  g.position.set(x, heightAt(x, z) + (opts.yOff || 0), z);
  g.rotation.y = rot;
  parent.add(g);
  box(g, w, h, d, wallMat, 0, h / 2, 0);
  // attic prism
  const shape = new THREE.Shape();
  shape.moveTo(-w / 2, 0); shape.lineTo(w / 2, 0); shape.lineTo(0, roofH); shape.closePath();
  const atticGeo = new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false });
  atticGeo.translate(0, 0, -d / 2);
  const attic = new THREE.Mesh(atticGeo, wallMat);
  attic.position.y = h;
  g.add(attic);
  // roof slabs
  const over = 0.6;
  const half = w / 2 + over;
  const slope = Math.hypot(half, roofH * (half / (w / 2)));
  const angle = Math.atan2(roofH, w / 2);
  for (const side of [-1, 1]) {
    const slab = box(g, slope * 1.03, 0.24, d + 1.1, roofMat, side * half / 2, h + roofH * (half / (w / 2)) / 2 + 0.05, 0, 0, 0, -side * angle);
    slab.material = roofMat;
  }
  // ridge cap
  box(g, 0.28, 0.18, d + 1.15, roofMat, 0, h + roofH + 0.08, 0);
  // chimney
  if (opts.chimney !== false) box(g, 0.8, roofH * 0.85, 0.8, wallMat, w * 0.22, h + roofH * 0.8, d * 0.15);
  // windows & shutters on front and back
  const glass = opts.windowMat || new THREE.MeshStandardMaterial({ color: 0x1f2c3b, roughness: 0.16, metalness: 0.45, envMapIntensity: 1.3, emissive: opts.glow ? 0xffb15a : 0x000000, emissiveIntensity: opts.glow ? 1.3 : 0 });
  const nW = Math.max(2, Math.round(w / 3.6));
  for (const face of [1, -1]) {
    for (let i = 0; i < nW; i++) {
      const px = -w / 2 + (i + 0.5) * (w / nW);
      const m = box(g, 1.0, 1.45, 0.1, glass, px, h * 0.56, face * (d / 2 + 0.04));
      if (opts.shutters) {
        const sm = opts.shutterMat || wallMat;
        box(g, 0.28, 1.45, 0.08, sm, px - 0.68, h * 0.56, face * (d / 2 + 0.07));
        box(g, 0.28, 1.45, 0.08, sm, px + 0.68, h * 0.56, face * (d / 2 + 0.07));
      }
      if (i === Math.floor(nW / 2)) box(g, 1.0, 1.9, 0.12, opts.doorMat || glass, px, 0.96, face * (d / 2 + 0.05));
    }
  }
  // side windows
  for (const face of [1, -1]) {
    for (const fz of [-d * 0.24, d * 0.24]) {
      box(g, 0.1, 1.25, 0.95, glass, face * (w / 2 + 0.04), h * 0.58, fz);
    }
  }
  return g;
}

// ---------------------------------------------------------------------------
// Paris
// ---------------------------------------------------------------------------
function beamBetween(parent, p1, p2, thick, mat, depth = null) {
  const dir = new THREE.Vector3().subVectors(p2, p1);
  const len = dir.length();
  const geo = new THREE.BoxGeometry(thick, len, depth ?? thick);
  const m = new THREE.Mesh(geo, mat);
  m.position.copy(p1).addScaledVector(dir, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
  parent.add(m);
  return m;
}

function buildEiffel(parent, x, z, colliders) {
  const g = new THREE.Group();
  const baseY = heightAt(x, z);
  g.position.set(x, baseY, z);
  parent.add(g);
  const iron = new THREE.MeshStandardMaterial({ color: 0x4b3c2d, roughness: 0.62, metalness: 0.55, envMapIntensity: 0.7 });
  const ironWarm = new THREE.MeshStandardMaterial({ color: 0x8a6238, roughness: 0.55, metalness: 0.5, emissive: 0x4a2608, emissiveIntensity: 0.45 });
  // four curved legs in segments
  const legs = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
  const legPts = [
    [22, 0], [18, 12], [13.5, 24], [9.5, 36], [6.5, 47], [4.2, 56],
  ];
  const topPts = [[3.6, 56], [2.7, 74], [1.7, 92], [0.9, 108]];
  for (const [sx, sz] of legs) {
    for (let i = 0; i < legPts.length - 1; i++) {
      const [a, ay] = legPts[i], [b, by] = legPts[i + 1];
      beamBetween(g, new THREE.Vector3(sx * a, ay, sz * a), new THREE.Vector3(sx * b, by, sz * b), 1.5 - i * 0.16, iron);
    }
    for (let i = 0; i < topPts.length - 1; i++) {
      const [a, ay] = topPts[i], [b, by] = topPts[i + 1];
      beamBetween(g, new THREE.Vector3(sx * a, ay, sz * a), new THREE.Vector3(sx * b, by, sz * b), 0.9, iron);
    }
  }
  // horizontal belts + cross braces
  const levels = [12, 24, 36, 47, 56, 74, 92];
  for (const y of levels) {
    const s = y <= 56 ? (22 - (y / 56) * 17.8) : (4.2 - ((y - 56) / 52) * 3.3);
    const t = y <= 56 ? 0.9 : 0.55;
    for (const sign of [1, -1]) {
      beamBetween(g, new THREE.Vector3(sign * s, y, s), new THREE.Vector3(sign * s, y, -s), t, iron);
      beamBetween(g, new THREE.Vector3(s, y, sign * s), new THREE.Vector3(-s, y, sign * s), t, iron);
    }
  }
  // X braces on the lower sections
  for (let li = 0; li < 4; li++) {
    const y1 = legPts[li][1], y2 = legPts[li + 1][1];
    const s1 = legPts[li][0], s2 = legPts[li + 1][0];
    for (const sign of [1, -1]) {
      beamBetween(g, new THREE.Vector3(sign * s1, y1, s1), new THREE.Vector3(sign * s2, y2, -s2), 0.45, iron);
      beamBetween(g, new THREE.Vector3(sign * s1, y1, -s1), new THREE.Vector3(sign * s2, y2, s2), 0.45, iron);
    }
  }
  // platforms
  box(g, 19, 1.5, 19, iron, 0, 56, 0);
  box(g, 9.5, 1.2, 9.5, ironWarm, 0, 93, 0);
  box(g, 5.0, 2.6, 5.0, iron, 0, 108, 0);
  const spire = new THREE.Mesh(new THREE.ConeGeometry(1.7, 19, 8), iron);
  spire.position.y = 118.5; g.add(spire);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.3, 14, 6), iron);
  mast.position.y = 132; g.add(mast);
  // warm beacon lights
  const bulbMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(6.5, 3.4, 1.1) });
  for (const y of [57.5, 94]) {
    const r = y < 60 ? 9.6 : 4.8;
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2;
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.3, 6, 5), bulbMat);
      b.position.set(Math.cos(a) * r, y, Math.sin(a) * r); g.add(b);
    }
  }
  // golden uplighting glow at base
  for (const [sx, sz] of legs) {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.8, 1.1, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.5, 2.1, 0.8) }));
    p.position.set(sx * 23.5, 0.6, sz * 23.5); g.add(p);
    colliders.push({ x: x + sx * 22, z: z + sz * 22, r: 5.2 });
  }
  colliders.push({ x, z, r: 10 });
  return g;
}

function addParis(scene, roads, colliders) {
  const towerX = -690, towerZ = -1025;
  buildEiffel(scene, towerX, towerZ, colliders);
  const wall = getFacadeMat('haussmann');
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x3d495c, roughness: 0.62, metalness: 0.25, envMapIntensity: 0.6 });
  const zinc = new THREE.MeshStandardMaterial({ color: 0x55637a, roughness: 0.55, metalness: 0.35, envMapIntensity: 0.7 });
  const rand = mulberry32(404);
  const tries = [
    [-880, -1010, 40, 22, 23, 0.1], [-800, -1100, 46, 24, 27, -0.08], [-1010, -930, 34, 20, 21, 0.25],
    [-640, -960, 36, 20, 24, 0.3], [-585, -1055, 30, 20, 22, -0.15], [-940, -800, 34, 20, 22, 0.5],
    [-1030, -760, 40, 22, 20, 0.42], [-570, -845, 34, 21, 22, -0.35], [-1180, -900, 36, 22, 23, 0.2],
    [-470, -1080, 34, 20, 21, -0.2], [-1240, -820, 30, 20, 20, 0.15], [-900, -1180, 42, 22, 26, 0.05],
  ];
  for (const [x, z, w, d, h, rot] of tries) {
    if (roads.roadDistance(x, z) < 22) continue;
    if (Math.hypot(x - towerX, z - towerZ) < 52) continue;
    const g = new THREE.Group();
    g.position.set(x, heightAt(x, z), z);
    g.rotation.y = rot;
    scene.add(g);
    box(g, w, h, d, wall, 0, h / 2, 0);
    // mansard roof + dormers
    box(g, w - 1.4, 2.8, d - 1.4, roofMat, 0, h + 1.4, 0);
    box(g, w - 5, 1.6, d - 5, zinc, 0, h + 3.4, 0);
    const nDorm = Math.max(2, Math.round(w / 7));
    for (let i = 0; i < nDorm; i++) {
      const dx = -w / 2 + (i + 0.5) * (w / nDorm);
      box(g, 1.4, 1.5, 0.9, zinc, dx, h + 1.3, d / 2 - 0.5);
      box(g, 0.85, 0.95, 0.15, new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.15, 0.6) }), dx, h + 1.25, d / 2 - 0.02);
    }
    // chimneys
    for (const sx of [-w * 0.28, w * 0.22]) box(g, 1.3, 3.2, 0.9, wall, sx, h + 4.6, -d * 0.12 + rand() * 2);
    colliders.push({ x, z, r: Math.min(w, d) * 0.48 });
  }
}

// ---------------------------------------------------------------------------
// Château de Lumière (Loire)
// ---------------------------------------------------------------------------
function addChateau(scene, x, z, colliders) {
  const g = new THREE.Group();
  const baseY = heightAt(x, z);
  g.position.set(x, baseY, z);
  g.rotation.y = 0.18;
  scene.add(g);
  const wall = getFacadeMat('chateau');
  const stone = new THREE.MeshStandardMaterial({ color: 0xd8c39d, roughness: 0.9, envMapIntensity: 0.3 });
  const stoneLight = new THREE.MeshStandardMaterial({ color: 0xe8d8b8, roughness: 0.88, envMapIntensity: 0.3 });
  const slate = new THREE.MeshStandardMaterial({ color: 0x394960, roughness: 0.5, metalness: 0.3, envMapIntensity: 0.8 });
  const slateDark = new THREE.MeshStandardMaterial({ color: 0x2a374a, roughness: 0.55, metalness: 0.3, envMapIntensity: 0.7 });
  const glow = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.45, 0.6) });

  // central keep
  box(g, 24, 15, 16, wall, 0, 7.5, 0);
  box(g, 25.5, 1.2, 17.5, stoneLight, 0, 15.4, 0);
  // steep slate roof (4-sided pyramid)
  const roof = new THREE.Mesh(new THREE.ConeGeometry(15.5, 11, 4), slate);
  roof.rotation.y = Math.PI / 4; roof.scale.set(0.95, 1, 0.95); roof.position.y = 21.5; g.add(roof);
  // wings
  for (const side of [-1, 1]) {
    box(g, 15, 11, 12.5, wall, side * 18.5, 5.5, 0);
    box(g, 16, 1.0, 13.5, stoneLight, side * 18.5, 11.4, 0);
    const wr = new THREE.Mesh(new THREE.ConeGeometry(10.8, 7.0, 4), slateDark);
    wr.rotation.y = Math.PI / 4; wr.scale.set(1.05, 1, 0.86); wr.position.set(side * 18.5, 15.2, 0); g.add(wr);
  }
  // corner towers with conical roofs
  const towers = [[-15.5, 7.2], [15.5, 7.2], [-25, -5.2], [25, -5.2], [0, -9.2]];
  for (const [tx, tz] of towers) {
    const h = Math.abs(tx) > 20 ? 15 : 19;
    const tw = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 3.9, h, 14), wall);
    tw.position.set(tx, h / 2, tz); g.add(tw);
    const tr = new THREE.Mesh(new THREE.ConeGeometry(4.5, 8.5, 14), slate);
    tr.position.set(tx, h + 4.2, tz); g.add(tr);
    const fin = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 3.2, 5), slateDark);
    fin.position.set(tx, h + 9.8, tz); g.add(fin);
    // warm tower windows
    for (let k = 0; k < 2; k++) {
      const win = box(g, 0.85, 1.8, 0.2, glow, tx, 7 + k * 5.2, tz + 3.75);
      win.rotation.y = 0;
    }
  }
  // glowing château windows
  for (const wx of [-8, -3.5, 3.5, 8]) {
    box(g, 1.25, 2.5, 0.25, glow, wx, 9.5, 8.08);
    box(g, 1.25, 2.2, 0.25, glow, wx, 4.8, 8.08);
  }
  for (const side of [-1, 1]) {
    for (const wx of [-4.5, 0, 4.5]) {
      box(g, 1.15, 2.2, 0.25, glow, side * 18.5 + wx, 6.3, 6.33);
    }
  }
  // entrance stair & columns
  box(g, 9, 0.7, 4.2, stone, 0, 0.35, 10); box(g, 11, 0.42, 5.6, stoneLight, 0, 0.21, 11.4);
  for (const cx of [-3.8, -1.3, 1.3, 3.8]) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.4, 5.4, 10), stoneLight);
    col.position.set(cx, 3.1, 10.4); g.add(col);
  }
  box(g, 9.5, 0.7, 1.2, stoneLight, 0, 6.0, 10.4);
  // low stone balustrade wings + hedges
  for (const side of [-1, 1]) {
    box(g, 12, 1.0, 0.5, stoneLight, side * 27, 0.6, 10.5);
    box(g, 2.0, 1.8, 24, new THREE.MeshStandardMaterial({ color: 0x2f4c2b, roughness: 1 }), side * 34, 1.0, 4);
  }
  // gravel forecourt
  const court = new THREE.Mesh(new THREE.CircleGeometry(38, 36), new THREE.MeshStandardMaterial({ color: 0xb5a182, roughness: 1 }));
  court.rotation.x = -Math.PI / 2; court.position.set(0, 0.07, 13); court.scale.z = 0.6; g.add(court);

  colliders.push({ x: x - 14, z: z - 2, r: 11 }, { x: x + 14, z: z - 2, r: 11 }, { x, z: z - 3, r: 11 });
}

// ---------------------------------------------------------------------------
// Villages, farmhouse, chalets
// ---------------------------------------------------------------------------
function addVillage(scene, roads, colliders, opts) {
  const { cx, cz, count, spread, palette, roofs, glow = false, seed = 1 } = opts;
  const rand = mulberry32(seed);
  const wallMats = palette.map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.93, envMapIntensity: 0.25 }));
  const roofMats = roofs.map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.9, envMapIntensity: 0.25 }));
  let placed = 0, tries = 0;
  while (placed < count && tries++ < 140) {
    const a = rand() * Math.PI * 2, r = 12 + rand() * spread;
    const x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r * 0.75;
    if (roads.roadDistance(x, z) < 17) continue;
    if (heightAt(x, z) < 1.0) continue;
    if (Math.hypot(x - cx, z - cz) < 0.1) continue;
    let tooClose = false;
    for (const c of colliders) if (Math.hypot(x - c.x, z - c.z) < c.r + 11) { tooClose = true; break; }
    if (tooClose) continue;
    const w = 8 + rand() * 5, d = 6.5 + rand() * 4, h = 4.6 + rand() * 2.2, roofH = 2.6 + rand() * 1.3;
    const rot = Math.round((rand() * 4)) * Math.PI / 2 + (rand() - 0.5) * 0.35 + (opts.rot || 0);
    gableHouse(scene, x, z, rot, w, d, h, roofH,
      wallMats[Math.floor(rand() * wallMats.length)], roofMats[Math.floor(rand() * roofMats.length)],
      { glow, windowMat: opts.windowMat });
    colliders.push({ x, z, r: Math.max(w, d) * 0.45 });
    placed++;
  }
}

function addFarmhouse(scene, x, z, colliders) {
  const wall = new THREE.MeshStandardMaterial({ color: 0xe4cfa8, roughness: 0.94, envMapIntensity: 0.25 });
  const stone = new THREE.MeshStandardMaterial({ color: 0xc2ad8a, roughness: 0.95 });
  const roof = new THREE.MeshStandardMaterial({ color: 0xb45530, roughness: 0.9 });
  const shutter = new THREE.MeshStandardMaterial({ color: 0x6b7ea0, roughness: 0.85 });
  const rot = 0.35;
  gableHouse(scene, x, z, rot, 16, 9.5, 7.2, 3.4, wall, roof, { shutters: true, shutterMat: shutter, doorMat: new THREE.MeshStandardMaterial({ color: 0x5d7f92, roughness: 0.7 }) });
  gableHouse(scene, x + 8, z + 8.5, rot + Math.PI / 2, 9, 7, 5.2, 2.4, stone, roof, { shutters: true, shutterMat: shutter, chimney: false });
  // pétanque court / terrace
  box(scene, 7, 0.25, 5, new THREE.MeshStandardMaterial({ color: 0xc7b38f, roughness: 1 }), x + 9, heightAt(x + 9, z + 17) + 0.2, z + 17, 0.2);
  colliders.push({ x, z, r: 9.5 }, { x: x + 8, z: z + 8.5, r: 6 });
}

function addAlpineChalets(scene, roads, colliders) {
  const wood = new THREE.MeshStandardMaterial({ color: 0x7b5436, roughness: 0.92, envMapIntensity: 0.25 });
  const woodDark = new THREE.MeshStandardMaterial({ color: 0x5c3d28, roughness: 0.94 });
  const stone = new THREE.MeshStandardMaterial({ color: 0xb9b3a8, roughness: 0.96 });
  const roof = new THREE.MeshStandardMaterial({ color: 0x3a2c24, roughness: 0.85 });
  const snow = new THREE.MeshStandardMaterial({ color: 0xeef2f8, roughness: 0.85 });
  const windows = new THREE.MeshStandardMaterial({ color: 0x3a2a1a, roughness: 0.4, metalness: 0.2, emissive: 0xffa94d, emissiveIntensity: 2.2 });
  const alps = roads.alps;
  const specs = [
    [0.17, 1, 21], [0.28, -1, 19], [0.40, 1, 22], [0.51, -1, 20],
    [0.63, 1, 23], [0.74, -1, 20], [0.86, 1, 21], [0.35, 1, 38], [0.69, -1, 40],
  ];
  for (const [u, side, lat] of specs) {
    const p = sampleRoad(alps, u, side * lat);
    if (roads.roadDistance(p.x, p.z) < 12) continue;
    const yaw = Math.atan2(p.tx, p.tz) + Math.PI / 2;
    const w = 10.5, d = 8, h = 5.6, roofH = 3.3;
    const g = gableHouse(scene, p.x, p.z, -yaw + (side > 0 ? 0 : 0), w, d, h, roofH, wood, roof, { glow: true, windowMat: windows, chimney: true });
    // stone ground floor & snowy roof trim
    box(g, w + 0.6, 1.4, d + 0.6, stone, 0, 0.7, 0);
    box(g, w * 0.55, 0.2, d + 1.15, snow, 0, h + roofH - 0.9, 0, 0, 0, 0.36).scale.set(0.55, 1, 1);
    // wood balcony
    box(g, w * 0.86, 0.22, 1.1, woodDark, 0, h * 0.62, d / 2 + 0.55);
    box(g, w * 0.86, 0.75, 0.14, woodDark, 0, h * 0.62 + 0.45, d / 2 + 1.05);
    colliders.push({ x: p.x, z: p.z, r: 8 });
  }
}

// ---------------------------------------------------------------------------
// Windmills
// ---------------------------------------------------------------------------
function addWindmill(scene, x, z, rot, colliders, animated) {
  const g = new THREE.Group();
  const y = heightAt(x, z);
  g.position.set(x, y, z);
  g.rotation.y = rot;
  scene.add(g);
  const plaster = new THREE.MeshStandardMaterial({ color: 0xe8dcc5, roughness: 0.94, envMapIntensity: 0.28 });
  const stone = new THREE.MeshStandardMaterial({ color: 0xb9a98e, roughness: 0.95 });
  const roof = new THREE.MeshStandardMaterial({ color: 0x9c5a3c, roughness: 0.88 });
  const wood = new THREE.MeshStandardMaterial({ color: 0x6d4a31, roughness: 0.9 });
  const sail = new THREE.MeshStandardMaterial({ color: 0xf1e7d2, roughness: 0.92, side: THREE.DoubleSide });
  const tower = new THREE.Mesh(new THREE.CylinderGeometry(3.0, 4.2, 12, 14), plaster);
  tower.position.y = 6; g.add(tower);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(3.08, 3.4, 1.0, 14), stone);
  band.position.y = 3.4; g.add(band);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(3.9, 4.0, 14), roof);
  cap.position.y = 14.0; g.add(cap);
  box(g, 1.4, 2.5, 0.25, wood, 0, 1.35, 3.75, 0, 0.14);
  box(g, 0.95, 1.2, 0.2, new THREE.MeshStandardMaterial({ color: 0x1d2b3a, emissive: 0xffb45e, emissiveIntensity: 1.5, roughness: 0.3 }), 0, 7.2, 3.25, 0, 0.12);
  // hub faces +Z (front)
  const hub = new THREE.Group();
  hub.position.set(0, 12.6, 3.9);
  g.add(hub);
  const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.42, 1.4, 10), wood);
  axle.rotation.x = Math.PI / 2; axle.position.z = -0.5; hub.add(axle);
  for (let i = 0; i < 4; i++) {
    const arm = new THREE.Group();
    arm.rotation.z = i * Math.PI / 2 + 0.35;
    hub.add(arm);
    box(arm, 0.28, 8.6, 0.22, wood, 0, 4.3, 0.25);
    box(arm, 1.65, 6.2, 0.08, sail, 0.92, 5.2, 0.27);
    box(arm, 1.45, 0.12, 0.12, wood, 0.84, 3.3, 0.3);
    box(arm, 1.45, 0.12, 0.12, wood, 0.84, 5.2, 0.3);
    box(arm, 1.45, 0.12, 0.12, wood, 0.84, 7.1, 0.3);
  }
  const capHub = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 8), wood);
  capHub.position.z = 0.3; hub.add(capHub);
  animated.push({ type: 'spin', obj: hub, speed: 0.55 });
  colliders.push({ x, z, r: 5.2 });
}

// ---------------------------------------------------------------------------
// Hot air balloons
// ---------------------------------------------------------------------------
function makeBalloon(scene, x, y, z, scale, palette, phase) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  scene.add(g);
  const env = new THREE.SphereGeometry(6.2, 16, 12);
  // stripe colouring by vertex longitude
  const cols = [], pos = env.attributes.position;
  const cA = new THREE.Color(palette[0]), cB = new THREE.Color(palette[1]), cC = new THREE.Color(palette[2] || palette[0]);
  const tmp = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const px = pos.getX(i), pz = pos.getZ(i);
    const a = Math.atan2(pz, px) / (Math.PI * 2) + 0.5;
    const band = Math.floor(a * 10) % 3;
    tmp.copy(band === 0 ? cA : band === 1 ? cB : cC);
    cols.push(tmp.r, tmp.g, tmp.b);
  }
  env.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, envMapIntensity: 0.35, emissiveIntensity: 0.0 });
  const e = new THREE.Mesh(env, mat);
  e.scale.set(1, 1.18, 1); e.position.y = 8.5; g.add(e);
  const lower = new THREE.Mesh(new THREE.ConeGeometry(4.6, 6.2, 16, 1, true), mat);
  lower.position.y = 0.6; g.add(lower);
  const basket = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.2, 1.5), new THREE.MeshStandardMaterial({ color: 0x6e4e32, roughness: 0.95 }));
  basket.position.y = -4.2; g.add(basket);
  const ropeMat = new THREE.LineBasicMaterial({ color: 0x33291f });
  for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    const pts = [new THREE.Vector3(sx * 0.6, -3.6, sz * 0.6), new THREE.Vector3(sx * 2.2, 0.5, sz * 2.2)];
    g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), ropeMat));
  }
  g.scale.setScalar(scale);
  return { g, baseX: x, baseY: y, baseZ: z, phase };
}

// ---------------------------------------------------------------------------
// Build everything
// ---------------------------------------------------------------------------
export function createLandmarks(scene, roads) {
  const colliders = [];
  const animated = [];
  addParis(scene, roads, colliders);
  addChateau(scene, -865, 255, colliders);
  addFarmhouse(scene, 22, 700, colliders);
  addVillage(scene, roads, colliders, {
    cx: 530, cz: 705, count: 9, spread: 58, seed: 77,
    palette: ['#e8d3ad', '#dcb987', '#efdcc0', '#d9a76f'], roofs: ['#b45732', '#a34c2c', '#c2683d'],
  });
  addVillage(scene, roads, colliders, {
    cx: -1070, cz: -150, count: 8, spread: 62, seed: 91,
    palette: ['#e2cfae', '#d2b98f', '#ead7b8'], roofs: ['#48566d', '#3e4b60', '#5a687e'],
  });
  addVillage(scene, roads, colliders, {
    cx: -760, cz: 90, count: 5, spread: 46, seed: 52,
    palette: ['#e6d1ad', '#d8bf95'], roofs: ['#b05835', '#99502f'],
  });
  addAlpineChalets(scene, roads, colliders);
  addWindmill(scene, -305, 500, -0.55, colliders, animated);
  addWindmill(scene, 668, 430, -2.25, colliders, animated);

  // Hot air balloons drifting over the valley
  const balloons = [
    makeBalloon(scene, -80, 96, 380, 2.1, ['#e94c3d', '#f7ead2', '#2c5fa8'], 0.2),
    makeBalloon(scene, 520, 140, 260, 2.4, ['#2d6fb5', '#f7ead2', '#e5b33a'], 1.3),
    makeBalloon(scene, 1030, 190, -430, 2.6, ['#f0ece2', '#d8453c', '#2f4f8c'], 2.4),
    makeBalloon(scene, -700, 160, -360, 2.4, ['#e7b23b', '#f4eee2', '#b4463b'], 3.4),
    makeBalloon(scene, 1280, 150, 980, 2.5, ['#31a0a6', '#f4eee2', '#e6b23c'], 4.2),
  ];

  function update(dt, time) {
    for (const a of animated) {
      if (a.type === 'spin') a.obj.rotation.z += dt * a.speed;
      if (a.type === 'sway') a.obj.rotation.y = a.base + Math.sin(time * 1.6 + a.phase) * 0.22;
    }
    for (const b of balloons) {
      b.g.position.x = b.baseX + Math.sin(time * 0.045 + b.phase) * 26;
      b.g.position.z = b.baseZ + Math.cos(time * 0.038 + b.phase * 1.7) * 18;
      b.g.position.y = b.baseY + Math.sin(time * 0.23 + b.phase) * 4.5;
      b.g.rotation.y = time * 0.025 + b.phase;
      b.g.rotation.z = Math.sin(time * 0.17 + b.phase) * 0.025;
    }
  }
  return { colliders, animated, balloons, update };
}
