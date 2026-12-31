import * as THREE from 'three';

export const HALF_WORLD = 2000;
export const WORLD_SIZE = 4000;
export const SUN_DIR = new THREE.Vector3(-0.68, 0.225, 0.56).normalize();
export const FESTIVAL_CENTER = { x: 22, z: 548 };

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

// ---------------------------------------------------------------------------
// Noise
// ---------------------------------------------------------------------------
export function hash2(x, y) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}
export function noise2(x, y) {
  const ix = Math.floor(x), iy = Math.floor(y);
  const fx = x - ix, fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy), b = hash2(ix + 1, iy), c = hash2(ix, iy + 1), d = hash2(ix + 1, iy + 1);
  return lerp(lerp(a, b, ux), lerp(c, d, ux), uy);
}
export function fbm(x, y, oct = 4) {
  let v = 0, a = 0.5, f = 1, n = 0;
  for (let i = 0; i < oct; i++) {
    v += a * noise2(x * f, y * f);
    n += a; a *= 0.5; f *= 2.03;
  }
  return v / n;
}
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------------------------------------------------------------------------
// Terrain height field
// ---------------------------------------------------------------------------
const PEAKS = [
  { x: 900, z: -1250, h: 95, r: 270 },
  { x: 1540, z: -1480, h: 310, r: 520 },
  { x: 1820, z: -820, h: 235, r: 430 },
  { x: 1180, z: -1820, h: 270, r: 560 },
  { x: 420, z: -1500, h: 155, r: 380 },
  { x: -180, z: -1730, h: 85, r: 430 },
  { x: 1730, z: -260, h: 80, r: 310 },
  { x: -1180, z: 960, h: 46, r: 330 },
];

export function heightAt(x, z) {
  let h = 2.4 + fbm(x * 0.0021 + 11.3, z * 0.0021 + 4.7, 4) * 4.2 + fbm(x * 0.009 + 3.1, z * 0.009 + 9.2, 2) * 0.7;

  // Foothills around the Alps
  const ad = Math.sqrt(((x - 1130) / 980) ** 2 + ((z + 1000) / 820) ** 2);
  const af = 1 - smoothstep(0.35, 1.3, ad);
  h += af * (10 + fbm(x * 0.004 + 21, z * 0.004 + 17, 3) * 18);

  // Mountain peaks
  for (const p of PEAKS) {
    const dx = x - p.x, dz = z - p.z;
    const d2 = (dx * dx + dz * dz) / (p.r * p.r);
    if (d2 < 9) {
      const ridge = 0.78 + 0.30 * fbm(x * 0.005 + p.x * 0.01, z * 0.005 + p.z * 0.01, 3);
      h += p.h * Math.exp(-d2 * 1.6) * ridge;
    }
  }

  // Mediterranean coast: south-east corner dips below sea level
  const coastMask = smoothstep(430, 780, x);
  if (coastMask > 0) {
    const coastStart = 1215 + Math.sin(x * 0.0017 + 1.2) * 55 + Math.sin(x * 0.0061) * 12;
    const t = smoothstep(coastStart, coastStart + 150, z) * coastMask;
    h = h * (1 - t) - 15 * t;
  }
  // Eastern sea edge
  const eastT = smoothstep(1760, 1980, x) * smoothstep(180, 520, z);
  h = h * (1 - eastT) - 10 * eastT;
  return h;
}

// ---------------------------------------------------------------------------
// Regions
// ---------------------------------------------------------------------------
export const REGIONS = {
  provence: { id: 'provence', name: 'PROVENCE', sub: 'Lavande & Soleil', accent: '#b79bff' },
  alpes: { id: 'alpes', name: 'ALPES', sub: 'Cols & Sommets', accent: '#9ed7ff' },
  cote: { id: 'cote', name: "CÔTE D'AZUR", sub: 'Bleu Azur', accent: '#5fe0e6' },
  paris: { id: 'paris', name: 'PARIS', sub: 'Lumières & Grands Boulevards', accent: '#ffd27a' },
  loire: { id: 'loire', name: 'VAL DE LOIRE', sub: 'Châteaux & Vignobles', accent: '#ffb36b' },
};
export function regionAt(x, z) {
  if (x > 560 && z > 800) return REGIONS.cote;
  if (x > 470 && z < -380) return REGIONS.alpes;
  if (x < -450 && z < -560) return REGIONS.paris;
  if (x < -360) return REGIONS.loire;
  return REGIONS.provence;
}

// ---------------------------------------------------------------------------
// Road network
// ---------------------------------------------------------------------------
export const ROAD_POINTS = {
  main: [
    [120, 560], [-90, 650], [-350, 630], [-650, 520], [-900, 340],
    [-1130, 20], [-1280, -360], [-1120, -720], [-820, -890], [-420, -960],
    [40, -860], [420, -720], [720, -620], [980, -430], [1180, -80],
    [1220, 320], [1120, 650], [900, 900], [560, 1000], [470, 790], [320, 620],
  ],
  alps: [
    [720, -620], [770, -800], [880, -960], [1000, -1080], [1120, -1190],
    [1280, -1260], [1430, -1220], [1520, -1100], [1540, -940], [1460, -780],
    [1340, -660], [1210, -560], [1060, -490], [980, -430],
  ],
  coast: [
    [1220, 320], [1350, 470], [1460, 680], [1500, 880], [1420, 1040],
    [1260, 1130], [1080, 1140], [950, 1060], [900, 900],
  ],
};

