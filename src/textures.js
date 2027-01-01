import * as THREE from 'three';
import { mulberry32 } from './utils.js';

export const FONT_DISPLAY = '"Bebas Neue", "Arial Narrow", sans-serif';
export const FONT_UI = '"Manrope", "Helvetica Neue", sans-serif';

export function makeCanvasTexture(w, h, draw, { repeat = false, srgb = true, anisotropy = 8 } = {}) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  if (repeat) { tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping; }
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}

function speckle(ctx, w, h, rng, count, colors, size = [1, 2.4], alpha = [0.15, 0.5]) {
  for (let i = 0; i < count; i++) {
    ctx.fillStyle = colors[Math.floor(rng() * colors.length)];
    ctx.globalAlpha = alpha[0] + rng() * (alpha[1] - alpha[0]);
    const s = size[0] + rng() * (size[1] - size[0]);
    ctx.fillRect(rng() * w, rng() * h, s, s * (0.5 + rng()));
  }
  ctx.globalAlpha = 1;
}

export function makeAsphaltTexture() {
  return makeCanvasTexture(512, 1024, (ctx, w, h) => {
    const rng = mulberry32(11);
    ctx.fillStyle = '#27292d'; ctx.fillRect(0, 0, w, h);
    // subtle longitudinal wear bands
    for (const [x0, x1, col, a] of [[0, w, '#34373b', 0.5], [w * 0.22, w * 0.4, '#1c1e21', 0.35], [w * 0.6, w * 0.78, '#1c1e21', 0.35], [0, 24, '#3a3b3c', 0.5], [w - 24, w, '#3a3b3c', 0.5]]) {
      ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x0, 0, x1 - x0, h);
    }
    ctx.globalAlpha = 1;
    speckle(ctx, w, h, rng, 26000, ['#4b4e52', '#191b1e', '#5d6064', '#35383c'], [1, 2.2], [0.15, 0.55]);
    // fine cracks / tar seams
    ctx.strokeStyle = 'rgba(12,13,15,0.5)'; ctx.lineWidth = 1.2;
    for (let i = 0; i < 8; i++) {
      let x = rng() * w, y = rng() * h;
      ctx.beginPath(); ctx.moveTo(x, y);
      for (let k = 0; k < 7; k++) { x += (rng() - 0.5) * 34; y += rng() * 26 + 5; ctx.lineTo(x, y); }
      ctx.stroke();
    }
    // edge lines (u ~ 3.4% - 4.6%)
    const edge = (x) => {
      ctx.fillStyle = 'rgba(238,235,222,0.88)'; ctx.fillRect(x, 0, 13, h);
      ctx.fillStyle = 'rgba(255,250,235,0.25)'; ctx.fillRect(x + 3, 0, 4, h);
    };
    edge(14); edge(w - 27);
    // dashed centre line — one 3.1m dash per 9m tile
    ctx.fillStyle = 'rgba(240,236,222,0.92)'; ctx.fillRect(w / 2 - 7, 48, 14, 352);
    ctx.fillStyle = 'rgba(255,252,240,0.45)'; ctx.fillRect(w / 2 - 2, 48, 4, 352);
    // breakup noise over markings
    speckle(ctx, w, h, rng, 5000, ['#2b2d30', '#3a3c40'], [1, 2], [0.05, 0.3]);
    const grd = ctx.createLinearGradient(0, 0, w, 0);
    grd.addColorStop(0, 'rgba(0,0,0,0.22)'); grd.addColorStop(0.12, 'rgba(0,0,0,0)');
    grd.addColorStop(0.88, 'rgba(0,0,0,0)'); grd.addColorStop(1, 'rgba(0,0,0,0.22)');
    ctx.fillStyle = grd; ctx.fillRect(0, 0, w, h);
  }, { repeat: true });
}

export function makeGravelTexture() {
  return makeCanvasTexture(512, 512, (ctx, w, h) => {
    const rng = mulberry32(47);
    ctx.fillStyle = '#a58e6c'; ctx.fillRect(0, 0, w, h);
    speckle(ctx, w, h, rng, 18000, ['#d6c39f', '#7b674d', '#bfa883', '#8e7a5e', '#e6d6b5'], [1, 3], [0.25, 0.8]);
    ctx.globalAlpha = 0.35; ctx.fillStyle = '#bca98a';
    ctx.fillRect(20, 0, 12, h); ctx.fillRect(w - 32, 0, 12, h);
    ctx.globalAlpha = 1;
  }, { repeat: true });
}

