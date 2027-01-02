// 2013 Kestrel R — aero kit, rear wing and lighting signature.
// The body kit is authored in the same metre-scale, +Z-forward space as the
// normalised Kestrel shell, so it lines up on every car that shares the model.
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

function buildMerged(parts, material, name, cast) {
  if (!parts.length) return null;
  const geos = [];
  for (const p of parts) {
    let g = p.geo.index ? p.geo.toNonIndexed() : p.geo;
    if (g !== p.geo) p.geo.dispose();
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

export function addKestrelBodyKit(body, mats, opts = {}) {
  // Software rasterisers are vertex-bound on the dense rounded-box kit. One
  // corner segment keeps the same wing, splitter, skirts and diffuser with
  // their bevel silhouette at ~13k -> ~2.7k triangles.
  // Low-spec keeps the exact aero parts and placement but uses crisp boxes
  // instead of bevelled rounded boxes (rounded corners alone were ~2.7k tris).
  const segLimit = opts.lowSpec ? 0 : Infinity;
  const R = (w, h, d, r = 0.02, seg = 3) => (
    opts.lowSpec ? new THREE.BoxGeometry(w, h, d) : roundedBox(w, h, d, r, Math.min(seg, segLimit))
  );
  const carbon = [], accent = [], tail = [];

  // ---- Rear wing: swan-neck pylons, main plane, gurney flap, endplates ----
  // Pylons rise from the rear deck to the underside of the wing.
  for (const s of [-1, 1]) {
    carbon.push({ geo: R(0.06, 0.36, 0.17, 0.018, 3), x: s * 0.47, y: 1.055, z: -1.86, rx: -0.58 });
    // Endplates run from below the main plane to above the flap.
    carbon.push({ geo: R(0.045, 0.25, 0.5, 0.018, 3), x: s * 0.965, y: 1.225, z: -2.01, rx: 0.06 });
    // Accent cap on the top edge of each endplate.
    accent.push({ geo: R(0.05, 0.035, 0.46, 0.012, 2), x: s * 0.966, y: 1.36, z: -2.01, rx: 0.06 });
    // Small vertical endplate fences fore and aft.
    carbon.push({ geo: R(0.024, 0.13, 0.2, 0.008, 2), x: s * 0.995, y: 1.16, z: -2.13, rx: 0.1 });
  }
  carbon.push({ geo: R(1.94, 0.05, 0.38, 0.022, 4), x: 0, y: 1.225, z: -1.985, rx: 0.15 });
  carbon.push({ geo: R(1.86, 0.028, 0.13, 0.012, 3), x: 0, y: 1.29, z: -2.17, rx: 0.36 });
  accent.push({ geo: R(1.88, 0.018, 0.036, 0.008, 2), x: 0, y: 1.255, z: -2.168, rx: 0.15 });
  // FIA-style rain light under the wing — also brightens under braking.

  // ---- Front aero: extended splitter and slim end fences ----
  carbon.push({ geo: R(2.02, 0.035, 0.27, 0.014, 4), x: 0, y: 0.074, z: 2.275, rx: -0.02 });
  for (const s of [-1, 1]) {
    carbon.push({ geo: R(0.028, 0.09, 0.28, 0.01, 2), x: s * 0.995, y: 0.115, z: 2.225, rx: -0.02 });
    // Splitter support stays.
    carbon.push({ geo: R(0.018, 0.038, 0.18, 0.006, 2), x: s * 0.72, y: 0.115, z: 2.255 });
  }

  // ---- Side skirts: full-length carbon blades with accent inlays ----
  for (const s of [-1, 1]) {
    carbon.push({ geo: R(0.105, 0.07, 1.82, 0.024, 3), x: s * 1.078, y: 0.072, z: -0.095 });
    accent.push({ geo: R(0.014, 0.026, 1.26, 0.006, 2), x: s * 1.134, y: 0.08, z: -0.095 });
    // End fences ahead of the rear wheels.
    carbon.push({ geo: R(0.125, 0.135, 0.036, 0.012, 2), x: s * 1.075, y: 0.115, z: -1.0 });
    // Winglet behind the front wheel.
    carbon.push({ geo: R(0.1, 0.09, 0.25, 0.014, 2), x: s * 1.07, y: 0.125, z: 0.88, rz: s * -0.1 });
  }

  // ---- Rear diffuser: under-tray, strakes, slim bumper spats ----
  carbon.push({ geo: R(1.62, 0.04, 0.42, 0.018, 3), x: 0, y: 0.066, z: -2.12, rx: 0.05 });
  for (const x of [-0.5, -0.25, 0, 0.25, 0.5]) {
    carbon.push({ geo: R(0.028, 0.115, 0.34, 0.01, 2), x, y: 0.118, z: -2.15, rx: 0.16 });
  }
  for (const s of [-1, 1]) {
    carbon.push({ geo: R(0.042, 0.17, 0.3, 0.016, 2), x: s * 1.065, y: 0.145, z: -2.12, rz: s * 0.04 });
    // Accent sliver on the rear bumper spat.
    accent.push({ geo: R(0.012, 0.03, 0.24, 0.005, 2), x: s * 1.09, y: 0.195, z: -2.12, rz: s * 0.04 });
  }

  // The source shell keeps its unlit lamp lenses; a compact rain light under
  // the wing provides the Kestrel's visible brake / wet-weather signature.
  tail.push({ geo: new THREE.BoxGeometry(0.085, 0.04, 0.04), x: 0, y: 1.145, z: -2.075 });

  const meshes = [
    buildMerged(carbon, mats.carbon, 'Kestrel_Kit_Carbon', true),
    buildMerged(accent, mats.accent, 'Kestrel_Kit_Accent', false),
    buildMerged(tail, mats.tail, 'Kestrel_Kit_RainLight', false),
  ];
  for (const m of meshes) if (m) body.add(m);
  return meshes.filter(Boolean);
}
