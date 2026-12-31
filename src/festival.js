import * as THREE from 'three';
import { Builder, roofGable } from './builder.js';
import { terrainHeight } from './terrain.js';
import * as TX from './textures.js';
import { mulberry32 } from './utils.js';

export function buildFestival(world) {
  const b = new Builder();
  const scene = world.scene;
  const M = world.materials;
  const rng = mulberry32(101);
  const r = world.routes.circuit;
  const startIdx = world.nearestOnRoute('circuit', 10, 118).idx;
  const sp = r.points[startIdx];
  const heading = Math.atan2(r.tx[startIdx], r.tz[startIdx]);
  const half = r.width / 2;
  const baseY = terrainHeight(sp.x, sp.z);

  // ---------- Start / Finish gantry ----------
  const gantry = new THREE.Group();
  gantry.position.set(sp.x, baseY, sp.z);
  gantry.rotation.y = heading;
  scene.add(gantry);
  const gb = new Builder();
  const px = half + 1.35;
  for (const s of [-1, 1]) {
    gb.box('fabricNavy', 0.72, 7.6, 0.72, s * px, 3.8, 0);
    gb.box('fabricYellow', 0.78, 0.46, 0.78, s * px, 0.4, 0);
    gb.box('fabricRed', 0.78, 0.24, 0.78, s * px, 0.78, 0);
    gb.box('iron', 1.25, 0.3, 1.25, s * px, 0.15, 0);
    gb.box('lampGlow', 0.34, 0.14, 0.34, s * px, 7.35, 0.38);
    gb.box('lampGlow', 0.34, 0.14, 0.34, s * px, 7.05, -0.38);
    // tricolor pinstripes up the pillars (front & back)
    ['fabricBlue', 'whiteFabric', 'fabricRed'].forEach((k, i) => {
      for (const zz of [0.37, -0.37]) gb.box(k, 0.76, 1.15, 0.035, s * px, 6.0 + i * 1.15 - 1.9, zz);
    });
    world.colliders.push({ x: sp.x + (r.lx[startIdx] * s * px), z: sp.z + (r.lz[startIdx] * s * px), r: 0.75, kind: 'gantry' });
  }
  gb.box('fabricNavy', px * 2 + 0.75, 0.62, 0.62, 0, 7.55, 0);
  gb.box('fabricYellow', px * 2 + 0.2, 0.13, 0.66, 0, 7.2, 0);
  // overhead truss diagonals
  for (let i = -5; i <= 5; i++) gb.box('iron', 0.09, 0.86, 0.09, i * 1.25, 6.45, 0.28, 0, 0, (i % 2 ? 1 : -1) * 0.62);
  gb.box('iron', px * 2 - 0.5, 0.09, 0.09, 0, 6.1, 0.28);
  gb.build(gantry, M, { cast: true, receive: false });

  const bannerTex = TX.makeTextPanel({
    lines: [
      { text: 'HORIZON FESTIVAL', size: 118, weight: 700, spacing: 5, color: '#ffffff', font: TX.FONT_DISPLAY, gap: 2 },
      { text: 'DRIVING HORIZONS  ·  FRANCE  ·  VALLEY OF LIGHT', size: 31, weight: 800, color: '#ffd24a', font: TX.FONT_UI, spacing: 2 },
    ],
    width: 1280, height: 220, bg: '#0b1326', stripe: true, border: false,
  });
  bannerTex.anisotropy = 8;
  const bannerMat = new THREE.MeshBasicMaterial({ map: bannerTex, color: new THREE.Color(1.35, 1.3, 1.2) });
  const bannerGeo = new THREE.PlaneGeometry(2 * px - 0.55, 2.02);
  for (const s of [1, -1]) {
    const m = new THREE.Mesh(bannerGeo, bannerMat);
    m.position.set(0, 5.4, s * 0.36);
    m.rotation.y = s === 1 ? 0 : Math.PI;
    gantry.add(m);
  }
  // checkered start line
  const checkerTex = TX.makeCanvasTexture(512, 64, (ctx, w, h) => {
    const n = 24;
    for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) {
      ctx.fillStyle = (i + j) % 2 ? '#f4f1e8' : '#11141a';
      ctx.fillRect(i * w / n, j * h / 2, w / n, h / 2);
    }
  });
  checkerTex.wrapS = checkerTex.wrapT = THREE.RepeatWrapping;
  checkerTex.repeat.set(1, 1);
  const line = new THREE.Mesh(new THREE.PlaneGeometry(r.width - 0.6, 1.4), new THREE.MeshStandardMaterial({ map: checkerTex, roughness: 0.75, polygonOffset: true, polygonOffsetFactor: -4 }));
  line.rotation.x = -Math.PI / 2;
  line.position.set(0, 0.145, 0);
  line.receiveShadow = true;
  gantry.add(line);

  // ---------- Main stage ----------
  const stagePos = { x: 10, z: 54 };
  const stageY = terrainHeight(stagePos.x, stagePos.z);
  const sb = new Builder();
  sb.push(stagePos.x, stageY, stagePos.z, 0);
  // deck
  sb.box('fabricNavy', 27, 1.25, 11.5, 0, 0.62, 0);
  sb.box('woodDark', 26.2, 0.16, 10.6, 0, 1.3, 0);
  sb.box('fabricYellow', 27.1, 0.18, 0.2, 0, 0.52, 5.82);
  sb.box('fabricRed', 27.1, 0.18, 0.2, 0, 0.74, 5.82);
  // tower trusses
  for (const sx of [-12.8, 12.8]) for (const sz of [-4.6, 4.2]) {
    sb.box('iron', 0.36, 10.2, 0.36, sx, 6.2, sz);
    for (let k = 0; k < 5; k++) sb.box('iron', 0.12, 1.1, 0.12, sx, 2.3 + k * 2.05, sz, 0, 0, (k % 2 ? 1 : -1) * 0.75);
  }
  // roof
  sb.box('fabricNavy', 28.2, 0.42, 12.6, 0, 11.15, -0.2, -0.045, 0, 0);
  sb.box('fabricYellow', 28.4, 0.14, 0.25, 0, 10.93, 6.02, -0.045, 0, 0);
  for (let i = -6; i <= 6; i++) sb.box('iron', 0.1, 0.55, 12.0, i * 2.1, 10.65, -0.2);
  // speaker stacks
  for (const sx of [-10.6, 10.6]) {
    sb.box('iron', 2.0, 3.2, 1.7, sx, 3.0, 3.9);
    sb.box('iron', 2.0, 3.2, 1.7, sx, 3.0, -0.1);
    sb.cyl('iron', 0.5, 0.5, 0.2, 14, sx, 3.6, 4.78, Math.PI / 2, 0, 0);
    sb.cyl('iron', 0.36, 0.36, 0.2, 14, sx, 2.5, 4.78, Math.PI / 2, 0, 0);
  }
  // stage lights along roof front
  for (let i = -5; i <= 5; i++) {
    sb.box('lampGlow', 0.38, 0.38, 0.38, i * 2.25, 10.2, 5.85);
    sb.box('iron', 0.5, 0.26, 0.5, i * 2.25, 10.48, 5.8);
  }
  // staircase at stage front centre
  for (let i = 0; i < 4; i++) sb.box('woodDark', 8 - 0, 0.28, 0.55, 0, 1.12 - i * 0.28, 6.05 + i * 0.52);
  sb.pop();
  sb.build(scene, M, { cast: true, receive: true });

  // glowing LED screen
  const screenTex = TX.makeScreenTexture();
  const screenMat = new THREE.MeshBasicMaterial({ map: screenTex, color: new THREE.Color(1.55, 1.42, 1.3) });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(18.4, 9.2), screenMat);
  screen.position.set(stagePos.x, stageY + 6.55, stagePos.z - 4.2);
  scene.add(screen);
  const frame = new THREE.Mesh(new THREE.BoxGeometry(19.3, 10.1, 0.4), M.iron);
  frame.position.set(stagePos.x, stageY + 6.55, stagePos.z - 4.45);
  frame.castShadow = true;
  scene.add(frame);
  // stage colliders
  for (const dx of [-9, 0, 9]) world.colliders.push({ x: stagePos.x + dx, z: stagePos.z, r: 5.6, kind: 'stage' });

  // striped side wings / flags on stage
  const wingB = new Builder();
  wingB.push(stagePos.x, stageY, stagePos.z, 0);
  for (const sx of [-14.4, 14.4]) {
    wingB.box('fabricBlue', 1.1, 8.5, 0.16, sx, 5.0, -4.1);
    wingB.box('whiteFabric', 1.1, 8.5, 0.17, sx, 5.0, -4.02);
    wingB.box('fabricRed', 1.1, 8.5, 0.16, sx + (sx > 0 ? 1.1 : -1.1), 5.0, -4.1);
  }
  wingB.pop();
  wingB.build(scene, M, { cast: true, receive: false });

  // ---------- Festival tents ----------
  const tentDefs = [
    { x: -58, z: 92, roof: 'fabricRed', wall: 'whiteFabric', s: 3.6 },
    { x: -92, z: 68, roof: 'fabricBlue', wall: 'whiteFabric', s: 3.4 },
    { x: 62, z: 95, roof: 'fabricYellow', wall: 'whiteFabric', s: 3.7 },
    { x: 92, z: 70, roof: 'fabricRed', wall: 'whiteFabric', s: 3.2 },
    { x: -128, z: 88, roof: 'fabricYellow', wall: 'whiteFabric', s: 3.2 },
  ];
  for (const t of tentDefs) {
    const ty = terrainHeight(t.x, t.z);
    const tb = new Builder();
    tb.push(t.x, ty, t.z, rng() * 0.5);
    tb.box('stone', t.s * 2 + 0.3, 0.25, t.s * 2 + 0.3, 0, 0.1, 0);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      tb.cyl('whiteFabric', 0.06, 0.07, 2.5, 6, sx * t.s, 1.35, sz * t.s);
      tb.box(t.wall, 0.06, 2.1, t.s * 2, sx * t.s, 1.15, 0);
      tb.box(t.wall, t.s * 2, 2.1, 0.06, 0, 1.15, sz * t.s);
    }
    tb.box(t.roof, t.s * 2 + 0.5, 0.18, t.s * 2 + 0.5, 0, 2.62, 0);
    tb.add(t.roof, new THREE.ConeGeometry(t.s * 2.9, 2.7, 4), 0, 2.7 + 1.35, 0, 0, Math.PI / 4, 0);
    tb.box('whiteFabric', t.s * 1.1, 0.85, 1.6, 0, 0.65, 0);
    tb.box('fabricRed', 2.6, 0.08, 1.7, 0, 1.1, 0.05);
    tb.pop();
    tb.build(scene, M, { cast: true, receive: true });
    world.colliders.push({ x: t.x, z: t.z, r: t.s * 0.62, kind: 'tent' });
  }

  // ---------- Tricolor flag avenue along the start straight ----------
  const fb = new Builder();
  const n = r.count;
  const flagPositions = [];
  for (let k = -22; k <= 20; k += 6) {
    const idx = ((startIdx + k) % n + n) % n;
    const p = r.points[idx];
    for (const side of [-1, 1]) {
      if (Math.abs(k) < 2) continue; // keep gantry clear
      const off = half + 2.9;
      const wx = p.x + r.lx[idx] * off * side;
      const wz = p.z + r.lz[idx] * off * side;
      const wy = terrainHeight(wx, wz);
      fb.push(wx, wy, wz, 0);
      fb.cyl('whiteFabric', 0.065, 0.085, 6.4, 6, 0, 3.2, 0);
      fb.sphere('gold', 0.12, 8, 6, 0, 6.48, 0);
      const top = 5.85;
      // French tricolore flying toward +x
      fb.box('fabricBlue', 0.62, 0.95, 0.05, 0.38, top, 0);
      fb.box('whiteFabric', 0.62, 0.95, 0.05, 1.0, top, 0);
      fb.box('fabricRed', 0.62, 0.95, 0.05, 1.62, top, 0);
      fb.pop();
      flagPositions.push({ x: wx, y: wy, z: wz, side, idx });
    }
  }
  fb.build(scene, M, { cast: true, receive: false });

  // ---------- Bunting strings across the festival straight ----------
  const bunt = new Builder();
  for (const k of [-16, -10, 10, 16]) {
    const idx = ((startIdx + k) % n + n) % n;
    const p = r.points[idx];
    const y0 = terrainHeight(p.x, p.z) + 6.05;
    const off = half + 2.9;
    const ax = p.x + r.lx[idx] * off, az = p.z + r.lz[idx] * off;
    const bx = p.x - r.lx[idx] * off, bz = p.z - r.lz[idx] * off;
    const colors = ['fabricBlue', 'whiteFabric', 'fabricRed', 'fabricYellow'];
    const N = 13;
    for (let i = 1; i < N; i++) {
      const t = i / N;
      const x = ax + (bx - ax) * t, z = az + (bz - az) * t;
      const sag = Math.sin(t * Math.PI) * 0.85;
      const y = y0 - sag - 0.35;
      bunt.box(colors[i % colors.length], 0.52, 0.62, 0.035, x, y, z, 0, Math.atan2(bx - ax, bz - az), 0);
    }
    // rope as thin dark boxes along segments
    for (let i = 0; i < N - 1; i++) {
      const t0 = i / N, t1 = (i + 1) / N;
      const x0 = ax + (bx - ax) * t0, z0 = az + (bz - az) * t0, y0s = y0 - Math.sin(t0 * Math.PI) * 0.85;
      const x1 = ax + (bx - ax) * t1, z1 = az + (bz - az) * t1, y1s = y0 - Math.sin(t1 * Math.PI) * 0.85;
      const dx = x1 - x0, dz = z1 - z0, len = Math.hypot(dx, dz);
      bunt.box('iron', 0.025, 0.025, len, (x0 + x1) / 2, (y0s + y1s) / 2 + 0.05, (z0 + z1) / 2, -0.02, Math.atan2(dx, dz), 0);
    }
  }
  bunt.build(scene, M, { cast: false, receive: false });

  // ---------- Festival entrance sign tower (visible from spawn / menu) ----------
  const tb = new Builder();
  const tx = 148, tz = 132, ty = terrainHeight(tx, tz);
  tb.push(tx, ty, tz, -1.2);
  tb.cyl('whiteFabric', 0.11, 0.14, 9.5, 8, 0, 4.75, 0);
  tb.box('fabricNavy', 0.12, 2.3, 4.4, 0, 7.95, 2.15, 0, Math.PI / 2, 0);
  tb.box('fabricBlue', 0.14, 2.2, 1.42, 0, 7.95, 0.75, 0, Math.PI / 2, 0);
  tb.box('whiteFabric', 0.14, 2.2, 1.42, 0, 7.95, 2.17, 0, Math.PI / 2, 0);
  tb.box('fabricRed', 0.14, 2.2, 1.42, 0, 7.95, 3.59, 0, Math.PI / 2, 0);
  tb.pop();
  tb.build(scene, M, { cast: true, receive: false });

  world.festival = { stagePos, gantryPos: { x: sp.x, z: sp.z } };
}
