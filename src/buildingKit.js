import * as THREE from 'three';
import { Builder, roofGable } from './builder.js';
import * as TX from './textures.js';

export function addWindow(b, x, y, zFace, dir = 1, opts = {}) {
  const w = opts.w ?? 0.95, h = opts.h ?? 1.45;
  const shutter = opts.shutter ?? 'shutterBlue';
  const glass = opts.lit ? 'glassLit' : 'glass';
  const withShutters = opts.shutters !== false;
  const z = zFace + dir * 0.03;
  b.box(glass, w, h, 0.08, x, y, z);
  // white stone surround
  b.box('trim', w + 0.24, 0.11, 0.14, x, y + h / 2 + 0.07, z + dir * 0.02);
  b.box('trim', w + 0.24, 0.11, 0.14, x, y - h / 2 - 0.07, z + dir * 0.02);
  b.box('trim', 0.11, h + 0.1, 0.14, x - w / 2 - 0.07, y, z + dir * 0.02);
  b.box('trim', 0.11, h + 0.1, 0.14, x + w / 2 + 0.07, y, z + dir * 0.02);
  // mullions
  b.box('trim', 0.055, h, 0.12, x, y, z + dir * 0.045);
  b.box('trim', w, 0.05, 0.12, x, y + h * 0.12, z + dir * 0.045);
  if (withShutters) {
    const sw = w * 0.46;
    for (const s of [-1, 1]) {
      b.box(shutter, sw, h + 0.12, 0.085, x + s * (w / 2 + sw / 2 + 0.3), y, z + dir * 0.025, 0, 0, 0);
      // shutter slats
      b.box('iron', sw * 0.8, 0.035, 0.03, x + s * (w / 2 + sw / 2 + 0.3), y + h * 0.25, z + dir * 0.075);
      b.box('iron', sw * 0.8, 0.035, 0.03, x + s * (w / 2 + sw / 2 + 0.3), y - h * 0.25, z + dir * 0.075);
    }
  }
}

export function addShopFront(b, x, zFace, opts = {}) {
  // ground-floor shop window with awning
  const w = opts.w ?? 2.4, h = opts.h ?? 2.0;
  const z = zFace + 0.03;
  b.box(opts.lit === false ? 'glass' : 'glassLit', w, h, 0.08, x, 1.55, z);
  b.box('woodDark', w + 0.25, 0.16, 0.2, x, 0.5, z + 0.04);
  b.box('woodDark', w + 0.25, 0.14, 0.2, x, 2.62, z + 0.04);
  b.box('woodDark', 0.13, h, 0.2, x - w / 2 - 0.06, 1.55, z + 0.04);
  b.box('woodDark', 0.13, h, 0.2, x + w / 2 + 0.06, 1.55, z + 0.04);
  // striped awning sloping over the pavement
  const stripes = 7, sw = (w + 0.7) / stripes;
  for (let i = 0; i < stripes; i++) {
    const key = i % 2 === 0 ? (opts.awningA ?? 'fabricRed') : (opts.awningB ?? 'whiteFabric');
    b.box(key, sw + 0.01, 0.07, 1.9, x - (w + 0.7) / 2 + sw * (i + 0.5), 3.05, z + 0.85, 0.32, 0, 0);
  }
}