const ROAD_WIDTH = 9.8;
const GRID_N = 340;
const GRID_CELL = WORLD_SIZE / GRID_N;

function makeRoad(id, pts, closed, yOff) {
  const vecs = pts.map(([x, z]) => new THREE.Vector3(x, 0, z));
  const curve = new THREE.CatmullRomCurve3(vecs, closed, 'centripetal', 0.5);
  curve.arcLengthDivisions = closed ? 2400 : 1000;
  const length = curve.getLength();
  const n = Math.max(24, Math.ceil(length / 3.2));
  const samples = [];
  for (let i = 0; i < n; i++) {
    const u = i / n;
    const p = curve.getPointAt(u);
    const t = curve.getTangentAt(u);
    samples.push({ u, x: p.x, z: p.z, y: heightAt(p.x, p.z), tx: t.x, tz: t.z, lx: t.z, lz: -t.x });
  }
  return { id, curve, closed, length, samples, n, width: ROAD_WIDTH, yOff, uStart: 0, uEnd: 1 };
}

export function sampleRoad(road, u, lateral = 0) {
  let uu = u;
  if (road.closed) uu = ((u % 1) + 1) % 1;
  else uu = clamp(u, 0, 1);
  const p = road.curve.getPointAt(uu);
  const t = road.curve.getTangentAt(uu);
  if (!road.closed && (u < 0 || u > 1)) {
    const over = (u < 0 ? u : u - 1) * road.length;
    p.x += t.x * over; p.z += t.z * over;
  }
  const lx = t.z, lz = -t.x;
  const x = p.x + lx * lateral, z = p.z + lz * lateral;
  return { x, z, y: heightAt(x, z), tx: t.x, tz: t.z, yaw: Math.atan2(t.x, t.z) };
}

export function nearestU(road, x, z) {
  let best = 0, bd = Infinity;
  const n = 900;
  for (let i = 0; i < n; i++) {
    const u = road.closed ? i / n : i / (n - 1);
    const p = road.curve.getPointAt(u);
    const d = (p.x - x) ** 2 + (p.z - z) ** 2;
    if (d < bd) { bd = d; best = u; }
  }
  return best;
}

export function buildRoadNetwork() {
  const main = makeRoad('main', ROAD_POINTS.main, true, 0.1);
  const alps = makeRoad('alps', ROAD_POINTS.alps, false, 0.108);
  const coast = makeRoad('coast', ROAD_POINTS.coast, false, 0.116);
  const roads = { main, alps, coast, list: [main, alps, coast] };

  // Flatten road samples into a lookup list
  const samples = [];
  for (const road of roads.list) {
    for (const s of road.samples) samples.push({ ...s, road });
  }
  const grid = new Int32Array(GRID_N * GRID_N).fill(-1);
  const gdist = new Float32Array(GRID_N * GRID_N).fill(1e9);
  const R = 2; // stamp radius in cells (~23.5m)

  for (let si = 0; si < samples.length; si++) {
    const s = samples[si];
    const cx = Math.floor((s.x + HALF_WORLD) / GRID_CELL);
    const cz = Math.floor((s.z + HALF_WORLD) / GRID_CELL);
    for (let ox = -R; ox <= R; ox++) {
      for (let oz = -R; oz <= R; oz++) {
        const gx = cx + ox, gz = cz + oz;
        if (gx < 0 || gz < 0 || gx >= GRID_N || gz >= GRID_N) continue;
        const wx = -HALF_WORLD + (gx + 0.5) * GRID_CELL;
        const wz = -HALF_WORLD + (gz + 0.5) * GRID_CELL;
        const d2 = (wx - s.x) ** 2 + (wz - s.z) ** 2;
        const idx = gx + gz * GRID_N;
        if (d2 < gdist[idx]) { gdist[idx] = d2; grid[idx] = si; }
      }
    }
  }

  function nearestRoad(x, z) {
    const gx = Math.floor((x + HALF_WORLD) / GRID_CELL);
    const gz = Math.floor((z + HALF_WORLD) / GRID_CELL);
    if (gx < 0 || gz < 0 || gx >= GRID_N || gz >= GRID_N) return null;
    const si = grid[gx + gz * GRID_N];
    if (si < 0) return null;
    const s = samples[si];
    return { sample: s, dist: Math.hypot(x - s.x, z - s.z) };
  }
  function roadDistance(x, z) {
    const nr = nearestRoad(x, z);
    return nr ? nr.dist : 999;
  }

  roads.samples = samples;
  roads.nearestRoad = nearestRoad;
  roads.roadDistance = roadDistance;
  roads.grid = grid;
  // Anchor u values for control points
  roads.mainAnchor = (idx) => nearestU(main, ROAD_POINTS.main[idx][0], ROAD_POINTS.main[idx][1]);
  roads.alpsAnchor = (idx) => nearestU(alps, ROAD_POINTS.alps[idx][0], ROAD_POINTS.alps[idx][1]);
  roads.coastAnchor = (idx) => nearestU(coast, ROAD_POINTS.coast[idx][0], ROAD_POINTS.coast[idx][1]);
  return roads;
}
