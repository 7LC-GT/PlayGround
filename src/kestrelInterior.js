// 2013 Kestrel R — remastered cockpit, dashboard displays and steering wheel.
// Authored in the same metre-scale, +Z-forward body space as the Kestrel shell.
// Steering wheel asset: "Free Steering Wheel Racing NRG" by 3dlakour
// (Sketchfab, CC-BY-4.0), optimised and re-oriented for the cockpit.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _p = new THREE.Vector3();
const _s = new THREE.Vector3(1, 1, 1);

function roundedBox(w, h, d, r = 0.02, seg = 3) {
  return new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001));
}

function buildMerged(parts, material, name, cast = false) {
  if (!parts.length) return null;
  const geos = [];
  for (const p of parts) {
    let g = p.geo.index ? p.geo.toNonIndexed() : p.geo;
    if (g !== p.geo) p.geo.dispose();
    if (g.attributes.uv2) g.deleteAttribute('uv2');
    if (g.attributes.color) g.deleteAttribute('color');
    g.clearGroups();
    for (const attr of Object.keys(g.attributes)) {
      if (attr !== 'position' && attr !== 'normal' && attr !== 'uv') g.deleteAttribute(attr);
    }
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    _e.set(p.rx || 0, p.ry || 0, p.rz || 0);
    _q.setFromEuler(_e);
    _p.set(p.x || 0, p.y || 0, p.z || 0);
    _m.compose(_p, _q, _s);
    g.applyMatrix4(_m);
    geos.push(g);
  }
  const merged = geos.length === 1 ? geos[0] : mergeGeometries(geos, false);
  if (merged !== geos[0]) for (const g of geos) g.dispose();
  const mesh = new THREE.Mesh(merged, material);
  mesh.name = name;
  mesh.castShadow = cast;
  mesh.receiveShadow = false;
  mesh.userData.castShadow = cast;
  return mesh;
}

