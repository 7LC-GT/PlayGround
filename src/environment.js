import * as THREE from 'three';
import {
  WORLD_SIZE, HALF_WORLD, SUN_DIR, heightAt, fbm, smoothstep, clamp, lerp,
  ROAD_POINTS, mulberry32,
} from './terrain.js';

// ---------------------------------------------------------------------------
// Canvas helpers
// ---------------------------------------------------------------------------
export function canvasTexture(w, h, draw, opts = {}) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = opts.linear ? THREE.NoColorSpace : THREE.SRGBColorSpace;
  tex.wrapS = opts.wrapS ?? THREE.RepeatWrapping;
  tex.wrapT = opts.wrapT ?? THREE.RepeatWrapping;
  tex.anisotropy = opts.anisotropy ?? 8;
  tex.needsUpdate = true;
  return tex;
}

// ---------------------------------------------------------------------------
// Sky + image based lighting (HDR environment map)
// ---------------------------------------------------------------------------
const SKY_VERT = /* glsl */`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
}`;

const SKY_FRAG = /* glsl */`
precision highp float;
varying vec3 vDir;
uniform vec3 uSunDir;
uniform float uTime;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) { v += a * vnoise(p); p = m * p + 17.3; a *= 0.5; }
  return v;
}

void main() {
  vec3 d = normalize(vDir);
  float sd = max(dot(d, uSunDir), 0.0);
  float h = d.y;

  vec3 zen = vec3(0.028, 0.085, 0.265);
  vec3 mid = vec3(0.135, 0.30, 0.62);
  vec3 hzCool = vec3(0.56, 0.46, 0.55);
  vec3 hzWarm = vec3(1.60, 0.70, 0.27);
  vec3 horizon = mix(hzCool, hzWarm, pow(sd, 1.7) * 0.95 + 0.08);

  vec3 col = mix(horizon, mid, smoothstep(0.0, 0.17, h));
  col = mix(col, zen, smoothstep(0.10, 0.68, h));
  // warm anti-twilight belt
  col += vec3(0.20, 0.07, 0.08) * exp(-abs(h) * 8.0) * (1.0 - pow(sd, 1.5)) * 0.45;
  // solar scattering
  col += vec3(1.00, 0.45, 0.16) * pow(sd, 8.0) * 0.38;
  col += vec3(1.00, 0.58, 0.26) * pow(sd, 90.0) * 1.5;

  // Clouds — projected on a virtual ceiling with slow wind
  if (h > -0.02) {
    float hy = max(h, 0.0) + 0.085;
    vec2 p = d.xz / hy * 0.36;
    vec2 q = p + vec2(uTime * 0.006, uTime * 0.0022);
    vec2 warp = vec2(fbm(q * 0.7 + vec2(4.2, 1.3)), fbm(q * 0.7 + vec2(8.3, 2.8))) - 0.5;
    float big = fbm(q * 1.1 + warp * 1.4 + vec2(1.7, 9.2));
    float det = fbm(q * 3.6 + warp * 2.2 + big);
    float cover = smoothstep(0.50, 0.74, big * 0.72 + det * 0.28 + 0.045);
    // long high cirrus streaks
    float cirrus = fbm(vec2(q.x * 0.55 + q.y * 0.18, q.y * 2.6 - q.x * 0.1) + warp);
    cover = max(cover, smoothstep(0.55, 0.78, cirrus) * 0.62);
    float fade = smoothstep(0.012, 0.17, h);
    float lit = pow(sd, 1.3);
    vec3 shadeCol = mix(vec3(0.27, 0.24, 0.40), vec3(0.78, 0.44, 0.44), 0.25 + lit * 0.45);
    vec3 sunCol = vec3(1.65, 0.93, 0.55);
    vec3 cloudCol = mix(shadeCol, sunCol, lit * 0.85 + 0.15);
    cloudCol += vec3(1.0, 0.62, 0.30) * pow(sd, 18.0) * 1.1;
    cloudCol *= 0.62 + 0.55 * smoothstep(0.40, 0.85, big);
    col = mix(col, cloudCol, clamp(cover * fade * 0.92, 0.0, 1.0));
  }

  // Sun disc (HDR > 1)
  col += vec3(1.0, 0.84, 0.64) * smoothstep(0.99970, 0.99992, sd) * 30.0;
  // Below horizon: warm sea haze
  col = mix(col, horizon * 0.70, smoothstep(0.0, -0.10, h));
  gl_FragColor = vec4(col, 1.0);
}`;

