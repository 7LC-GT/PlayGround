import * as THREE from 'three';
import { Builder, roofGable, pedimentGeo } from './builder.js';
import { terrainHeight } from './terrain.js';
import { addWindow } from './buildingKit.js';
import { mulberry32 } from './utils.js';
import { WORLD } from './config.js';

function addCypressTopiary(b, x, z, yBase, h = 3.4) {
  b.cyl('wood', 0.09, 0.12, 1.0, 6, x, yBase + 0.5, z);
  b.cone('hedge', 0.78, h, 8, x, yBase + 1.0 + h / 2, z);
  b.sphere('hedge', 0.5, 8, 6, x, yBase + 1.05, z);
}

function parterre(b, gx, gz, y) {
  // gravel bed base
  b.box('stone', 13.4, 0.14, 13.4, gx, y + 0.12, gz);
  // clipped boxwood border
  b.box('hedge', 13.0, 0.72, 0.52, gx, y + 0.55, gz - 6.2);
  b.box('hedge', 13.0, 0.72, 0.52, gx, y + 0.55, gz + 6.2);
  b.box('hedge', 0.52, 0.72, 12.0, gx - 6.2, y + 0.55, gz);
  b.box('hedge', 0.52, 0.72, 12.0, gx + 6.2, y + 0.55, gz);
  // diagonal low hedges forming a diamond
  for (const s of [1, -1]) {
    b.box('hedge', 0.44, 0.5, 7.2, gx, y + 0.42, gz, 0, 0, s * 0.78);
    b.box('hedgeLight', 0.44, 0.5, 7.2, gx, y + 0.42, gz, 0, s * Math.PI / 2, s * 0.78);
  }
  // lavender / flower beds in quadrants
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    b.box('flowerPurple', 2.6, 0.28, 2.6, gx + sx * 3.2, y + 0.32, gz + sz * 3.2, 0, Math.PI / 4, 0);
    b.box('hedgeLight', 0.28, 0.5, 5.0, gx + sx * 3.45, y + 0.55, gz, 0, 0, 0);
  }
  // topiary cypresses on the corners
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) addCypressTopiary(b, gx + sx * 5.3, gz + sz * 5.3, y + 0.18, 3.2);
  // central urn
  b.cyl('stone', 0.42, 0.3, 0.9, 10, gx, y + 0.7, gz);
  b.sphere('flowerPink', 0.5, 10, 8, gx, y + 1.35, gz);
}