// ---------------------------------------------------------------------------
// Illuminated cockpit displays (procedural CanvasTextures)
// ---------------------------------------------------------------------------
function makeClusterScreen() {
  const canvas = document.createElement('canvas');
  canvas.width = 512; canvas.height = 192;
  const ctx = canvas.getContext('2d');
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  let lastKmh = -999, lastGear = '', lastRpm = -999;

  function draw(kmh, gear, rpm) {
    const W = 512, H = 192;
    ctx.clearRect(0, 0, W, H);
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#090c11');
    bg.addColorStop(1, '#030406');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    // Carbon weave suggestion
    ctx.strokeStyle = 'rgba(255,255,255,0.025)'; ctx.lineWidth = 2;
    for (let i = -H; i < W + H; i += 16) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + H, H); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(i, H); ctx.lineTo(i + H, 0); ctx.stroke();
    }
    // Tachometer arc
    const cx = 92, cy = 100, r = 62;
    const a0 = Math.PI * 0.75, a1 = Math.PI * 2.25;
    ctx.lineCap = 'round';
    ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(255,255,255,0.10)';
    ctx.beginPath(); ctx.arc(cx, cy, r, a0, a1); ctx.stroke();
    const redStart = a0 + (a1 - a0) * 0.76;
    ctx.strokeStyle = 'rgba(255,72,52,0.55)'; ctx.lineWidth = 10;
    ctx.beginPath(); ctx.arc(cx, cy, r, redStart, a1); ctx.stroke();
    ctx.strokeStyle = '#ffb24a'; ctx.lineWidth = 10;
    ctx.beginPath(); ctx.arc(cx, cy, r, a0, a0 + (a1 - a0) * Math.max(0.02, Math.min(1, rpm))); ctx.stroke();
    // Ticks
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    for (let i = 0; i <= 9; i++) {
      const a = a0 + (a1 - a0) * (i / 9);
      const r0 = r - 13, r1 = r - (i % 2 === 0 ? 23 : 19);
      ctx.lineWidth = i >= 7 ? 3 : 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx.stroke();
    }
    ctx.fillStyle = '#d9dde4'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = '700 34px Arial, sans-serif';
    ctx.fillText(String(Math.round(kmh)), cx, cy - 2);
    ctx.font = '700 12px Arial, sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.fillText('KM/H', cx, cy + 30);

    // Main digital speed readout
    ctx.textAlign = 'left';
    ctx.fillStyle = '#7b8594'; ctx.font = '700 15px Arial, sans-serif';
    ctx.fillText('2013 KESTREL R', 188, 32);
    ctx.fillStyle = '#ffb24a'; ctx.font = '700 13px Arial, sans-serif';
    ctx.fillText('V12 · SPORT', 188, 52);
    ctx.fillStyle = '#f4f7fb'; ctx.font = '800 78px Arial, sans-serif';
    ctx.fillText(String(Math.round(kmh)).padStart(3, ' '), 184, 104);
    // Gear badge
    ctx.fillStyle = 'rgba(255,178,74,0.16)';
    ctx.strokeStyle = '#ffb24a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(368, 66, 58, 66, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffcf86'; ctx.font = '800 48px Arial, sans-serif';
    ctx.textAlign = 'center'; ctx.fillText(gear, 397, 100);
    // Right-side bars
    ctx.textAlign = 'left'; ctx.font = '700 11px Arial, sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.fillText('WATER', 446, 72); ctx.fillText('OIL', 446, 104);
    const drawBar = (y, frac, col) => {
      ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(446, y + 6, 38, 7);
      ctx.fillStyle = col; ctx.fillRect(446, y + 6, 38 * frac, 7);
    };
    drawBar(72, 0.62 + rpm * 0.18, '#4ad9ff');
    drawBar(104, 0.55 + kmh / 400, '#ffb24a');
    // Lower strip
    ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(188, 154, 302, 2);
    ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.font = '700 12px Arial, sans-serif';
    ctx.fillText('RPM ' + Math.round(1200 + rpm * 6800), 188, 172);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#6fe0a8'; ctx.fillText('TC ON', 490, 172);
  }

  draw(0, 'N', 0.12);
  return {
    texture: tex,
    update(dt, p) {
      const signed = (p.vLong ?? p.speed ?? 0) * 3.6;
      const kmh = Math.abs(signed);
      const gear = signed < -1 ? 'R' : kmh < 2 ? 'N' : String(Math.min(7, 1 + Math.floor(kmh / 42)));
      const throttle = Math.abs(p.throttle || 0);
      const rpm = Math.max(0.08, Math.min(1, (kmh > 1 ? 0.24 + ((kmh / 42) % 1) * 0.62 : 0.12) + throttle * 0.12));
      if (Math.abs(kmh - lastKmh) < 0.6 && gear === lastGear && Math.abs(rpm - lastRpm) < 0.015) return;
      lastKmh = kmh; lastGear = gear; lastRpm = rpm;
      draw(kmh, gear, rpm);
      tex.needsUpdate = true;
    },
  };
}

