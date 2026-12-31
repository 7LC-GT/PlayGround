import * as THREE from 'three';
import { fbm, smoothstep, mulberry32, clamp } from './utils.js';

function createRange({ centerX, centerZ, width, depth, maxHeight, seed, rotY = 0, snow = 0.62, cols = 84, rows = 14 }) {
  const rng = mulberry32(seed);
  const geo = new THREE.PlaneGeometry(width, depth, cols, rows);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const c = new THREE.Color();
  const cBase = new THREE.Color(0x3a4b55), cMid = new THREE.Color(0x56606c), cRock = new THREE.Color(0x7f7c87), cSnow = new THREE.Color(0xf0f4ff);
  const off = seed * 13.7;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    // normalized across width and from front (0) to back (1)
    const u = x / (width / 2);
    let v = 0.5 - z / depth; // PlaneGeometry -z is "back" after rotation; front z=+depth/2 => v=0
    const edge = Math.pow(Math.max(0, 1 - u * u), 0.55);
    const frontFade = smoothstep(0.02, 0.42, v);
    const backFade = 1 - smoothstep(0.86, 1.0, v) * 0.25;
    const ridge = fbm(x * 0.0016 + off, 3.7, 5, 2.05, 0.52);
    const detail = fbm(x * 0.006 + off, v * 2.2 + 8.3, 4);
    const peakShape = Math.pow(clamp(ridge * 1.25 + detail * 0.22 - 0.22, 0, 1), 1.25);
    const rangeEnvelope = 0.55 + 0.45 * fbm(x * 0.0009 + off * 2.1, 0.9, 3);
    let h = -18 + maxHeight * edge * rangeEnvelope * frontFade * backFade * (0.25 + peakShape * 1.35);
    // rugged variations
    h += (fbm(x * 0.011 + off, v * 6 + 2, 3) - 0.5) * 36 * edge * frontFade;
    pos.setY(i, h);
    const hn = clamp(h / maxHeight, 0, 1.2);
    c.copy(cBase).lerp(cMid, smoothstep(0.1, 0.45, hn));
    c.lerp(cRock, smoothstep(0.38, 0.7, hn));
    if (hn > snow) c.lerp(cSnow, smoothstep(snow, snow + 0.16, hn) * (0.65 + 0.35 * detail));
    // warm sun-kissed rock tint on high faces
    c.lerp(new THREE.Color(0xb7a18e), smoothstep(0.3, 0.8, hn) * 0.16);
    colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1.0, metalness: 0.0, flatShading: true, envMapIntensity: 0.35 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(centerX, 0, centerZ);
  mesh.rotation.y = rotY;
  mesh.matrixAutoUpdate = false;
  mesh.updateMatrix();
  return mesh;
}

export function buildMountains(world) {
  const group = new THREE.Group();
  // The Alps / Mont Ventoux massif to the north — hero backdrop
  group.add(createRange({ centerX: -100, centerZ: -1960, width: 5600, depth: 1150, maxHeight: 720, seed: 3, snow: 0.58, cols: 110, rows: 18 }));
  group.add(createRange({ centerX: 450, centerZ: -1780, width: 3200, depth: 800, maxHeight: 470, seed: 8, snow: 0.68, cols: 70, rows: 12 }));
  // Eastern and western ridges
  group.add(createRange({ centerX: -2080, centerZ: -100, width: 3100, depth: 950, maxHeight: 460, seed: 14, rotY: Math.PI / 2, snow: 0.7 }));
  group.add(createRange({ centerX: 2120, centerZ: 100, width: 3100, depth: 950, maxHeight: 430, seed: 21, rotY: -Math.PI / 2, snow: 0.72 }));
  // Soft southern hills
  group.add(createRange({ centerX: 0, centerZ: 2100, width: 4600, depth: 950, maxHeight: 300, seed: 27, rotY: Math.PI, snow: 0.95 }));
  world.scene.add(group);
  world.mountains = group;
}
