import { EVENTS } from './config.js';
import { clamp, lerp, angleDiff } from './utils.js';

// Sample a position + heading on a route at arc distance `cum` with lateral offset (+ = left).
export function sampleRoute(route, cum, lateral = 0) {
  const L = route.length;
  let c = cum;
  if (route.closed) c = ((cum % L) + L) % L;
  else c = clamp(cum, 0, L);
  // find index via binary search on cumulative distances
  const arr = route.cum;
  let lo = 0, hi = route.count - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (arr[mid] <= c) lo = mid; else hi = mid - 1;
  }
  const i = lo;
  const i2 = route.closed ? (i + 1) % route.count : Math.min(route.count - 1, i + 1);
  let segLen = route.closed && i2 === 0 ? route.length - arr[i] : arr[i2] - arr[i];
  if (!route.closed && i === route.count - 1) segLen = 1;
  const f = segLen > 0.001 ? clamp((c - arr[i]) / segLen, 0, 1.4) : 0;
  const p1 = route.points[i], p2 = route.points[i2];
  let tx = lerp(route.tx[i], route.tx[i2], Math.min(f, 1));
  let tz = lerp(route.tz[i], route.tz[i2], Math.min(f, 1));
  const tl = Math.hypot(tx, tz) || 1; tx /= tl; tz /= tl;
  const lx = tz, lz = -tx;
  const along = Math.max(0, c - arr[i]);
  return {
    x: p1.x + tx * along + lx * lateral,
    z: p1.z + tz * along + lz * lateral,
    heading: Math.atan2(tx, tz),
    tx, tz, lx, lz,
  };
}

export function forwardDelta(cum, startCum, L, closed) {
  if (closed) return ((cum - startCum) % L + L) % L;
  return cum - startCum;
}

function makePath(route, startIdx, endIdx, mode) {
  // mode: 'loop' (full closed circuit), 'slice' (start..end forward), 'open' (start..end on open route)
  const n = route.count;
  const idxs = [];
  if (mode === 'loop') {
    for (let k = 0; k < n; k++) idxs.push((startIdx + k) % n);
  } else {
    let k = startIdx;
    idxs.push(k);
    let guard = 0;
    while (k !== endIdx && guard++ < n + 2) {
      k = route.closed ? (k + 1) % n : Math.min(n - 1, k + 1);
      idxs.push(k);
      if (!route.closed && k === n - 1) break;
    }
  }
  const pts = idxs.map((i) => ({ x: route.points[i].x, z: route.points[i].z, idx: i }));
  const s = [0];
  for (let i = 1; i < pts.length; i++) s.push(s[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z));
  let pathLen = s[s.length - 1];
  const closed = mode === 'loop';
  if (closed) pathLen += Math.hypot(pts[0].x - pts[pts.length - 1].x, pts[0].z - pts[pts.length - 1].z);
  // headings
  const m = pts.length;
  for (let i = 0; i < m; i++) {
    const a = closed ? (i - 1 + m) % m : Math.max(0, i - 1);
    const b = closed ? (i + 1) % m : Math.min(m - 1, i + 1);
    let dx = pts[b].x - pts[a].x, dz = pts[b].z - pts[a].z;
    const l = Math.hypot(dx, dz) || 1;
    pts[i].tx = dx / l; pts[i].tz = dz / l; pts[i].lx = dz / l; pts[i].lz = -dx / l;
    pts[i].heading = Math.atan2(pts[i].tx, pts[i].tz);
  }
  return { pts, s, pathLen, closed, mode };
}

export function samplePath(path, dist, lateral = 0) {
  const { pts, s, pathLen, closed } = path;
  let d = dist;
  if (closed) d = ((d % pathLen) + pathLen) % pathLen;
  else d = clamp(d, 0, pathLen - 0.0001);
  const m = pts.length;
  // binary search greatest i with s[i] <= d
  let lo = 0, hi = m - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (s[mid] <= d) lo = mid; else hi = mid - 1;
  }
  const i = lo;
  const i2 = closed ? (i + 1) % m : Math.min(m - 1, i + 1);
  let seg = closed && i2 === 0 ? pathLen - s[i] : s[i2] - s[i];
  if (seg < 0.0001) seg = 0.0001;
  const f = clamp((d - s[i]) / seg, 0, 1.2);
  const p1 = pts[i], p2 = pts[i2];
  const x = lerp(p1.x, p2.x, Math.min(f, 1)), z = lerp(p1.z, p2.z, Math.min(f, 1));
  let tx = lerp(p1.tx, p2.tx, Math.min(f, 1)), tz = lerp(p1.tz, p2.tz, Math.min(f, 1));
  const tl = Math.hypot(tx, tz) || 1; tx /= tl; tz /= tl;
  const lx = tz, lz = -tx;
  return { x: x + lx * lateral, z: z + lz * lateral, heading: Math.atan2(tx, tz), tx, tz, lx, lz };
}