export function buildChateau(world) {
  const b = new Builder();
  const rng = mulberry32(909);
  const { x, z } = WORLD.chateau;
  const ry = -0.12;
  const baseY = terrainHeight(x, z);
  const M = world.materials;
  const litAt = (p = 0.45) => rng() < p;

  b.push(x, baseY, z, ry);

  // ---------- Terrace + plinth ----------
  b.box('stone', 76, 3.4, 16.4, 0, -1.2, 0);          // foundation down to slope
  b.box('stone', 76, 0.5, 16.4, 0, 0.55, 0);          // terrace top at y=0.8
  b.box('trim', 76.4, 0.16, 16.8, 0, 0.82, 0);
  // front steps descending to the gravel court
  b.box('stone', 13.5, 0.28, 1.9, 0, 0.66, 8.75);
  b.box('stone', 15.5, 0.28, 1.6, 0, 0.42, 9.8);
  b.box('stone', 18.0, 0.28, 1.5, 0, 0.18, 10.8);
  b.box('trim', 18.3, 0.09, 0.22, 0, 0.36, 10.1);

  // ---------- Main corps de logis ----------
  const eaveMain = 13.2;
  b.box('chateauStone', 30, 12.4, 12, 0, 0.8 + 6.2, -2);
  b.box('trim', 30.3, 0.34, 12.3, 0, 0.8 + 0.17, -2);
  b.box('trim', 30.25, 0.32, 12.25, 0, eaveMain - 0.18, -2);
  roofGable(b, 'roofSlate', 'chateauStone', 30, 12, 0, eaveMain, -2, 4.8, 0.55);
  // wings
  const eaveWing = 10.8;
  for (const s of [-1, 1]) {
    b.box('chateauStone', 11, 10, 10, s * 20.5, 0.8 + 5, -1.5);
    b.box('trim', 11.2, 0.3, 10.2, s * 20.5, eaveWing - 0.15, -1.5);
    roofGable(b, 'roofSlateDark', 'chateauStone', 11, 10, s * 20.5, eaveWing, -1.5, 3.4, 0.5);
  }
  // pavilions
  const eavePav = 14.0;
  for (const s of [-1, 1]) {
    b.box('chateauStone', 10, 13.2, 12, s * 30.8, 0.8 + 6.6, -1.2);
    b.box('trim', 10.25, 0.34, 12.25, s * 30.8, eavePav - 0.17, -1.2);
    roofGable(b, 'roofSlate', 'chateauStone', 10, 12, s * 30.8, eavePav, -1.2, 4.4, 0.6);
  }

  // ---------- Round corner towers with slate cones ----------
  for (const s of [-1, 1]) {
    const tx = s * 37.2, tz = 1.6;
    b.cyl('chateauStone', 3.2, 3.55, 15.2, 18, tx, 0.8 + 7.6, tz);
    b.cyl('trim', 3.55, 3.55, 0.42, 18, tx, 0.92, tz);
    b.cyl('trim', 3.5, 3.35, 0.4, 18, tx, 15.95, tz);
    b.cyl('roofSlateDark', 3.95, 3.55, 0.5, 18, tx, 16.4, tz);
    b.add('roofSlate', new THREE.ConeGeometry(4.15, 7.2, 18), tx, 16.65 + 3.6, tz);
    b.sphere('gold', 0.3, 12, 10, tx, 23.95, tz);
    b.cyl('gold', 0.05, 0.07, 1.0, 6, tx, 24.5, tz);
    for (const [wy, l] of [[5.4, true], [9.4, false], [13.2, true]]) {
      addWindow(b, tx - s * 0.35, wy, tz + 3.3, 1, { w: 0.85, h: 1.6, shutters: false, lit: l });
    }
  }

  // ---------- Portico columns, entablature, balcony ----------
  for (const cx of [-8.3, -2.8, 2.8, 8.3]) {
    b.box('trim', 1.05, 0.34, 1.05, cx, 0.97, 5.3);
    b.cyl('chateauStone', 0.34, 0.4, 9.9, 14, cx, 0.8 + 0.34 + 4.95, 5.3);
    b.box('trim', 0.98, 0.3, 0.98, cx, 11.2, 5.3);
    b.box('trim', 1.14, 0.18, 1.14, cx, 11.43, 5.3);
  }
  b.box('chateauStone', 21.4, 0.72, 2.2, 0, 11.86, 4.65);
  b.box('trim', 21.8, 0.2, 2.6, 0, 12.32, 4.65);
  // balcony balustrade
  b.box('trim', 21.7, 0.16, 0.3, 0, 13.22, 5.8);
  for (let i = 0; i <= 20; i++) {
    b.box('trim', 0.14, 0.72, 0.14, -10.2 + i * 1.02, 12.82, 5.8);
  }
  for (const sx of [-10.3, 10.3]) b.box('trim', 0.5, 0.95, 0.5, sx, 12.86, 5.8);

  // ---------- Pediment ----------
  b.add('chateauStone', pedimentGeo(19.2, 3.3, 0.85), 0, 13.3, 4.15);
  // raking cornices
  for (const s of [-1, 1]) b.box('trim', 10.6, 0.24, 1.05, s * 4.72, 14.88, 4.15, 0, 0, -s * Math.atan2(3.3, 9.6));
  b.box('trim', 19.8, 0.3, 1.05, 0, 13.34, 4.15);
  b.cyl('gold', 0.78, 0.78, 0.2, 24, 0, 14.62, 4.66, Math.PI / 2, 0, 0);
  b.add('gold', new THREE.TorusGeometry(0.92, 0.1, 8, 28), 0, 14.62, 4.72);
  b.sphere('gold', 0.34, 12, 10, 0, 14.62, 4.8);

  // ---------- Windows: main block (front) ----------
  const zMain = 4.02;
  for (const wx of [-12.2, 12.2, -4.1, 4.1]) {
    for (const [wy, hh, litP] of [[3.6, 2.5, 0.55], [8.0, 2.5, 0.5], [11.1, 1.35, 0.35]]) {
      addWindow(b, wx, wy, zMain, 1, { w: wx === 4.1 || wx === -4.1 ? 1.15 : 1.28, h: hh, lit: litAt(litP), shutter: 'shutterBlue' });
    }
  }
  // Grand doorway
  b.box('trim', 3.5, 4.5, 0.26, 0, 0.8 + 2.3, zMain + 0.02);
  b.cyl('trim', 1.75, 1.75, 0.26, 24, 0, 0.8 + 4.55, zMain + 0.03, Math.PI / 2, 0, 0);
  b.box('woodDark', 2.7, 4.1, 0.2, 0, 0.8 + 2.1, zMain + 0.15);
  b.cyl('woodDark', 1.35, 1.35, 0.2, 24, 0, 0.8 + 4.15, zMain + 0.16, Math.PI / 2, 0, 0);
  b.box('glassLit', 1.2, 1.0, 0.1, 0, 0.8 + 5.0, zMain + 0.29);
  b.box('gold', 0.1, 0.55, 0.1, -0.35, 0.8 + 2.15, zMain + 0.3);
  b.box('gold', 0.1, 0.55, 0.1, 0.35, 0.8 + 2.15, zMain + 0.3);
  // cornice over doorway
  b.box('trim', 4.6, 0.3, 0.8, 0, 0.8 + 6.38, zMain + 0.35);

  // Windows: wings & pavilions
  for (const s of [-1, 1]) {
    for (const lx of [18.2, 23.0]) {
      for (const [wy, litP] of [[3.8, 0.5], [8.1, 0.45]]) {
        addWindow(b, s * lx, wy, 3.52, 1, { w: 1.1, h: 2.25, lit: litAt(litP), shutter: 'shutterBlue' });
      }
    }
    for (const lx of [28.2, 33.2]) {
      for (const [wy, litP] of [[3.8, 0.5], [7.8, 0.45], [11.3, 0.35]]) {
        addWindow(b, s * lx, wy, 4.82, 1, { w: 1.1, h: 2.2, lit: litAt(litP), shutter: 'shutterBlue' });
      }
    }
  }

  // Rear-facing windows on the wings (seen from the hill)
  for (const s of [-1, 1]) {
    for (const lx of [19.5, 23.0]) {
      addWindow(b, s * lx, 4.0, -6.52, -1, { w: 1.0, h: 1.8, lit: litAt(0.35), shutter: 'shutterBlue', shutters: false });
    }
  }

  // ---------- Dormers ----------
  for (const dx of [-9.5, -3.2, 3.2, 9.5]) {
    b.box('chateauStone', 2.2, 2.1, 2.4, dx, eaveMain + 2.1, 1.55);
    roofGable(b, 'roofSlateDark', 'chateauStone', 2.4, 2.4, dx, eaveMain + 3.15, 1.55, 1.2, 0.3);
    addWindow(b, dx, eaveMain + 2.2, 2.77, 1, { w: 0.78, h: 1.15, lit: litAt(0.5), shutters: false });
  }
  // chimneys
  for (const [cx, cz] of [[-11.5, -3.6], [11.5, -3.6], [0, -5.5]]) {
    b.box('chateauStone', 1.15, 3.1, 1.15, cx, eaveMain + 5.2, cz);
    b.box('trim', 1.4, 0.24, 1.4, cx, eaveMain + 6.82, cz);
  }

  // ---------- Rooftop flags ----------
  for (const fx of [-12.5, 0, 12.5]) {
    const topY = fx === 0 ? eaveMain + 4.8 : eaveMain + 3.6;
    b.cyl('trim', 0.06, 0.08, 4.0, 6, fx, topY + 2.0, -2);
    b.sphere('gold', 0.16, 8, 6, fx, topY + 4.05, -2);
    const fy = topY + 3.4;
    b.box('fabricBlue', 0.5, 0.8, 0.05, fx + 0.32, fy, -2);
    b.box('whiteFabric', 0.5, 0.8, 0.05, fx + 0.82, fy, -2);
    b.box('fabricRed', 0.5, 0.8, 0.05, fx + 1.32, fy, -2);
  }

  // ---------- Parterre gardens & urns ----------
  parterre(b, -27, 24.5, 0.08);
  parterre(b, 27, 24.5, 0.08);
  for (const s of [-1, 1]) {
    b.box('stone', 1.5, 1.2, 1.5, s * 10.3, 0.62, 11.0);
    b.box('trim', 1.7, 0.16, 1.7, s * 10.3, 1.26, 11.0);
    b.cyl('stone', 0.55, 0.32, 0.9, 12, s * 10.3, 1.8, 11.0);
    b.sphere('flowerPink', 0.62, 10, 8, s * 10.3, 2.55, 11.0);
    b.sphere('hedgeLight', 0.48, 8, 6, s * 10.3 + 0.35, 2.35, 11.25);
  }

  // ---------- Entrance gate pillars & iron gates (open) ----------
  for (const s of [-1, 1]) {
    b.box('stone', 1.6, 4.4, 1.6, s * 7.4, 2.1, 40.0);
    b.box('trim', 1.9, 0.3, 1.9, s * 7.4, 4.4, 40.0);
    b.sphere('stone', 0.55, 12, 10, s * 7.4, 4.95, 40.0);
    // open iron gate leaves
    b.box('iron', 0.14, 3.0, 5.4, s * 10.3, 1.65, 38.4, 0, s * 0.7, 0);
    for (let i = 0; i < 5; i++) b.box('iron', 0.08, 3.2, 0.08, s * (8.3 + i * 0.78), 1.95, 37.0 + i * 0.86, 0, s * 0.7, 0);
  }
  b.pop();

  b.build(world.scene, M, { cast: true, receive: true });

  // ---------- Gravel court (conforms to terrain) ----------
  const cosR = Math.cos(ry), sinR = Math.sin(ry);
  const localToWorld = (lx, lz) => ({ x: x + lx * cosR + lz * sinR, z: z - lx * sinR + lz * cosR });
  {
    const g = new THREE.PlaneGeometry(35, 34, 14, 12);
    g.rotateX(-Math.PI / 2);
    const pos = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const lx = pos.getX(i), lz = pos.getZ(i);
      const lzC = lz + 24.5; // court spans local z 7.5 .. 41.5
      const wpt = localToWorld(lx, lzC);
      pos.setXYZ(i, lx, terrainHeight(wpt.x, wpt.z) + 0.085 - baseY, lzC);
      uv.setXY(i, lx / 9, lzC / 9);
    }
    g.computeVertexNormals();
    const mesh = new THREE.Mesh(g, M.gravel);
    mesh.position.set(x, baseY, z);
    mesh.rotation.y = ry;
    mesh.receiveShadow = true;
    world.scene.add(mesh);
  }

  // ---------- Colliders ----------
  const addCol = (lx, lz, r, kind = 'chateau') => { const p = localToWorld(lx, lz); world.colliders.push({ x: p.x, z: p.z, r, kind }); };
  addCol(0, -2, 12.5); addCol(-19, -1.5, 6.2); addCol(19, -1.5, 6.2);
  addCol(-30.8, -1.2, 6.4); addCol(30.8, -1.2, 6.4);
  addCol(-37.2, 1.6, 4.1); addCol(37.2, 1.6, 4.1);
  addCol(-7.4, 40, 1.2); addCol(7.4, 40, 1.2);

  world.chateauInfo = { x, z, ry, baseY };
}
