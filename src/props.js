import * as THREE from 'three';
import { Builder, roofGable } from './builder.js';
import { terrainHeight } from './terrain.js';
import { addHouse } from './buildingKit.js';
import * as TX from './textures.js';
import { mulberry32 } from './utils.js';

function buildWindmill(world) {
  const x = -248, z = 146;
  const y = terrainHeight(x, z);
  const b = new Builder();
  const M = world.materials;
  b.push(x, y, z, 0.45);
  b.cyl('stone', 2.5, 3.3, 2.4, 18, 0, 0.2, 0);       // foundation
  b.cyl('chateauStone', 1.95, 2.8, 10.4, 18, 0, 5.6, 0);
  b.cyl('stoneDark', 1.98, 2.05, 0.35, 18, 0, 4.7, 0);
  // timber gallery at first floor
  b.cyl('stone', 3.5, 3.5, 0.16, 20, 0, 4.9, 0);
  for (let i = 0; i < 16; i++) {
    const a = i / 16 * Math.PI * 2;
    b.box('woodDark', 0.1, 0.9, 0.1, Math.cos(a) * 3.35, 5.35, Math.sin(a) * 3.35);
  }
  b.add('wood', new THREE.TorusGeometry(3.35, 0.07, 6, 36), 0, 5.8, 0, Math.PI / 2, 0, 0);
  b.box('woodDark', 1.35, 2.4, 0.28, 0, 1.9, 2.72);
  b.box('stone', 1.7, 0.25, 0.5, 0, 0.75, 2.95);
  for (const [lx, ly, lz] of [[0, 7.3, 2.32], [0, 10.5, 1.96]]) {
    b.box('glass', 0.7, 1.05, 0.22, lx, ly, lz);
    b.box('woodDark', 0.95, 0.14, 0.28, lx, ly + 0.6, lz);
    b.box('woodDark', 0.95, 0.14, 0.28, lx, ly - 0.6, lz);
  }
  b.cyl('stoneDark', 2.35, 2.25, 0.4, 18, 0, 10.9, 0);
  b.add('roofTerracottaDark', new THREE.ConeGeometry(2.5, 3.1, 18), 0, 12.15, 0);
  b.sphere('gold', 0.22, 10, 8, 0, 13.82, 0);
  b.pop();
  b.build(world.scene, M, { cast: true, receive: true });

  // Rotating sails
  const blades = new THREE.Group();
  const bb = new Builder();
  bb.cyl('woodDark', 0.42, 0.5, 1.4, 10, 0, 0, -0.4, Math.PI / 2, 0, 0);
  for (let i = 0; i < 4; i++) {
    const pivot = new Builder();
    pivot.cyl('woodDark', 0.14, 0.18, 8.8, 8, 0, 4.1, 0);
    pivot.box('wood', 1.55, 5.3, 0.09, 0.95, 4.75, 0.12);
    for (let k = 0; k < 6; k++) pivot.box('woodDark', 1.7, 0.07, 0.12, 0.95, 2.4 + k * 0.95, 0.19);
    pivot.box('woodDark', 0.09, 5.3, 0.12, 0.2, 4.75, 0.19);
    pivot.box('woodDark', 0.09, 5.3, 0.12, 1.7, 4.75, 0.19);
    // merge pivot geometry into blades builder by baking rotation
    pivot.pushes = null;
    for (const [key, geos] of pivot.buckets) {
      for (const g of geos) {
        g.rotateZ(i * Math.PI / 2);
        let arr = bb.buckets.get(key); if (!arr) { arr = []; bb.buckets.set(key, arr); }
        arr.push(g);
      }
    }
    pivot.buckets.clear();
  }
  bb.build(blades, world.materials, { cast: true, receive: false });
  blades.userData.dynamic = true;
  blades.position.set(x + Math.sin(0.45) * 2.6, y + 11.5, z + Math.cos(0.45) * 2.6);
  blades.rotation.y = 0.45;
  world.scene.add(blades);
  world.animated.push((dt) => { blades.rotation.z -= dt * 0.55; });
  world.colliders.push({ x, z, r: 3.7, kind: 'windmill' });
}

