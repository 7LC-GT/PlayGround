import { FIELDS, PATCHES, WORLD } from './config.js';
import { clamp, lerp, smoothstep, fbm, valueNoise } from './utils.js';

// Natural, un-flattened valley floor and mountain slopes.
export function naturalHeight(x, z) {
  // Gentle Provençal rolling hills
  let h = 4.2 * Math.sin(x * 0.0041 + 1.3) * Math.cos(z * 0.0037 - 0.5)
        + 2.8 * Math.sin((x + z) * 0.0029 + 0.7)
        + (fbm(x * 0.0042 + 11.3, z * 0.0042 + 4.7, 4) - 0.5) * 11;

  // Mont Ventoux massif to the north
  const n = smoothstep(300, 1180, -z);
  h += Math.pow(n, 1.65) * 108 + n * 28 * (fbm(x * 0.0026 + 3.1, z * 0.0026 + 8.2, 4) - 0.25);
  // Southern hills
  const s = smoothstep(560, 1250, z);
  h += s * s * 74 + s * 16 * fbm(x * 0.003 + 2, z * 0.003, 3);
  // East / west ridges frame the valley
  const w = smoothstep(690, 1280, Math.abs(x));
  h += w * w * 64 + w * 18 * fbm(x * 0.003 + 7, z * 0.003 + 3, 3);
  // Raise the far north-western shoulder around the château
  h += smoothstep(-140, -520, z) * smoothstep(-120, -420, x) * -4;
  return h + 1.0;
}

FIELDS.forEach((f) => { f.base = naturalHeight(f.x, f.z); });

export function fieldLocal(f, x, z) {
  const dx = x - f.x, dz = z - f.z;
  const c = Math.cos(f.rot), s = Math.sin(f.rot);
  return { u: dx * c + dz * s, v: -dx * s + dz * c };
}

function flatPad(h, x, z, cx, cz, radius, blend, target) {
  const d = Math.hypot(x - cx, z - cz);
  const w = 1 - smoothstep(radius, radius + blend, d);
  return lerp(h, target, w);
}

const padTargets = {
  hub: 0.6,
  village: naturalHeight(WORLD.village.x, WORLD.village.z - 8),
  chateau: naturalHeight(WORLD.chateau.x - 10, WORLD.chateau.z + 6),
  lake: -4.2,
};

export function terrainHeight(x, z) {
  let h = naturalHeight(x, z);

  // Flatten festival bowl, village square and château terrace
  h = flatPad(h, x, z, WORLD.hub.x, WORLD.hub.z, 150, 110, padTargets.hub);
  h = flatPad(h, x, z, WORLD.village.x, WORLD.village.z, WORLD.village.radius * 0.72, 85, padTargets.village);
  h = flatPad(h, x, z, WORLD.chateau.x, WORLD.chateau.z, 46, 55, padTargets.chateau);

  // Flatten crop fields with a soft margin
  for (const f of FIELDS) {
    const { u, v } = fieldLocal(f, x, z);
    const du = Math.abs(u) - f.w / 2, dv = Math.abs(v) - f.d / 2;
    const edge = Math.max(du, dv);
    if (edge < 26) {
      const w = 1 - smoothstep(0, 26, edge);
      const tilt = u * 0.008 * Math.sin(f.rot) + v * 0.004 * Math.sin(f.rot + 1.2);
      h = lerp(h, f.base + 0.25 + tilt, w);
    }
  }

  // Lake basin
  const ld = Math.hypot(x - WORLD.lake.x, z - WORLD.lake.z);
  if (ld < WORLD.lake.radius + 42) {
    const w = 1 - smoothstep(WORLD.lake.radius - 8, WORLD.lake.radius + 38, ld);
    h = lerp(h, -4.2 + smoothstep(WORLD.lake.radius - 18, WORLD.lake.radius + 24, ld) * 2.2, w);
  }
  return h;
}

export function terrainNormal(x, z, eps = 1.2) {
  const hx = terrainHeight(x + eps, z) - terrainHeight(x - eps, z);
  const hz = terrainHeight(x, z + eps) - terrainHeight(x, z - eps);
  const nx = -hx, ny = 2 * eps, nz = -hz;
  const l = Math.hypot(nx, ny, nz);
  return { x: nx / l, y: ny / l, z: nz / l };
}

// Surface type used by physics + tyre effects.
export function surfaceAt(x, z) {
  const ld = Math.hypot(x - WORLD.lake.x, z - WORLD.lake.z);
  if (ld < WORLD.lake.radius - 2) return { type: 'water', grip: 0.6, drag: 2.6, rough: 1.4, accel: 0.72 };
  for (const f of FIELDS) {
    const { u, v } = fieldLocal(f, x, z);
    if (Math.abs(u) <= f.w / 2 + 2 && Math.abs(v) <= f.d / 2 + 2) {
      if (f.type === 'lavender') return { type: 'lavender', grip: 0.88, drag: 0.55, rough: 1.0, accel: 0.95 };
      if (f.type === 'vineyard') return { type: 'vineyard', grip: 0.84, drag: 0.7, rough: 1.4, accel: 0.92 };
      return { type: 'field', grip: 0.84, drag: 0.65, rough: 1.2, accel: 0.92 };
    }
  }
  // Dry grass / scrub off-road
  return { type: 'grass', grip: 0.82, drag: 0.75, rough: 0.9, accel: 0.9 };
}

export function regionAt(x, z) {
  for (const r of WORLD_REGIONS) {
    if (Math.hypot(x - r.x, z - r.z) < r.r) return r.name;
  }
  return 'Vallée de Lumière';
}

// Imported lazily to avoid circular init problems with terrain heights above.
import { REGION_NAMES as WORLD_REGIONS } from './config.js';

export function patchAt(x, z) {
  for (const p of PATCHES) {
    const dx = x - p.x, dz = z - p.z;
    const c = Math.cos(p.rot), s = Math.sin(p.rot);
    const u = dx * c + dz * s, v = -dx * s + dz * c;
    if (Math.abs(u) < p.w / 2 && Math.abs(v) < p.d / 2) return p;
  }
  return null;
}