function computeSpeedProfile(path, { vMax = 40, aLat = 8.2, aBrake = 11.0 }) {
  const { pts, s, pathLen, closed } = path;
  const m = pts.length;
  const v = new Float32Array(m);
  for (let i = 0; i < m; i++) {
    const im = closed ? (i - 1 + m) % m : Math.max(0, i - 1);
    const ip = closed ? (i + 1) % m : Math.min(m - 1, i + 1);
    const ds = Math.hypot(pts[ip].x - pts[im].x, pts[ip].z - pts[im].z);
    const dh = Math.abs(angleDiff(pts[im].heading, pts[ip].heading));
    const curv = ds > 0.1 ? dh / ds : 0;
    v[i] = Math.min(vMax, Math.sqrt(aLat / Math.max(curv, 0.0005)));
  }
  // smooth speed limits slightly
  const sm = new Float32Array(m);
  for (let i = 0; i < m; i++) {
    const a = closed ? (i - 1 + m) % m : Math.max(0, i - 1);
    const b = closed ? (i + 1) % m : Math.min(m - 1, i + 1);
    sm[i] = Math.min(v[i], (v[a] + v[i] * 2 + v[b]) / 4 + 0.15);
  }
  v.set(sm);
  const passes = closed ? 3 : 1;
  for (let pass = 0; pass < passes; pass++) {
    for (let i = m - 2; i >= 0; i--) {
      const ds = Math.max(0.5, s[i + 1] - s[i]);
      v[i] = Math.min(v[i], Math.sqrt(v[i + 1] * v[i + 1] + 2 * aBrake * ds));
    }
    if (closed) {
      const ds = Math.max(0.5, pathLen - s[m - 1]);
      v[m - 1] = Math.min(v[m - 1], Math.sqrt(v[0] * v[0] + 2 * aBrake * ds));
    }
  }
  return v;
}

export function prepareEvents(world) {
  const data = {};
  for (const ev of EVENTS) {
    const route = world.routes[ev.route];
    const sInfo = world.nearestOnRoute(ev.route, ev.startAnchor[0], ev.startAnchor[1]);
    let eInfo = null;
    if (ev.endAnchor) eInfo = world.nearestOnRoute(ev.route, ev.endAnchor[0], ev.endAnchor[1]);
    let path; let endCum = null;
    if (ev.type === 'circuit') {
      path = makePath(route, sInfo.idx, null, 'loop');
      endCum = sInfo.cum;
    } else if (ev.type === 'drift') {
      path = makePath(route, sInfo.idx, eInfo.idx, route.closed ? 'slice' : 'open');
      endCum = eInfo.cum;
    } else if (ev.route === 'hill') {
      path = makePath(route, sInfo.idx, eInfo.idx, 'open');
      endCum = eInfo.cum;
    } else {
      // sprint / speed on the closed grand loop
      path = makePath(route, sInfo.idx, eInfo.idx, route.closed ? 'slice' : 'open');
      endCum = eInfo.cum;
    }
    const closed = route.closed;
    // signed forward distance from startCum to endCum
    let sliceLen;
    if (ev.type === 'circuit') sliceLen = route.length;
    else if (closed) sliceLen = forwardDelta(endCum, sInfo.cum, route.length, true);
    else sliceLen = endCum - sInfo.cum;
    const laps = ev.type === 'circuit' ? (ev.laps || 2) : 1;
    const totalLen = sliceLen * laps;

    // AI path covers total race distance: loop for circuit, slice for sprint
    const aiPath = ev.type === 'circuit' ? path : makePath(route, sInfo.idx, eInfo.idx, route.closed ? 'slice' : 'open');
    const vMax = ev.type === 'circuit' ? 38.5 : 41.0;
    const speedProfile = ev.rivals > 0 ? computeSpeedProfile(aiPath, { vMax, aLat: 8.4, aBrake: 11.5 }) : null;

    data[ev.id] = {
      event: ev, route, startInfo: sInfo, endInfo: eInfo, path, aiPath, speedProfile,
      startCum: sInfo.cum, endCum, sliceLen, laps, totalLen, routeClosed: closed,
      driftLen: path.pathLen, pathLen: path.pathLen,
    };
  }
  return data;
}

// AI corner-speed lookup at race distance `dist`.
export function aiSpeedAt(ed, dist) {
  const { aiPath, speedProfile } = ed;
  if (!speedProfile) return 35;
  const m = aiPath.pts.length;
  let d = dist;
  if (aiPath.closed) d = ((d % aiPath.pathLen) + aiPath.pathLen) % aiPath.pathLen;
  else d = clamp(d, 0, aiPath.pathLen - 0.001);
  let lo = 0, hi = m - 1;
  while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (aiPath.s[mid] <= d) lo = mid; else hi = mid - 1; }
  // look slightly ahead to brake in time
  const j = aiPath.closed ? (lo + 1) % m : Math.min(m - 1, lo + 1);
  return Math.min(speedProfile[lo], speedProfile[j]);
}