function buildFarmsteads(world) {
  const b = new Builder();
  const rng = mulberry32(5151);
  // Vineyard farmhouse east of the clos
  const f1 = { x: 426, z: 24, ry: 0.35 };
  addHouse(b, { ...f1, w: 17, d: 10, h: 8.2, floors: 2, baseY: terrainHeight(f1.x, f1.z), wall: 'wallBeige', roof: 'roofTerracottaDark', shutter: 'shutterSage', door: 'doorGreen', rng, litProb: 0.5 });
  world.colliders.push({ x: f1.x, z: f1.z, r: 9.5, kind: 'farmhouse' });
  // barn
  const barn = { x: 440, z: 44, ry: 0.35 };
  const by = terrainHeight(barn.x, barn.z);
  b.push(barn.x, by, barn.z, barn.ry);
  b.box('stone', 8.3, 3.0, 15.3, 0, -1.2, 0);
  b.box('stone', 8, 6.0, 15, 0, 3.0, 0);
  roofGable(b, 'roofTerracotta', 'stone', 8, 15, 0, 6.0, 0, 3.4, 0.6);
  b.box('woodDark', 3.0, 3.8, 0.2, 0, 1.9, 7.56);
  b.box('wood', 3.4, 0.22, 0.26, 0, 3.86, 7.62);
  b.box('wood', 0.22, 3.8, 0.26, 0, 1.9, 7.62);
  b.pop();
  world.colliders.push({ x: barn.x, z: barn.z, r: 8.3, kind: 'barn' });

  // Bastide between the lavender and sunflowers
  const f2 = { x: 44, z: 238, ry: -0.4 };
  addHouse(b, { ...f2, w: 15, d: 9.2, h: 7.6, floors: 2, baseY: terrainHeight(f2.x, f2.z), wall: 'wallOchre', roof: 'roofTerracotta', shutter: 'shutterBlue', door: 'doorRed', rng, litProb: 0.45 });
  world.colliders.push({ x: f2.x, z: f2.z, r: 8.5, kind: 'farmhouse' });
  const shed = { x: 61, z: 228, ry: -0.4 };
  const sy = terrainHeight(shed.x, shed.z);
  b.push(shed.x, sy, shed.z, shed.ry);
  b.box('stone', 6.4, 2.4, 9.4, 0, -1.0, 0);
  b.box('wallBeige', 6, 4.4, 9, 0, 2.2, 0);
  roofGable(b, 'roofTerracottaDark', 'wallBeige', 6, 9, 0, 4.4, 0, 2.5, 0.5);
  b.box('woodDark', 2.4, 2.8, 0.18, 0, 1.4, 4.56);
  b.pop();
  world.colliders.push({ x: shed.x, z: shed.z, r: 5.5, kind: 'shed' });

  // Small stone cabanon in lavender field A
  const cab = { x: -396, z: 66, ry: 0.35 };
  const cy = terrainHeight(cab.x, cab.z);
  b.push(cab.x, cy, cab.z, cab.ry);
  b.box('stone', 5.4, 2.2, 4.4, 0, -1.0, 0);
  b.box('stone', 5, 3.4, 4, 0, 1.7, 0);
  roofGable(b, 'roofTerracottaDark', 'stone', 5, 4, 0, 3.4, 0, 1.8, 0.4);
  b.box('woodDark', 1.2, 2.0, 0.16, 0.6, 1.0, 2.06);
  b.box('glass', 0.7, 0.8, 0.14, -1.2, 2.1, 2.06);
  b.pop();
  world.colliders.push({ x: cab.x, z: cab.z, r: 3.4, kind: 'cabanon' });
  b.build(world.scene, world.materials, { cast: true, receive: true });

  // Hay bales
  const baleGeo = new THREE.CylinderGeometry(0.78, 0.78, 1.3, 14);
  baleGeo.rotateZ(Math.PI / 2);
  const baleMat = new THREE.MeshStandardMaterial({ color: 0xd9b35c, roughness: 0.95, metalness: 0.0 });
  const positions = [];
  const spots = [[52, 258], [58, 263], [34, 254], [408, 40], [415, 48], [432, 60], [100, 231], [106, 227], [-390, 52], [-200, 290], [180, 350], [190, 356], [300, 400], [-50, 300]];
  for (const [hx, hz] of spots) {
    positions.push([hx, hz, rng() * 3]);
    positions.push([hx + 1.2 + rng(), hz + 0.9 + rng(), rng() * 3]);
  }
  const inst = new THREE.InstancedMesh(baleGeo, baleMat, positions.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  positions.forEach(([hx, hz, ry], i) => {
    e.set(0, ry, 0); q.setFromEuler(e);
    m.compose(new THREE.Vector3(hx, terrainHeight(hx, hz) + 0.76, hz), q, new THREE.Vector3(1, 1, 1));
    inst.setMatrixAt(i, m);
  });
  inst.castShadow = true; inst.receiveShadow = true;
  world.scene.add(inst);
}

function buildBalloon(world, { x, z, alt, scale = 1, seed = 0, phase = 0 }) {
  const group = new THREE.Group();
  group.userData.dynamic = true;
  const tex = TX.makeBalloonTexture(seed);
  const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.65, metalness: 0.0, envMapIntensity: 0.6 });
  const env = new THREE.Mesh(new THREE.SphereGeometry(8.5, 28, 22), mat);
  env.scale.set(1, 1.22, 1);
  env.position.y = 2.0;
  env.castShadow = false;
  group.add(env);
  // skirt + burner glow
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 1.5, 2.6, 16, 1, true), new THREE.MeshStandardMaterial({ color: 0x2b2a33, roughness: 0.8, side: THREE.DoubleSide }));
  skirt.position.y = -8.9; group.add(skirt);
  const burner = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.3, 0.7, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(4.0, 1.8, 0.5) }));
  burner.position.y = -10.3; group.add(burner);
  const basket = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.5, 2.0), new THREE.MeshStandardMaterial({ color: 0x6e4a2a, roughness: 0.9 }));
  basket.position.y = -12.2; basket.castShadow = false; group.add(basket);
  // ropes
  const lineGeo = new THREE.BufferGeometry();
  const pts = [];
  for (const [sx, sz] of [[-0.85, -0.85], [0.85, -0.85], [0.85, 0.85], [-0.85, 0.85]]) {
    pts.push(sx, -11.5, sz, sx * 2.0, -8.1, sz * 2.0);
  }
  lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  group.add(new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ color: 0x2a2018 })));
  const baseY = terrainHeight(x, z) + alt;
  group.position.set(x, baseY, z);
  group.scale.setScalar(scale);
  group.rotation.y = phase;
  world.scene.add(group);
  world.animated.push((dt, t, camera) => {
    group.position.y = baseY + Math.sin(t * 0.32 + phase) * 1.7;
    group.position.x = x + Math.sin(t * 0.055 + phase) * 9;
    group.position.z = z + Math.cos(t * 0.047 + phase * 1.3) * 7;
    group.rotation.y = phase + Math.sin(t * 0.08 + phase) * 0.25;
  });
}