export function createSky(scene, renderer) {
  const skyGeo = new THREE.SphereGeometry(5200, 48, 24);
  const skyMat = new THREE.ShaderMaterial({
    vertexShader: SKY_VERT, fragmentShader: SKY_FRAG,
    uniforms: { uSunDir: { value: SUN_DIR.clone() }, uTime: { value: 0 } },
    side: THREE.BackSide, depthWrite: false, fog: false,
  });
  const sky = new THREE.Mesh(skyGeo, skyMat);
  sky.frustumCulled = false;
  sky.renderOrder = -10;
  scene.add(sky);

  // HDR environment map generated from the actual procedural sky
  let envTexture = null;
  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    const envSky = new THREE.Mesh(new THREE.SphereGeometry(45, 32, 16), skyMat);
    envSky.renderOrder = -10;
    envScene.add(envSky);
    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(44, 32),
      new THREE.MeshBasicMaterial({ color: 0x85745c })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -1.2;
    envScene.add(ground);
    const sunBlob = new THREE.Mesh(
      new THREE.SphereGeometry(2.4, 12, 8),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(18, 11, 6) })
    );
    sunBlob.position.copy(SUN_DIR).multiplyScalar(38);
    envScene.add(sunBlob);
    const rt = pmrem.fromScene(envScene, 0.035, 0.1, 120);
    envTexture = rt.texture;
    pmrem.dispose();
    envSky.geometry.dispose(); ground.geometry.dispose();
  } catch (e) { console.warn('Environment map generation failed', e); }
  if (envTexture) {
    scene.environment = envTexture;
    scene.environmentIntensity = 0.9;
  }

  // Soft additive glow sprite for the sun
  const glowTex = canvasTexture(256, 256, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, 'rgba(255,238,205,1)');
    g.addColorStop(0.12, 'rgba(255,205,140,0.7)');
    g.addColorStop(0.36, 'rgba(255,160,85,0.2)');
    g.addColorStop(1, 'rgba(255,120,40,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  }, { wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping });
  const sunSprite = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowTex, color: 0xffd9a8, transparent: true, opacity: 0.9,
    blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false,
  }));
  sunSprite.scale.setScalar(1150);
  scene.add(sunSprite);

  scene.fog = new THREE.FogExp2(0xc8a48c, 0.000345);

  const sunLight = new THREE.DirectionalLight(0xffd3a0, 3.6);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(1024, 1024);
  sunLight.shadow.camera.near = 20;
  sunLight.shadow.camera.far = 420;
  const sc = 46;
  sunLight.shadow.camera.left = -sc; sunLight.shadow.camera.right = sc;
  sunLight.shadow.camera.top = sc; sunLight.shadow.camera.bottom = -sc;
  sunLight.shadow.bias = -0.0006;
  sunLight.shadow.normalBias = 0.04;
  scene.add(sunLight);
  scene.add(sunLight.target);

  const hemi = new THREE.HemisphereLight(0x9dc4ff, 0x8d7456, 1.15);
  scene.add(hemi);
  const fill = new THREE.DirectionalLight(0x7fa8ff, 0.5);
  fill.position.set(120, 80, -160);
  scene.add(fill);

  function update(camera, time, focus) {
    skyMat.uniforms.uTime.value = time;
    sky.position.copy(camera.position);
    sunSprite.position.copy(camera.position).addScaledVector(SUN_DIR, 4400);
    if (focus) {
      sunLight.position.copy(focus).addScaledVector(SUN_DIR, 170);
      sunLight.target.position.copy(focus);
      sunLight.target.updateMatrixWorld();
    }
  }
  return { sky, skyMat, sunSprite, sunLight, hemi, envTexture, update };
}