function makeInfotainmentScreen() {
  const canvas = document.createElement('canvas');
  canvas.width = 512; canvas.height = 288;
  const ctx = canvas.getContext('2d');
  const W = 512, H = 288;
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#07101a'); bg.addColorStop(0.55, '#0a1520'); bg.addColorStop(1, '#060b12');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  // Grid
  ctx.strokeStyle = 'rgba(90,150,190,0.12)'; ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += 32) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y <= H; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  // Stylized valley map
  ctx.fillStyle = 'rgba(126,84,178,0.22)';
  ctx.beginPath(); ctx.ellipse(120, 168, 78, 44, -0.25, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(390, 120, 60, 36, 0.35, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(115,160,200,0.35)'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(20, 238); ctx.bezierCurveTo(140, 210, 190, 80, 330, 90); ctx.bezierCurveTo(420, 98, 452, 170, 505, 150); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(70, 30); ctx.bezierCurveTo(120, 100, 240, 140, 300, 250); ctx.stroke();
  // Active route
  ctx.strokeStyle = '#ffb24a'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.shadowColor = '#ffb24a'; ctx.shadowBlur = 12;
  ctx.beginPath(); ctx.moveTo(58, 226); ctx.bezierCurveTo(150, 200, 188, 112, 286, 118); ctx.bezierCurveTo(352, 122, 388, 168, 452, 150); ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#4ad9ff'; ctx.beginPath(); ctx.arc(286, 118, 9, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(286, 118, 4, 0, Math.PI * 2); ctx.fill();
  // Header
  ctx.fillStyle = 'rgba(4,8,12,0.72)'; ctx.fillRect(0, 0, W, 52);
  ctx.fillStyle = '#ffb24a'; ctx.font = '800 22px Arial, sans-serif'; ctx.textAlign = 'left';
  ctx.fillText('KESTREL R · GT TOUR', 20, 34);
  ctx.fillStyle = '#8b98a8'; ctx.font = '700 16px Arial, sans-serif'; ctx.textAlign = 'right';
  ctx.fillText('18:42', 492, 34);
  // Footer telemetry
  ctx.fillStyle = 'rgba(4,8,12,0.72)'; ctx.fillRect(0, H - 58, W, 58);
  ctx.fillStyle = '#e8eef6'; ctx.font = '700 18px Arial, sans-serif'; ctx.textAlign = 'left';
  ctx.fillText('VALLÉE DE LUMIÈRE', 20, H - 24);
  ctx.fillStyle = '#8b98a8'; ctx.font = '600 15px Arial, sans-serif';
  ctx.fillText('24.6 KM · 8°C · ROAD', 20, H - 42);
  ctx.fillStyle = '#6fe0a8'; ctx.textAlign = 'right';
  ctx.fillText('TRACTION · SPORT', 492, H - 22);
  ctx.fillStyle = '#4ad9ff';
  ctx.fillText('SIGNAL OK', 492, H - 42);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// ---------------------------------------------------------------------------
// Cockpit geometry + steering wheel
// ---------------------------------------------------------------------------
export function addKestrelInterior(body, mats, opts = {}) {
  const { leather, alcantara, metal, carbon, accent, glow } = mats;
  // The cockpit is only shown by the interior camera on software renderers,
  // so keep its layout and materials but thin the rounded-box subdivisions.
  const segLimit = (opts.lowSpec || mats.lowSpec) ? 1 : Infinity;
  const R = (w, h, d, r = 0.02, seg = 3) => roundedBox(w, h, d, r, Math.min(seg, segLimit));
  const leatherParts = [], alcantaraParts = [], carbonParts = [], accentParts = [], metalParts = [], glowParts = [];
  const addTo = (arr, geo, x, y, z, rx = 0, ry = 0, rz = 0) => arr.push({ geo, x, y, z, rx, ry, rz });

  // ---- Dashboard ------------------------------------------------
  addTo(leatherParts, R(1.38, 0.10, 0.30, 0.05, 4), 0, 0.745, 0.735, -0.07);
  addTo(leatherParts, R(1.30, 0.065, 0.15, 0.03, 3), 0, 0.805, 0.805, -0.12);
  addTo(leatherParts, R(1.22, 0.21, 0.11, 0.035, 3), 0, 0.61, 0.592);
  // Driver instrument binnacle (RHD: driver at -X)
  addTo(leatherParts, R(0.40, 0.05, 0.20, 0.022, 3), -0.32, 0.905, 0.625, -0.10);
  addTo(leatherParts, R(0.045, 0.13, 0.20, 0.02, 3), -0.52, 0.85, 0.63, -0.08);
  addTo(leatherParts, R(0.045, 0.13, 0.20, 0.02, 3), -0.12, 0.85, 0.63, -0.08);
  // Center stack housing
  addTo(leatherParts, R(0.34, 0.31, 0.11, 0.028, 3), 0, 0.635, 0.555, -0.08);
  // Center console / tunnel
  addTo(leatherParts, R(0.26, 0.16, 0.80, 0.04, 3), 0, 0.475, -0.04);
  addTo(leatherParts, R(0.045, 0.13, 0.84, 0.022, 3), -0.14, 0.50, -0.04);
  addTo(leatherParts, R(0.045, 0.13, 0.84, 0.022, 3), 0.14, 0.50, -0.04);
  addTo(leatherParts, R(0.235, 0.065, 0.36, 0.03, 3), 0, 0.585, -0.25);
  // Seats
  for (const sx of [-0.32, 0.32]) {
    addTo(leatherParts, R(0.46, 0.12, 0.54, 0.04, 4), sx, 0.355, 0.09);
    addTo(leatherParts, R(0.085, 0.14, 0.46, 0.035, 3), sx - 0.23, 0.40, 0.07);
    addTo(leatherParts, R(0.085, 0.14, 0.46, 0.035, 3), sx + 0.23, 0.40, 0.07);
    addTo(leatherParts, R(0.47, 0.50, 0.12, 0.045, 4), sx, 0.64, -0.265, -0.20);
    addTo(leatherParts, R(0.085, 0.42, 0.17, 0.035, 3), sx - 0.235, 0.64, -0.235, -0.20);
    addTo(leatherParts, R(0.085, 0.42, 0.17, 0.035, 3), sx + 0.235, 0.64, -0.235, -0.20);
    addTo(leatherParts, R(0.30, 0.17, 0.11, 0.036, 3), sx, 0.915, -0.335, -0.20);
    // Carbon bucket shell on the rear of each seat
    addTo(carbonParts, R(0.45, 0.50, 0.045, 0.02, 3), sx, 0.64, -0.345, -0.20);
    addTo(carbonParts, R(0.30, 0.16, 0.035, 0.016, 3), sx, 0.915, -0.405, -0.20);
    // Burgundy Alcantara inserts
    addTo(alcantaraParts, R(0.26, 0.03, 0.42, 0.012, 3), sx, 0.422, 0.09);
    addTo(alcantaraParts, R(0.25, 0.39, 0.035, 0.012, 3), sx, 0.645, -0.203, -0.20);
    addTo(alcantaraParts, R(0.19, 0.10, 0.025, 0.01, 2), sx, 0.915, -0.275, -0.20);
    // Contrast piping / stitching
    addTo(accentParts, R(0.011, 0.43, 0.02, 0.004, 2), sx - 0.236, 0.64, -0.150, -0.20);
    addTo(accentParts, R(0.011, 0.43, 0.02, 0.004, 2), sx + 0.236, 0.64, -0.150, -0.20);
    addTo(accentParts, R(0.29, 0.012, 0.022, 0.004, 2), sx, 0.414, 0.356);
  }
  addTo(alcantaraParts, R(0.17, 0.018, 0.30, 0.008, 2), 0, 0.618, -0.25);

  // ---- Door cards --------------------------------------------------
  for (const s of [-1, 1]) {
    addTo(leatherParts, R(0.085, 0.45, 0.94, 0.035, 3), s * 0.725, 0.59, 0.10);
    addTo(leatherParts, R(0.10, 0.07, 0.56, 0.032, 3), s * 0.64, 0.565, 0.02);
    addTo(alcantaraParts, R(0.032, 0.22, 0.58, 0.012, 2), s * 0.677, 0.655, 0.06);
    addTo(carbonParts, R(0.045, 0.04, 0.86, 0.015, 3), s * 0.688, 0.805, 0.10);
    addTo(accentParts, R(0.01, 0.016, 0.58, 0.004, 2), s * 0.661, 0.70, 0.06);
    addTo(metalParts, R(0.028, 0.03, 0.19, 0.011, 2), s * 0.615, 0.66, 0.28);
    // Speaker ring + tweeter
    addTo(metalParts, new THREE.TorusGeometry(0.072, 0.008, 8, 22), s * 0.664, 0.42, 0.33, 0, s * Math.PI / 2, 0);
    addTo(carbonParts, new THREE.CylinderGeometry(0.067, 0.067, 0.012, 18), s * 0.668, 0.42, 0.33, 0, 0, Math.PI / 2);
    addTo(metalParts, new THREE.TorusGeometry(0.036, 0.006, 8, 18), s * 0.664, 0.735, -0.20, 0, s * Math.PI / 2, 0);
    addTo(carbonParts, new THREE.CylinderGeometry(0.032, 0.032, 0.009, 14), s * 0.667, 0.735, -0.20, 0, 0, Math.PI / 2);
  }

  // ---- Carbon trim / center stack ---------------------------------
  addTo(carbonParts, R(0.86, 0.028, 0.18, 0.011, 3), 0.26, 0.786, 0.655, -0.08);
  addTo(carbonParts, R(0.30, 0.26, 0.055, 0.018, 3), 0, 0.635, 0.505, -0.075);
  addTo(carbonParts, R(0.20, 0.025, 0.72, 0.012, 3), 0, 0.558, -0.03);
  addTo(carbonParts, R(0.13, 0.075, 0.19, 0.02, 3), -0.32, 0.675, 0.585);

  // ---- Accent details ---------------------------------------------
  addTo(accentParts, R(0.66, 0.012, 0.024, 0.004, 2), 0.33, 0.742, 0.566);
  addTo(accentParts, R(0.38, 0.012, 0.022, 0.004, 2), -0.32, 0.918, 0.53);
  addTo(accentParts, R(0.012, 0.012, 0.68, 0.004, 2), -0.082, 0.573, -0.02);
  addTo(accentParts, R(0.012, 0.012, 0.68, 0.004, 2), 0.082, 0.573, -0.02);
  addTo(accentParts, new THREE.TorusGeometry(0.040, 0.005, 8, 20), 0, 0.595, 0.11, Math.PI / 2, 0, 0);
  // Panel glow strips
  addTo(glowParts, R(1.02, 0.008, 0.012, 0.002, 2), 0, 0.627, 0.54);
  addTo(glowParts, R(0.012, 0.010, 0.64, 0.002, 2), -0.674, 0.748, 0.06);
  addTo(glowParts, R(0.012, 0.010, 0.64, 0.002, 2), 0.674, 0.748, 0.06);
  addTo(glowParts, R(0.012, 0.008, 0.18, 0.002, 2), 0.15, 0.50, 0.34);
  addTo(glowParts, R(0.012, 0.008, 0.18, 0.002, 2), -0.15, 0.50, 0.34);

  // ---- Metal vents, toggles, pedals, steering column ---------------
  const addVent = (x, y, z) => {
    addTo(metalParts, new THREE.TorusGeometry(0.055, 0.008, 8, 24), x, y, z, 0, 0, 0);
    addTo(metalParts, new THREE.TorusGeometry(0.036, 0.0045, 8, 20), x, y, z + 0.004, 0, 0, 0);
    addTo(carbonParts, new THREE.CylinderGeometry(0.050, 0.050, 0.026, 20), x, y, z + 0.018, Math.PI / 2, 0, 0);
    addTo(metalParts, new THREE.CylinderGeometry(0.014, 0.014, 0.035, 12), x, y, z + 0.012, Math.PI / 2, 0, 0);
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3;
      addTo(carbonParts, R(0.009, 0.038, 0.008, 0.002, 2), x + Math.cos(a) * 0.028, y + Math.sin(a) * 0.028, z + 0.010, 0, 0, a);
    }
  };
  addVent(-0.60, 0.725, 0.575);
  addVent(0.58, 0.725, 0.575);

  // Center stack toggle switches and rotaries
  for (let i = 0; i < 5; i++) {
    const x = -0.105 + i * 0.0525;
    addTo(metalParts, R(0.023, 0.040, 0.020, 0.007, 2), x, 0.578, 0.470, -0.15);
    addTo(accentParts, R(0.010, 0.008, 0.012, 0.003, 2), x, 0.586, 0.457, -0.15);
  }
  for (const x of [-0.072, 0.072]) {
    addTo(metalParts, new THREE.CylinderGeometry(0.029, 0.029, 0.022, 18), x, 0.523, 0.474, Math.PI / 2, 0, 0);
    addTo(accentParts, new THREE.TorusGeometry(0.024, 0.003, 6, 16), x, 0.523, 0.461, 0, 0, 0);
  }
  // Rotary drive-mode dial and start button on tunnel
  addTo(metalParts, new THREE.CylinderGeometry(0.040, 0.043, 0.035, 20), 0, 0.59, 0.10);
  addTo(accentParts, new THREE.TorusGeometry(0.043, 0.0045, 8, 20), 0, 0.611, 0.10, Math.PI / 2, 0, 0);
  addTo(carbonParts, new THREE.CylinderGeometry(0.028, 0.028, 0.038, 16), 0, 0.592, 0.10);
  addTo(metalParts, new THREE.CylinderGeometry(0.018, 0.018, 0.025, 14), 0, 0.588, 0.19);
  addTo(accentParts, new THREE.TorusGeometry(0.020, 0.003, 6, 14), 0, 0.602, 0.19, Math.PI / 2, 0, 0);

  // Pedals in driver footwell
  for (const [px, w] of [[-0.435, 0.070], [-0.345, 0.086], [-0.245, 0.062]]) {
    addTo(metalParts, R(w, 0.145, 0.016, 0.007, 2), px, 0.355, 0.535, 0.28);
    addTo(carbonParts, R(w * 0.68, 0.105, 0.010, 0.004, 2), px, 0.356, 0.525, 0.28);
  }
  // Steering column + stalks
  addTo(carbonParts, new THREE.CylinderGeometry(0.045, 0.052, 0.28, 16), -0.32, 0.628, 0.495, 1.735, 0, 0);
  addTo(leatherParts, R(0.17, 0.13, 0.16, 0.04, 3), -0.32, 0.623, 0.562);
  addTo(metalParts, R(0.13, 0.026, 0.026, 0.010, 2), -0.465, 0.633, 0.548, 0, 0, 0.12);
  addTo(metalParts, R(0.13, 0.026, 0.026, 0.010, 2), -0.175, 0.633, 0.548, 0, 0, -0.12);
  addTo(carbonParts, R(0.018, 0.05, 0.018, 0.006, 2), -0.512, 0.645, 0.548);
  addTo(carbonParts, R(0.018, 0.05, 0.018, 0.006, 2), -0.128, 0.645, 0.548);

  // ---- Rear shelf / firewall trim ----------------------------------
  addTo(leatherParts, R(1.15, 0.10, 0.12, 0.03, 3), 0, 0.86, -0.43);
  addTo(carbonParts, R(0.22, 0.06, 0.20, 0.02, 3), 0, 0.60, -0.42);

  // ---- Headliner, map lights and rear-view mirror -------------------
  // Sits just below the shell's inner roof panel so the cockpit reads as a
  // finished cabin instead of showing the raw body shell overhead.
  addTo(leatherParts, R(0.98, 0.022, 1.06, 0.018, 3), 0, 1.050, 0.10);
  addTo(alcantaraParts, R(0.32, 0.010, 0.90, 0.008, 2), 0, 1.034, 0.10);
  for (const sx of [-0.27, 0.27]) {
    addTo(carbonParts, R(0.065, 0.009, 0.105, 0.006, 2), sx, 1.030, 0.42);
    addTo(glowParts, R(0.036, 0.004, 0.062, 0.003, 2), sx, 1.024, 0.42);
  }
  addTo(carbonParts, R(0.035, 0.058, 0.032, 0.008, 2), 0, 1.020, 0.47);
  addTo(carbonParts, R(0.265, 0.078, 0.034, 0.014, 3), 0, 0.982, 0.475, 0.08);
  addTo(metalParts, R(0.243, 0.060, 0.006, 0.008, 2), 0, 0.982, 0.457, 0.08);

  // ---- Build merged interior meshes --------------------------------
  const group = new THREE.Group();
  group.name = 'Kestrel_Interior';
  const meshes = [
    buildMerged(leatherParts, leather, 'Kestrel_Interior_Leather'),
    buildMerged(alcantaraParts, alcantara, 'Kestrel_Interior_Alcantara'),
    buildMerged(carbonParts, carbon, 'Kestrel_Interior_Carbon'),
    buildMerged(accentParts, accent, 'Kestrel_Interior_Accent'),
    buildMerged(metalParts, metal, 'Kestrel_Interior_Metal'),
    buildMerged(glowParts, glow, 'Kestrel_Interior_Glow'),
  ].filter(Boolean);
  for (const m of meshes) group.add(m);

  // ---- Instrument cluster + infotainment displays -------------------
  const cluster = makeClusterScreen();
  const clusterMat = new THREE.MeshBasicMaterial({ map: cluster.texture, toneMapped: false });
  const clusterMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.30, 0.1125), clusterMat);
  clusterMesh.name = 'Kestrel_ClusterDisplay';
  clusterMesh.position.set(-0.32, 0.86, 0.598);
  clusterMesh.rotation.y = Math.PI;
  group.add(clusterMesh);

  const infoTex = makeInfotainmentScreen();
  const infoMat = new THREE.MeshBasicMaterial({ map: infoTex, toneMapped: false });
  const infoMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.244, 0.137), infoMat);
  infoMesh.name = 'Kestrel_Infotainment';
  infoMesh.position.set(0, 0.665, 0.470);
  infoMesh.rotation.y = Math.PI;
  group.add(infoMesh);
  // Keep the screen bezel as its own small mesh so it sits just proud of the
  // center stack without rebuilding the already merged trim.
  const bezel = buildMerged([{ geo: R(0.262, 0.155, 0.012, 0.01, 2), x: 0, y: 0.665, z: 0.480 }], carbon, 'Kestrel_ScreenBezel');
  if (bezel) group.add(bezel);

  // ---- Steering wheel ----------------------------------------------
  const wheelMount = new THREE.Group();
  wheelMount.name = 'Kestrel_SteeringMount';
  wheelMount.position.set(-0.32, 0.645, 0.365);
  wheelMount.rotation.x = 0.30;
  const wheelFlip = new THREE.Group();
  wheelFlip.rotation.y = Math.PI;
  const wheelSpin = new THREE.Group();
  wheelSpin.name = 'Kestrel_SteeringSpin';
  wheelFlip.add(wheelSpin);
  wheelMount.add(wheelFlip);
  group.add(wheelMount);

  const ownedMats = [clusterMat, infoMat];
  const ownedGeos = [clusterMesh.geometry, infoMesh.geometry];
  let wheelMat = null;
  const templateWheel = opts.wheel || null;
  if (templateWheel) {
    const wheelRoot = templateWheel.clone(true);
    let firstSrc = null;
    wheelRoot.traverse((o) => { if (o.isMesh && !firstSrc) firstSrc = o.material; });
    if (firstSrc) {
      if (mats.lowSpec) {
        wheelMat = new THREE.MeshPhongMaterial({
          name: 'KestrelSteeringWheel', map: firstSrc.map || null, color: 0xffffff,
          emissive: new THREE.Color(0x666666), emissiveMap: firstSrc.map || null,
          emissiveIntensity: 0.7, specular: 0x4a4a4a, shininess: 54,
        });
        wheelRoot.traverse((o) => { if (o.isMesh) { o.material = wheelMat; o.castShadow = false; o.receiveShadow = false; } });
      } else {
        firstSrc.envMapIntensity = 1.35;
        if (firstSrc.map) {
          firstSrc.emissiveMap = firstSrc.map;
          firstSrc.emissive = new THREE.Color(0x555555);
          firstSrc.emissiveIntensity = 0.4;
          firstSrc.needsUpdate = true;
        }
        wheelRoot.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
      }
    }
    wheelSpin.add(wheelRoot);
  } else {
    // Geometric fallback if the steering-wheel asset fails to load.
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.022, 10, 32), leather);
    wheelSpin.add(rim);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.04, 18), carbon);
    hub.rotation.x = Math.PI / 2;
    wheelSpin.add(hub);
    for (let i = 0; i < 3; i++) {
      const a = -Math.PI / 2 + i * Math.PI * 2 / 3;
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.15, 0.02), metal);
      spoke.position.set(Math.cos(a) * 0.075, Math.sin(a) * 0.075, 0);
      spoke.rotation.z = a + Math.PI / 2;
      wheelSpin.add(spoke);
    }
  }

  // Shift paddles rotate with the wheel (canonical local space: face +Z).
  const paddleParts = [
    { geo: R(0.048, 0.155, 0.018, 0.008, 2), x: -0.145, y: -0.01, z: -0.036, rz: 0.10 },
    { geo: R(0.048, 0.155, 0.018, 0.008, 2), x: 0.145, y: -0.01, z: -0.036, rz: -0.10 },
  ];
  const paddleMesh = buildMerged(paddleParts, carbon, 'Kestrel_ShiftPaddles');
  if (paddleMesh) wheelSpin.add(paddleMesh);
  const paddleTips = buildMerged([
    { geo: R(0.032, 0.026, 0.022, 0.006, 2), x: -0.145, y: 0.045, z: -0.036, rz: 0.10 },
    { geo: R(0.032, 0.026, 0.022, 0.006, 2), x: 0.145, y: 0.045, z: -0.036, rz: -0.10 },
  ], accent, 'Kestrel_PaddleTips');
  if (paddleTips) wheelSpin.add(paddleTips);

  // Subtle cabin fill light so the headliner, dash and seats read at dusk and
  // in shaded interior views on both PBR and software-fallback materials.
  const cabinLight = new THREE.PointLight(0xffd7b4, 0.55, 2.5, 2);
  cabinLight.position.set(0, 0.9, 0.04);
  group.add(cabinLight);

  body.add(group);

  let displayClock = 0;
  return {
    group,
    steering: { mount: wheelMount, flip: wheelFlip, spin: wheelSpin },
    update(dt, p) {
      displayClock += dt || 0;
      if (displayClock >= 0.1) {
        displayClock = 0;
        cluster.update(dt, p);
      }
    },
    dispose() {
      for (const m of meshes) m.geometry.dispose();
      if (bezel) bezel.geometry.dispose();
      if (paddleMesh) paddleMesh.geometry.dispose();
      if (paddleTips) paddleTips.geometry.dispose();
      cluster.texture.dispose();
      infoTex.dispose();
      for (const m of ownedMats) m.dispose();
      for (const g of ownedGeos) g.dispose();
      if (wheelMat) wheelMat.dispose();
    },
  };
}