function addRoadSign(world, routeId, anchor, side, lines, opts = {}) {
  const r = world.routes[routeId];
  const info = world.nearestOnRoute(routeId, anchor[0], anchor[1]);
  const i = info.idx;
  const p = r.points[i];
  const off = r.width / 2 + 2.6;
  const x = p.x + r.lx[i] * off * side, z = p.z + r.lz[i] * off * side;
  const y = terrainHeight(x, z);
  const heading = Math.atan2(r.tx[i], r.tz[i]);
  const tex = TX.makeRoadSign(lines, { bg: opts.bg || '#1d4b8f', fg: opts.fg || '#f7f3e8', border: opts.border || '#f7f3e8', width: 768, height: 320, font: opts.font || 72, arrow: opts.arrow ?? false });
  const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55, metalness: 0.1, side: THREE.DoubleSide });
  const w = opts.w || 2.7, h = opts.h || 1.12;
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  const yaw = heading + Math.PI; // face oncoming traffic
  panel.position.set(x, y + 2.7, z);
  panel.rotation.y = yaw;
  panel.castShadow = true;
  world.scene.add(panel);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.07, 2.8, 8), world.materials.iron);
  post.position.set(x, y + 1.4, z); post.castShadow = true;
  world.scene.add(post);
  if (opts.second) {
    const tex2 = TX.makeRoadSign(opts.second, { bg: opts.bg || '#1d4b8f', fg: opts.fg || '#f7f3e8', border: opts.border || '#f7f3e8', width: 768, height: 320, font: 62, arrow: true });
    const panel2 = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex2, roughness: 0.55, side: THREE.DoubleSide }));
    panel2.position.set(x, y + 2.7 + h + 0.12, z);
    panel2.rotation.y = yaw;
    panel2.castShadow = true;
    world.scene.add(panel2);
  }
}

export function buildProps(world) {
  buildWindmill(world);
  buildFarmsteads(world);

  // Hot-air balloons drifting over the valley
  buildBalloon(world, { x: -135, z: -25, alt: 74, scale: 0.85, seed: 0, phase: 0.2 });
  buildBalloon(world, { x: -310, z: 105, alt: 112, scale: 1.05, seed: 1, phase: 1.4 });
  buildBalloon(world, { x: 225, z: 165, alt: 88, scale: 0.95, seed: 2, phase: 2.2 });
  buildBalloon(world, { x: -40, z: -360, alt: 165, scale: 1.1, seed: 0, phase: 3.1 });

  // Road signs — French direction boards
  addRoadSign(world, 'grand', [112, 150], 1, ['LUMIÈRE-SUR-VALLÉE', 'CHÂTEAU D’AURORE · 2,4 km'], { second: ['A7 · NICE', 'SORTIE 24'], arrow: true });
  addRoadSign(world, 'circuit', [112, 108], -1, ['FESTIVAL DE LA LUMIÈRE', 'PLATEAU DE LAVANDE'], { bg: '#7c4a2b', arrow: true, font: 60 });
  addRoadSign(world, 'hill', [63, -164], 1, ['MONT VENTOUX', 'BELVÉDÈRE · 2,5 km'], { bg: '#7c4a2b', arrow: true, font: 70 });
  addRoadSign(world, 'grand', [250, 205], -1, ['CLOS DES LUMIÈRES', 'DÉGUSTATION · VISITES'], { bg: '#5b2b3a', font: 64 });
  addRoadSign(world, 'grand', [-388, -236], 1, ['CHÂTEAU D’AURORE', 'MONUMENT HISTORIQUE'], { bg: '#6b4a25', arrow: true, font: 64 });
  addRoadSign(world, 'circuit', [-178, -45], -1, ['LAC DES REFLETS', 'BASE NAUTIQUE · 900 m'], { bg: '#1f5d5a', arrow: true, font: 64 });
  addRoadSign(world, 'grand', [470, -183], -1, ['LUMIÈRE-SUR-VALLÉE', 'CENTRE HISTORIQUE'], { bg: '#7c4a2b', font: 64 });
}