// ---------------------------------------------------------------------------
// Terrain
// ---------------------------------------------------------------------------
export function createTerrain(scene) {
  const seg = 200;
  const geo = new THREE.PlaneGeometry(WORLD_SIZE, WORLD_SIZE, seg, seg);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);

  const cGreenA = new THREE.Color('#526d34');
  const cGreenB = new THREE.Color('#84904c');
  const cDry = new THREE.Color('#a69a5e');
  const cRock = new THREE.Color('#766d65');
  const cRockDark = new THREE.Color('#504b49');
  const cSnow = new THREE.Color('#f0f3f8');
  const cSand = new THREE.Color('#d8b98a');
  const cSea = new THREE.Color('#2f4f52');
  const tmp = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    const h = heightAt(x, z);
    pos.setY(i, h - 0.14);
    const n = fbm(x * 0.0035 + 7.3, z * 0.0035 + 13.1, 3);
    const n2 = fbm(x * 0.016 + 2.1, z * 0.016 + 5.4, 2);
    tmp.copy(cGreenA).lerp(cGreenB, smoothstep(0.34, 0.68, n));
    tmp.lerp(cDry, smoothstep(0.60, 0.82, n2) * 0.34);
    // Warm Provence lightening
    const prov = (1 - smoothstep(460, 720, x)) * (1 - smoothstep(-350, -100, z)) * smoothstep(-80, 180, z);
    tmp.lerp(cDry, prov * 0.16);
    // Alps rock + snow
    const rockT = smoothstep(40, 112, h + (n2 - 0.5) * 46);
    tmp.lerp(cRockDark, rockT * 0.55);
    tmp.lerp(cRock, rockT * 0.42 + smoothstep(0.55, 0.8, n) * rockT * 0.2);
    const snowT = smoothstep(118, 172, h + (n - 0.5) * 60 + (n2 - 0.5) * 20);
    tmp.lerp(cSnow, snowT);
    // Beaches and sea bed
    const coastX = smoothstep(430, 700, x);
    const sandT = (1 - smoothstep(0.35, 2.6, h + (n2 - 0.5) * 1.4)) * coastX;
    tmp.lerp(cSand, sandT * 0.92);
    if (h < -0.25) tmp.lerp(cSea, smoothstep(-0.25, -4.0, h) * 0.9);
    colors[i * 3] = tmp.r; colors[i * 3 + 1] = tmp.g; colors[i * 3 + 2] = tmp.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: 0.96, metalness: 0.0, envMapIntensity: 0.32,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.matrixAutoUpdate = false;
  scene.add(mesh);
  return mesh;
}