export function addHouse(b, opts) {
  const { x, z, ry = 0, w = 11, d = 9, h = 7.2, floors = 2, baseY, wall = 'wallCream', roof = 'roofTerracotta',
    shutter = 'shutterBlue', chimney = true, door = 'doorGreen', litProb = 0.35, rng, shop = null, sign = null } = opts;
  const y = baseY ?? 0;
  b.push(x, y, z, ry);
  // stone plinth reaching into the slope
  b.box('stone', w + 0.24, 3.2, d + 0.24, 0, -1.25, 0);
  b.box(wall, w, h, d, 0, 0.3 + h / 2, 0);
  const eave = 0.3 + h;
  const roofH = 2.0 + (rng ? rng() * 0.9 : 0.4);
  roofGable(b, roof, wall, w, d, 0, eave, 0, roofH, 0.5);
  // cornice
  b.box('trim', w + 0.14, 0.18, d + 0.14, 0, eave - 0.04, 0);
  if (chimney) {
    const cx = (rng ? rng() - 0.5 : 0.2) * w * 0.55;
    b.box('stone', 0.72, 2.1, 0.72, cx, eave + roofH * 0.55 + 0.55, -0.35);
    b.box('stoneDark', 0.9, 0.18, 0.9, cx, eave + roofH * 0.55 + 1.62, -0.35);
  }
  const fh = h / floors;
  const cols = w > 11.5 ? 3 : 2;
  const xs = cols === 3 ? [-w * 0.31, 0, w * 0.31] : [-w * 0.25, w * 0.25];
  const zF = d / 2;
  const doorX = (rng ? rng() - 0.5 : -0.2) * w * 0.25;
  // Door + step
  b.box('trim', 1.36, 2.5, 0.14, doorX, 1.55, zF + 0.04);
  b.box(door, 1.04, 2.26, 0.1, doorX, 1.44, zF + 0.09);
  b.box('gold', 0.08, 0.08, 0.06, doorX + 0.32, 1.48, zF + 0.16);
  b.box('stone', 1.6, 0.2, 0.55, doorX, 0.26, zF + 0.3);
  for (let f = 0; f < floors; f++) {
    const cy = 0.3 + fh * (f + 0.5) + 0.28;
    for (let c = 0; c < cols; c++) {
      if (f === 0 && Math.abs(xs[c] - doorX) < 1.35) continue;
      const lit = rng ? rng() < litProb : false;
      addWindow(b, xs[c], cy, zF, 1, { shutter, lit, w: 0.95, h: 1.38 });
    }
    // rear windows (simpler, no shutters)
    if (f < 2) {
      for (const rx of [-w * 0.24, w * 0.24]) {
        const lit = rng ? rng() < litProb * 0.6 : false;
        addWindow(b, rx, cy, -d / 2, -1, { shutter, lit, w: 0.9, h: 1.3, shutters: false });
      }
    }
  }
  if (shop) addShopFront(b, shop.x ?? -w * 0.12, zF, shop);
  // Side windows on the sunlit / visible gable walls
  for (const s of [-1, 1]) {
    for (let f = 0; f < floors; f++) {
      const cy = 0.3 + fh * (f + 0.5) + 0.28;
      for (const sz of [-d * 0.2, d * 0.2]) {
        const zz = sz;
        const xx = s * (w / 2) + s * 0.03;
        b.box('glass', 0.08, 1.25, 0.8, xx, cy, zz);
        b.box('trim', 0.13, 0.09, 0.95, xx + s * 0.01, cy + 0.69, zz);
        b.box('trim', 0.13, 0.09, 0.95, xx + s * 0.01, cy - 0.69, zz);
        b.box(shutter, 0.075, 1.33, 0.36, xx + s * 0.04, cy, zz - 0.61);
        b.box(shutter, 0.075, 1.33, 0.36, xx + s * 0.04, cy, zz + 0.61);
      }
    }
  }
  b.pop();
}

// Free-standing hanging shop sign.
export function addSignPost(world, x, z, ry, lines, { bg = '#1f3f7a', fg = '#fff8e7', accent = '#ffd24a', width = 2.6, height = 1.3, postH = 3.4 } = {}) {
  const b = new Builder();
  const y = terrainHeightAt(x, z);
  b.push(x, y, z, ry);
  b.cyl('iron', 0.07, 0.09, postH, 8, -width / 2 - 0.15, postH / 2, 0);
  b.box('iron', width + 0.5, 0.07, 0.07, 0, postH - 0.2, 0);
  b.sphere('gold', 0.12, 10, 8, -width / 2 - 0.15, postH + 0.08, 0);
  b.pop();
  b.build(world.scene, world.materials, { cast: true, receive: false });
  const tex = TX.makeCanvasTexture(768, 384, (ctx, w, h) => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = accent; ctx.lineWidth = 12; ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 3; ctx.strokeRect(26, 26, w - 52, h - 52);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = fg;
    ctx.font = `700 104px "Bebas Neue", sans-serif`;
    lines.forEach((l, i) => {
      ctx.font = i === 0 ? `700 ${lines.length > 1 ? 128 : 148}px "Bebas Neue", sans-serif` : `600 44px "Manrope", sans-serif`;
      ctx.fillStyle = i === 0 ? (lines.length > 1 ? fg : accent) : accent;
      ctx.fillText(l, w / 2, lines.length > 1 ? (i === 0 ? h * 0.42 : h * 0.76) : h * 0.5);
    });
  });
  const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55, metalness: 0.1, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.35 });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), mat);
  const c = Math.cos(ry), s = Math.sin(ry);
  mesh.position.set(x - s * 0.25, y + postH - 0.85, z + c * 0.25);
  mesh.rotation.y = ry;
  mesh.castShadow = true;
  world.scene.add(mesh);
}

function terrainHeightAt(x, z) {
  // late import avoids a cycle at module init; value is cached by the module system
  return worldHeight(x, z);
}
import { terrainHeight as worldHeight } from './terrain.js';
