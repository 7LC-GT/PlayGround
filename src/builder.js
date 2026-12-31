import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Batches simple primitives by material so hundreds of architectural parts
// collapse into a handful of draw calls.
export class Builder {
  constructor() {
    this.buckets = new Map();
    this.stack = [new THREE.Matrix4()];
  }
  get current() { return this.stack[this.stack.length - 1]; }
  push(x, y, z, ry = 0, rx = 0, rz = 0) {
    const m = new THREE.Matrix4().compose(
      new THREE.Vector3(x, y, z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')),
      new THREE.Vector3(1, 1, 1),
    );
    this.stack.push(this.current.clone().multiply(m));
    return this;
  }
  pop() { this.stack.pop(); return this; }
  add(key, geo, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    let g = geo.index ? geo.toNonIndexed() : geo.clone();
    for (const name of Object.keys(g.attributes)) {
      if (!['position', 'normal', 'uv'].includes(name)) g.deleteAttribute(name);
    }
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    const m = new THREE.Matrix4().compose(
      new THREE.Vector3(x, y, z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')),
      new THREE.Vector3(1, 1, 1),
    );
    g.applyMatrix4(m);
    g.applyMatrix4(this.current);
    let arr = this.buckets.get(key);
    if (!arr) { arr = []; this.buckets.set(key, arr); }
    arr.push(g);
    geo.dispose();
    return this;
  }
  box(key, w, h, d, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    return this.add(key, new THREE.BoxGeometry(w, h, d), x, y, z, rx, ry, rz);
  }
  cyl(key, rTop, rBot, h, seg, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    return this.add(key, new THREE.CylinderGeometry(rTop, rBot, h, seg), x, y, z, rx, ry, rz);
  }
  cone(key, r, h, seg, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    return this.add(key, new THREE.ConeGeometry(r, h, seg), x, y, z, rx, ry, rz);
  }
  sphere(key, r, ws, hs, x = 0, y = 0, z = 0) {
    return this.add(key, new THREE.SphereGeometry(r, ws, hs), x, y, z);
  }
  build(scene, materials, { cast = true, receive = true, maxAnisotropy = 8 } = {}) {
    const meshes = [];
    for (const [key, geos] of this.buckets) {
      if (!geos.length) continue;
      const merged = geos.length === 1 ? geos[0] : mergeGeometries(geos, false);
      if (!merged) { console.warn('merge failed', key); continue; }
      const mat = materials[key];
      if (!mat) { console.warn('missing material', key); continue; }
      const mesh = new THREE.Mesh(merged, mat);
      mesh.castShadow = cast && !['glass', 'glassLit', 'lampGlow', 'water'].includes(key);
      mesh.receiveShadow = receive;
      mesh.matrixAutoUpdate = false;
      scene.add(mesh);
      meshes.push(mesh);
      if (geos.length > 1) geos.forEach((g) => g.dispose());
    }
    this.buckets.clear();
    return meshes;
  }
}

// Triangular prism gable with ridge running along X.
export function gableGeo(w, d, h) {
  const shape = new THREE.Shape();
  shape.moveTo(-d / 2, 0); shape.lineTo(d / 2, 0); shape.lineTo(0, h); shape.closePath();
  const g = new THREE.ExtrudeGeometry(shape, { depth: w, bevelEnabled: false });
  g.translate(0, 0, -w / 2);
  g.rotateY(Math.PI / 2);
  return g;
}

export function pedimentGeo(w, h, depth) {
  const shape = new THREE.Shape();
  shape.moveTo(-w / 2, 0); shape.lineTo(w / 2, 0); shape.lineTo(0, h); shape.closePath();
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false });
  g.translate(0, 0, -depth / 2);
  return g;
}

// Gable roof: triangular infill + two overhanging slabs.
export function roofGable(b, roofKey, wallKey, w, d, cx, eaveY, cz, roofH, overhang = 0.55) {
  b.add(wallKey, gableGeo(w, d, roofH), cx, eaveY, cz);
  const run = d / 2 + overhang;
  const len = Math.hypot(run, roofH) + 0.15;
  const ang = Math.atan2(roofH, run);
  for (const s of [1, -1]) {
    b.box(roofKey, w + overhang * 2, 0.16, len, cx, eaveY + roofH / 2 + 0.02, cz + s * (d / 4 + overhang / 2), s * ang, 0, 0);
  }
  // ridge cap
  b.box(roofKey, w + overhang * 2 + 0.1, 0.16, 0.3, cx, eaveY + roofH + 0.08, cz);
}

// Pushes a local transform, runs fn, pops.
export function local(b, x, y, z, ry, fn) {
  b.push(x, y, z, ry);
  fn();
  b.pop();
}