// ---------------------------------------------------------------------------
// Mediterranean sea
// ---------------------------------------------------------------------------
export function createSea(scene) {
  const geo = new THREE.PlaneGeometry(2200, 1500, 110, 55);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uSunDir: { value: SUN_DIR.clone() },
      uFogColor: { value: new THREE.Color(0xc8a48c) },
      uFogDensity: { value: 0.000345 },
    },
    vertexShader: /* glsl */`
      uniform float uTime;
      varying vec3 vW;
      void main() {
        vec3 p = position;
        float w = sin(p.x * 0.035 + uTime * 0.9) * 0.16 + sin(p.z * 0.06 - uTime * 1.2) * 0.12 + sin((p.x + p.z) * 0.11 + uTime * 1.7) * 0.05;
        p.y += w;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        vW = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,
    fragmentShader: /* glsl */`
      precision highp float;
      uniform float uTime; uniform vec3 uSunDir; uniform vec3 uFogColor; uniform float uFogDensity;
      varying vec3 vW;
      void main() {
        float t = uTime;
        vec2 p = vW.xz;
        float dx = 0.035 * cos(p.x * 0.035 + t * 0.9) * 0.16 + 0.11 * 0.05 * cos((p.x + p.y) * 0.11 + t * 1.7);
        float dz = 0.06 * cos(p.y * 0.06 - t * 1.2) * 0.12 + 0.11 * 0.05 * cos((p.x + p.y) * 0.11 + t * 1.7);
        dx += 0.22 * 0.09 * cos(p.x * 0.22 + p.y * 0.15 + t * 2.3);
        dz += 0.22 * 0.09 * cos(p.y * 0.24 - p.x * 0.10 - t * 2.0);
        vec3 N = normalize(vec3(-dx * 6.0, 1.0, -dz * 6.0));
        vec3 V = normalize(cameraPosition - vW);
        float fres = pow(1.0 - max(dot(N, V), 0.0), 4.0);
        vec3 deep = vec3(0.006, 0.075, 0.14);
        vec3 shallow = vec3(0.025, 0.24, 0.31);
        vec3 skyRef = mix(vec3(0.16, 0.32, 0.56), vec3(0.95, 0.55, 0.34), pow(max(dot(reflect(-V, N), uSunDir), 0.0), 2.0));
        vec3 col = mix(deep, shallow, 0.35 + 0.3 * sin(p.x * 0.01 + p.y * 0.013) * 0.5 + 0.15);
        col = mix(col, skyRef, clamp(0.16 + fres * 0.8, 0.0, 0.95));
        vec3 R = reflect(-V, N);
        float spec = pow(max(dot(R, uSunDir), 0.0), 220.0) * 7.0 + pow(max(dot(R, uSunDir), 0.0), 22.0) * 0.35;
        col += vec3(1.0, 0.68, 0.38) * spec;
        float dist = length(cameraPosition - vW);
        float fogF = 1.0 - exp(-pow(dist * uFogDensity, 2.0));
        col = mix(col, uFogColor, clamp(fogF, 0.0, 1.0));
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(1300, 0.02, 1740);
  mesh.frustumCulled = false;
  scene.add(mesh);
  return { mesh, mat, update(t) { mat.uniforms.uTime.value = t; } };
}

// ---------------------------------------------------------------------------
// Roads: asphalt ribbons, shoulders, lane paint
// ---------------------------------------------------------------------------
function makeAsphaltTexture() {
  return canvasTexture(128, 256, (ctx, w, h) => {
    ctx.fillStyle = '#303137'; ctx.fillRect(0, 0, w, h);
    const rand = mulberry32(42);
    for (let i = 0; i < 5200; i++) {
      const x = rand() * w, y = rand() * h, a = rand();
      ctx.fillStyle = a > 0.5 ? `rgba(190,190,200,${0.03 + rand() * 0.09})` : `rgba(0,0,0,${0.05 + rand() * 0.13})`;
      ctx.fillRect(x, y, 1 + rand() * 2, 1 + rand() * 2);
    }
    // darker tyre tracks
    for (const cx of [w * 0.27, w * 0.73]) {
      const g = ctx.createLinearGradient(cx - 14, 0, cx + 14, 0);
      g.addColorStop(0, 'rgba(12,12,16,0)'); g.addColorStop(0.5, 'rgba(12,12,16,0.33)'); g.addColorStop(1, 'rgba(12,12,16,0)');
      ctx.fillStyle = g; ctx.fillRect(cx - 14, 0, 28, h);
    }
    // subtle patch seams
    ctx.strokeStyle = 'rgba(8,8,10,0.22)'; ctx.lineWidth = 1.2;
    for (let i = 0; i < 3; i++) {
      const y = (i + 0.3) * h / 3;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y + (rand() - 0.5) * 6); ctx.stroke();
    }
  }, { wrapS: THREE.ClampToEdgeWrapping, anisotropy: 8 });
}