export function makeTerrainDetail() {
  return makeCanvasTexture(512, 512, (ctx, w, h) => {
    const rng = mulberry32(5);
    ctx.fillStyle = '#deded6'; ctx.fillRect(0, 0, w, h);
    speckle(ctx, w, h, rng, 15000, ['#b9b9ad', '#efefdf', '#c8c7b5', '#f6f3e2'], [2, 8], [0.08, 0.35]);
    speckle(ctx, w, h, rng, 9000, ['#a7a792', '#f4f1dc'], [1, 2.5], [0.15, 0.45]);
    // faint tufts
    ctx.strokeStyle = 'rgba(120,125,95,0.18)'; ctx.lineWidth = 1;
    for (let i = 0; i < 1400; i++) {
      const x = rng() * w, y = rng() * h;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (rng() - 0.5) * 5, y - 4 - rng() * 5); ctx.stroke();
    }
  }, { repeat: true });
}

function stripesTexture({ seed, size = 512, rows, bg, palette, highlight, flower = true }) {
  return makeCanvasTexture(size, size, (ctx, w, h) => {
    const rng = mulberry32(seed);
    ctx.fillStyle = bg[0]; ctx.fillRect(0, 0, w, h);
    // soil speckles between rows
    speckle(ctx, w, h, rng, 6000, bg, [1, 4], [0.15, 0.55]);
    const rowH = h / rows;
    for (let r = 0; r < rows; r++) {
      const y0 = r * rowH;
      // row shadow / soil bed
      ctx.fillStyle = 'rgba(20,16,12,0.35)'; ctx.fillRect(0, y0 + rowH * 0.78, w, rowH * 0.2);
      const plantH = flower ? rowH * 0.66 : rowH * 0.8;
      // foliage base
      ctx.fillStyle = palette[0];
      ctx.fillRect(0, y0 + rowH * 0.18, w, plantH);
      for (let i = 0; i < 420; i++) {
        const x = rng() * w;
        const y = y0 + rowH * 0.16 + rng() * plantH;
        const rad = (flower ? 2.2 : 3.2) + rng() * (flower ? 5.5 : 5);
        ctx.fillStyle = palette[Math.floor(rng() * palette.length)];
        ctx.globalAlpha = 0.35 + rng() * 0.55;
        ctx.beginPath();
        if (flower) ctx.ellipse(x, y, rad * 0.55, rad, rng() * 0.8 - 0.4, 0, Math.PI * 2);
        else ctx.ellipse(x, y, rad * 1.6, rad, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      // sunlit highlight tips
      if (highlight) {
        ctx.fillStyle = highlight; ctx.globalAlpha = 0.3;
        for (let i = 0; i < 90; i++) ctx.fillRect(rng() * w, y0 + rowH * 0.18 + rng() * plantH * 0.5, 4 + rng() * 8, 1.5);
        ctx.globalAlpha = 1;
      }
    }
  }, { repeat: true });
}

export function makeLavenderTexture() {
  return stripesTexture({
    seed: 21, rows: 9, bg: ['#5f5646', '#756a52', '#4a4337', '#8a7b5d'],
    palette: ['#4e3786', '#6b4bb0', '#8e64d8', '#a87ff0', '#c19bff', '#5d4199', '#3f4a45', '#5c7a52'],
    highlight: '#e3c8ff', flower: true,
  });
}

export function makeVineyardTexture() {
  return stripesTexture({
    seed: 33, rows: 8, bg: ['#8e7c61', '#6f604c', '#b09b78', '#5c4f3e'],
    palette: ['#324a22', '#45642c', '#5c7d34', '#73933d', '#2d3f22', '#89a04b', '#5e7a30'],
    highlight: '#b7d06a', flower: false,
  });
}

export function makeSunflowerTexture() {
  return makeCanvasTexture(512, 512, (ctx, w, h) => {
    const rng = mulberry32(51);
    ctx.fillStyle = '#445b28'; ctx.fillRect(0, 0, w, h);
    speckle(ctx, w, h, rng, 5000, ['#385022', '#577035', '#2d401c', '#6b7d3d'], [2, 7], [0.2, 0.6]);
    for (let r = 0; r < 9; r++) {
      const y = (r + 0.5) * h / 9;
      for (let i = 0; i < 52; i++) {
        const x = (i + (rng() - 0.5) * 0.5) * w / 52;
        const rr = 6 + rng() * 6;
        // leaves
        ctx.fillStyle = rng() > 0.5 ? '#4c742e' : '#6a8f38';
        ctx.beginPath(); ctx.ellipse(x + (rng() - 0.5) * 16, y + 10 + rng() * 10, rr * 1.3, rr * 0.6, rng() * 3, 0, 6.3); ctx.fill();
        // petals
        ctx.fillStyle = rng() > 0.35 ? '#ffc928' : '#ffb01f';
        for (let p = 0; p < 9; p++) {
          const a = p / 9 * Math.PI * 2;
          ctx.beginPath(); ctx.ellipse(x + Math.cos(a) * rr * 0.8, y + Math.sin(a) * rr * 0.8, rr * 0.62, rr * 0.34, a, 0, 6.3); ctx.fill();
        }
        // centre
        ctx.fillStyle = '#3b2612'; ctx.beginPath(); ctx.arc(x, y, rr * 0.55, 0, 6.3); ctx.fill();
        ctx.fillStyle = '#5c3c1a'; ctx.beginPath(); ctx.arc(x - rr * 0.1, y - rr * 0.12, rr * 0.3, 0, 6.3); ctx.fill();
      }
    }
  }, { repeat: true });
}

// Baked, tileable 5-octave value-noise fBm used by the sky shader. Sampling
// this texture is far cheaper than evaluating 15 procedural noise calls per
// screen pixel every frame, especially on mobile GPUs.
export function makeCloudNoiseTexture(size = 256) {
  const data = new Uint8Array(size * size * 4);
  const smooth = (t) => t * t * (3 - 2 * t);
  const hash = (x, y) => {
    let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    h = (h ^ (h >>> 16)) >>> 0;
    return h / 4294967295;
  };
  const octaves = [4, 8, 16, 32, 64];
  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      let sum = 0, amp = 0.5, norm = 0;
      for (let o = 0; o < octaves.length; o++) {
        const f = octaves[o];
        const fx = (px / size) * f;
        const fy = (py / size) * f;
        const x0 = Math.floor(fx), y0 = Math.floor(fy);
        const tx = smooth(fx - x0), ty = smooth(fy - y0);
        const xa = ((x0 % f) + f) % f, xb = (xa + 1) % f;
        const ya = ((y0 % f) + f) % f, yb = (ya + 1) % f;
        const a = hash(xa + o * 97, ya + o * 53);
        const b = hash(xb + o * 97, ya + o * 53);
        const c = hash(xa + o * 97, yb + o * 53);
        const d = hash(xb + o * 97, yb + o * 53);
        sum += amp * (a + (b - a) * tx + ((c + (d - c) * tx) - (a + (b - a) * tx)) * ty);
        norm += amp;
        amp *= 0.5;
      }
      const v = Math.round((sum / norm) * 255);
      const i = (py * size + px) * 4;
      data[i] = v; data[i + 1] = v; data[i + 2] = v; data[i + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.minFilter = tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.colorSpace = THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function makeCloudTexture() {
  return makeCanvasTexture(256, 256, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 8, w / 2, h / 2, w / 2);
    g.addColorStop(0, 'rgba(255,255,255,0.9)');
    g.addColorStop(0.35, 'rgba(255,245,230,0.45)');
    g.addColorStop(0.7, 'rgba(255,235,215,0.1)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  });
}

export function makeSmokeTexture() {
  return makeCanvasTexture(128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2);
    g.addColorStop(0, 'rgba(255,255,255,0.85)');
    g.addColorStop(0.4, 'rgba(255,250,245,0.35)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  });
}

export function makeFlareTexture() {
  return makeCanvasTexture(256, 256, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, 'rgba(255,245,220,1)');
    g.addColorStop(0.12, 'rgba(255,220,160,0.75)');
    g.addColorStop(0.35, 'rgba(255,170,90,0.22)');
    g.addColorStop(0.7, 'rgba(255,130,70,0.05)');
    g.addColorStop(1, 'rgba(255,120,60,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  });
}

export function makeBalloonTexture(seed = 1) {
  const palettes = [
    ['#e63946', '#f4f1e8', '#1d4ed8', '#ffd166', '#f4f1e8', '#2a9d8f'],
    ['#ff8c42', '#ffd166', '#ef476f', '#f7f3e8', '#7b2cbf', '#f4a261'],
    ['#2ec4b6', '#f1faee', '#ff9f1c', '#e71d36', '#f1faee', '#3a86ff'],
  ];
  const pal = palettes[seed % palettes.length];
  return makeCanvasTexture(512, 512, (ctx, w, h) => {
    const n = pal.length * 2;
    for (let i = 0; i < n; i++) {
      ctx.fillStyle = pal[i % pal.length];
      ctx.fillRect(i * w / n, 0, w / n + 1, h);
    }
    // shading bands
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, 'rgba(255,255,255,0.25)'); g.addColorStop(0.45, 'rgba(0,0,0,0)');
    g.addColorStop(0.8, 'rgba(0,0,0,0.25)'); g.addColorStop(1, 'rgba(0,0,0,0.45)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(20,15,10,0.85)'; ctx.fillRect(0, h * 0.16, w, 5); ctx.fillRect(0, h * 0.82, w, 4);
  });
}

export function makeTextPanel({ lines, width = 1024, height = 256, bg = '#0d1424', fg = '#ffffff', accent = '#ffd24a', stripe = true, border = true }) {
  return makeCanvasTexture(width, height, (ctx, w, h) => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, 'rgba(255,255,255,0.10)'); g.addColorStop(0.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,0.25)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    if (stripe) {
      ctx.fillStyle = '#1d4ed8'; ctx.fillRect(0, 0, w * 0.045, h);
      ctx.fillStyle = '#f4f1e8'; ctx.fillRect(w * 0.045, 0, w * 0.022, h);
      ctx.fillStyle = '#e63946'; ctx.fillRect(w * 0.067, 0, w * 0.045, h);
    }
    if (border) { ctx.strokeStyle = accent; ctx.lineWidth = 6; ctx.strokeRect(8, 8, w - 16, h - 16); }
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    const pad = stripe ? w * 0.14 : w * 0.05;
    let y = h * (lines.length > 1 ? 0.3 : 0.5);
    for (let i = 0; i < lines.length; i++) {
      const l = lines[i];
      ctx.font = `${l.italic ? 'italic ' : ''}${l.weight || 400} ${l.size || 80}px ${l.font || FONT_DISPLAY}`;
      ctx.fillStyle = l.color || fg;
      if (l.spacing) {
        try { ctx.letterSpacing = `${l.spacing}px`; } catch (e) {}
      }
      ctx.fillText(l.text, pad, y);
      y += (l.size || 80) * 0.92 + (l.gap || 0);
    }
  });
}

export function makeRoadSign(lines, { bg = '#1f4f9a', fg = '#f7f5ef', border = '#f7f5ef', width = 512, height = 256, font = 72, arrow = false } = {}) {
  return makeCanvasTexture(width, height, (ctx, w, h) => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = border; ctx.lineWidth = 10; ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const arr = arrow ? 70 : 0;
    if (!Array.isArray(lines)) lines = [lines];
    const lh = (h * 0.8) / lines.length;
    lines.forEach((line, i) => {
      ctx.font = `${font}px ${FONT_UI}`;
      let size = font;
      while (ctx.measureText(line).width > w - 70 - arr && size > 20) { size -= 2; ctx.font = `700 ${size}px ${FONT_UI}`; }
      ctx.fillText(line, w / 2 - arr / 2, h * 0.1 + lh * (i + 0.5));
    });
    if (arrow) {
      ctx.beginPath(); ctx.moveTo(w - 72, 34); ctx.lineTo(w - 30, h / 2); ctx.lineTo(w - 72, h - 34);
      ctx.lineTo(w - 72, h / 2 + 24); ctx.lineTo(w - 108, h / 2 + 24); ctx.lineTo(w - 108, h / 2 - 24); ctx.lineTo(w - 72, h / 2 - 24);
      ctx.closePath(); ctx.fill();
    }
  });
}

export function makeScreenTexture() {
  return makeCanvasTexture(1024, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#0b2a6f'); g.addColorStop(0.45, '#7a3fb8'); g.addColorStop(0.75, '#ff7a45'); g.addColorStop(1, '#ffd166');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    // stylised sun + hills
    ctx.fillStyle = 'rgba(255,240,190,0.9)'; ctx.beginPath(); ctx.arc(w * 0.72, h * 0.62, 130, 0, 6.3); ctx.fill();
    ctx.fillStyle = 'rgba(20,12,50,0.55)';
    ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(0, h * 0.78); ctx.quadraticCurveTo(w * 0.2, h * 0.5, w * 0.45, h * 0.76);
    ctx.quadraticCurveTo(w * 0.65, h * 0.92, w, h * 0.66); ctx.lineTo(w, h); ctx.fill();
    ctx.textAlign = 'left'; ctx.fillStyle = '#ffffff';
    ctx.font = `900 92px ${FONT_DISPLAY}`;
    ctx.fillText('DRIVING HORIZONS', 46, 110);
    ctx.font = `900 170px ${FONT_DISPLAY}`;
    ctx.fillStyle = '#ffe08a'; ctx.fillText('FRANCE', 42, 270);
    ctx.font = `700 34px ${FONT_UI}`; ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.fillText('FESTIVAL DE LA LUMIÈRE  ·  LIVE NOW', 48, 330);
    // tricolor bar
    ctx.fillStyle = '#1d4ed8'; ctx.fillRect(46, 360, 60, 18);
    ctx.fillStyle = '#f4f1e8'; ctx.fillRect(106, 360, 60, 18);
    ctx.fillStyle = '#e63946'; ctx.fillRect(166, 360, 60, 18);
  });
}

export function makeBuntingTexture(colors) {
  return makeCanvasTexture(64, 64, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = colors; ctx.beginPath(); ctx.moveTo(4, 4); ctx.lineTo(w - 4, 4); ctx.lineTo(w / 2, h - 2); ctx.closePath(); ctx.fill();
  });
}