function makeGravelTexture() {
  return canvasTexture(128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#91836a'; ctx.fillRect(0, 0, w, h);
    const rand = mulberry32(7);
    for (let i = 0; i < 2600; i++) {
      const v = 100 + Math.floor(rand() * 85);
      ctx.fillStyle = `rgba(${v},${v - 10},${v - 26},${0.18 + rand() * 0.25})`;
      ctx.fillRect(rand() * w, rand() * h, 1 + rand() * 2, 1 + rand() * 2);
    }
  }, { anisotropy: 8 });
}

function makeDashTexture() {
  return canvasTexture(32, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#f4ead2';
    ctx.fillRect(0, 0, w, Math.floor(h * 0.46));
  }, { wrapS: THREE.ClampToEdgeWrapping, anisotropy: 8 });
}

function ribbonGeometry(road, width, offset, yExtra, vScale) {
  const s = road.samples;
  const n = s.length;
  const count = road.closed ? n + 1 : n;
  const positions = new Float32Array(count * 2 * 3);
  const uvs = new Float32Array(count * 2 * 2);
  const indices = [];
  let dist = 0;
  let px = s[0].x, pz = s[0].z;
  for (let i = 0; i < count; i++) {
    const q = s[i % n];
    if (i > 0) { dist += Math.hypot(q.x - px, q.z - pz); }
    px = q.x; pz = q.z;
    const half = width / 2;
    const lo = offset + half, ro = offset - half;
    const lx = q.x + q.lx * lo, lz = q.z + q.lz * lo;
    const rx = q.x + q.lx * ro, rz = q.z + q.lz * ro;
    const ly = heightAt(lx, lz) + road.yOff + yExtra;
    const ry = heightAt(rx, rz) + road.yOff + yExtra;
    const o = i * 6;
    positions[o] = lx; positions[o + 1] = ly; positions[o + 2] = lz;
    positions[o + 3] = rx; positions[o + 4] = ry; positions[o + 5] = rz;
    const uo = i * 4;
    uvs[uo] = 0; uvs[uo + 1] = dist / vScale;
    uvs[uo + 2] = 1; uvs[uo + 3] = dist / vScale;
    if (i < count - 1) {
      const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
      indices.push(a, b, c, b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function createRoads(scene, roads) {
  const asphaltTex = makeAsphaltTexture();
  const gravelTex = makeGravelTexture();
  const dashTex = makeDashTexture();
  const gravelMat = new THREE.MeshStandardMaterial({ map: gravelTex, color: 0xb5a58a, roughness: 1.0, envMapIntensity: 0.25 });
  for (const road of roads.list) {
    const shoulder = new THREE.Mesh(ribbonGeometry(road, road.width + 7.4, 0, -0.03, 5), gravelMat);
    shoulder.receiveShadow = true;
    scene.add(shoulder);

    const asphaltMat = new THREE.MeshStandardMaterial({
      map: asphaltTex, color: 0xffffff, roughness: 0.74, metalness: 0.05, envMapIntensity: 0.55,
    });
    const asphalt = new THREE.Mesh(ribbonGeometry(road, road.width, 0, 0, 14), asphaltMat);
    asphalt.receiveShadow = true;
    scene.add(asphalt);

    const paintMat = new THREE.MeshStandardMaterial({ color: 0xe9dfc8, roughness: 0.72, envMapIntensity: 0.4 });
    for (const side of [-1, 1]) {
      const line = new THREE.Mesh(ribbonGeometry(road, 0.15, side * (road.width / 2 - 0.42), 0.026, 2), paintMat);
      scene.add(line);
    }
    const centerMat = new THREE.MeshStandardMaterial({
      map: dashTex, transparent: false, alphaTest: 0.42, roughness: 0.72, color: 0xfff0d0,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    });
    const center = new THREE.Mesh(ribbonGeometry(road, 0.22, 0, 0.03, 9), centerMat);
    scene.add(center);
  }
}

// ---------------------------------------------------------------------------
// Region road signs
// ---------------------------------------------------------------------------
export function createSign(scene, roads) {
  const specs = [
    { road: roads.main, anchor: [-350, 630], dir: 1, title: 'PROVENCE', sub: 'Lavande & Soleil', tint: '#6b58b8' },
    { road: roads.main, anchor: [-900, 340], dir: 1, title: 'VAL DE LOIRE', sub: 'Châteaux & Vignobles', tint: '#7b5a2e' },
    { road: roads.main, anchor: [-1120, -720], dir: 1, title: 'PARIS', sub: 'Lumières & Grands Boulevards', tint: '#33405e' },
    { road: roads.main, anchor: [420, -720], dir: 1, title: 'ALPES', sub: 'Cols & Sommets', tint: '#2f5a70' },
    { road: roads.main, anchor: [1120, 650], dir: 1, title: "CÔTE D'AZUR", sub: 'Bleu Azur', tint: '#1f6a78' },
  ];
  const postMat = new THREE.MeshStandardMaterial({ color: 0x6b6b66, roughness: 0.6, metalness: 0.5 });
  for (const sp of specs) {
    let best = 0, bd = Infinity;
    for (let i = 0; i < 700; i++) {
      const u = i / 700;
      const p = sp.road.curve.getPointAt(u);
      const d = (p.x - sp.anchor[0]) ** 2 + (p.z - sp.anchor[1]) ** 2;
      if (d < bd) { bd = d; best = u; }
    }
    const u = best + 0.012;
    const pose = (() => {
      const p = sp.road.curve.getPointAt(u % 1), t = sp.road.curve.getTangentAt(u % 1);
      const lx = t.z, lz = -t.x;
      return { x: p.x + lx * 9.2, z: p.z + lz * 9.2, tx: t.x, tz: t.z, lx, lz };
    })();
    const y = heightAt(pose.x, pose.z);
    const tex = canvasTexture(1024, 256, (ctx, w, h) => {
      ctx.fillStyle = '#10251f'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = sp.tint; ctx.fillRect(0, 0, 26, h);
      ctx.strokeStyle = '#f2efe6'; ctx.lineWidth = 10; ctx.strokeRect(16, 16, w - 32, h - 32);
      ctx.fillStyle = '#f5f0e4'; ctx.textBaseline = 'middle';
      ctx.font = '800 108px "Barlow Condensed", sans-serif';
      ctx.fillText(sp.title, 66, 102);
      ctx.font = '600 44px Manrope, sans-serif';
      ctx.fillStyle = '#e8c27a';
      ctx.fillText(sp.sub.toUpperCase(), 70, 190);
      ctx.fillStyle = '#f5f0e4';
      ctx.beginPath(); ctx.moveTo(w - 118, 92); ctx.lineTo(w - 62, 128); ctx.lineTo(w - 118, 164); ctx.closePath(); ctx.fill();
    }, { wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping });
    const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7, side: THREE.DoubleSide, emissive: 0x222222, emissiveMap: tex, emissiveIntensity: 0.25 });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 1.35), mat);
    const yaw = Math.atan2(-pose.tx, -pose.tz);
    sign.position.set(pose.x, y + 3.1, pose.z);
    sign.rotation.y = yaw;
    scene.add(sign);
    for (const off of [-2.0, 2.0]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 3.2, 6), postMat);
      const px = pose.x + Math.cos(yaw) * off, pz = pose.z - Math.sin(yaw) * off;
      post.position.set(px, heightAt(px, pz) + 1.6, pz);
      scene.add(post);
    }
  }
}
