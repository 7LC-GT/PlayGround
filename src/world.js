import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { WORLD, ROADS, FIELDS, EVENTS, REGION_NAMES } from './config.js';
import { terrainHeight, terrainNormal, naturalHeight, surfaceAt, fieldLocal, patchAt } from './terrain.js';
import * as TX from './textures.js';
import { clamp, lerp, smoothstep, fbm, mulberry32, valueNoise } from './utils.js';
import { buildMountains } from './mountains.js';
import { buildLandmarks } from './landmarks.js';
import { buildScatter, updateScatterCulling } from './scatter.js';

const SKY_VERT = /* glsl */`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const SKY_FRAG = /* glsl */`
precision highp float;
uniform vec3 sunDir;
uniform vec3 sunColor;
uniform vec3 zenith;
uniform vec3 horizon;
uniform vec3 groundCol;
uniform vec3 cloudDark;
uniform vec3 cloudLit;
uniform float cloudCover;
uniform float cloudOpacity;
uniform float flash;
uniform float cloudShift;
uniform sampler2D cloudNoise;
varying vec3 vDir;

void main() {
  vec3 dir = normalize(vDir);
  float h = dir.y;
  float sd = max(dot(dir, normalize(sunDir)), 0.0);

  // Deep azure zenith melting into a peach-gold horizon
  float hz = smoothstep(-0.02, 0.72, h);
  vec3 col = mix(horizon, zenith, pow(hz, 0.58));
  col = mix(col, vec3(0.40, 0.48, 0.72), exp(-pow(abs(h - 0.20) * 4.6, 2.0)) * 0.42);
  // Warm scattering around the sun and along the horizon
  float warm = exp(-max(h, 0.0) * 7.5);
  col = mix(col, vec3(1.20, 0.56, 0.27), warm * (0.34 + 0.46 * pow(sd, 2.0)));
  col += vec3(1.0, 0.42, 0.16) * pow(sd, 5.0) * 0.55;
  col += vec3(1.0, 0.64, 0.32) * pow(sd, 38.0) * 0.9;
  col += vec3(1.0, 0.82, 0.58) * pow(sd, 420.0) * 4.0;

  // High clouds — backlit, glowing gold near the sun
  if (h > 0.005) {
    vec2 cuv = dir.xz / (h + 0.14);
    vec2 wind = vec2(cloudShift, cloudShift * 0.35);
    // The baked fBm texture tiles every 4 world units, matching the original
    // per-pixel fbm(cuv * k) frequencies at a fraction of the ALU cost.
    float n1 = texture2D(cloudNoise, cuv * 0.3125 + wind * 0.25 + vec2(0.425, 0.075)).r;
    float n2 = texture2D(cloudNoise, cuv * 0.85 + wind * 0.45 + vec2(2.05, 0.65)).r;
    float density = n1 * 0.68 + n2 * 0.32;
    float thr = mix(0.50, 0.18, clamp(cloudCover, 0.0, 1.0));
    float cloud = smoothstep(thr, thr + 0.28, density);
    // wispy streaks higher up
    float sLo = max(0.30, 0.56 - cloudCover * 0.30);
    float sHi = max(0.48, 0.80 - cloudCover * 0.30);
    float streak = smoothstep(sLo, sHi, texture2D(cloudNoise, vec2(cuv.x * 0.175 + wind.x * 0.25, cuv.y * 0.65 + 1.0)).r);
    cloud = max(cloud, streak * (0.5 + cloudCover * 0.4) * smoothstep(0.6, 0.25, abs(h - 0.32)));
    // Heavy cloud decks close up into a solid overcast layer
    float overcast = smoothstep(0.55, 1.0, cloudCover);
    cloud = max(cloud, overcast * 0.82 * smoothstep(0.02, 0.2, h));
    vec3 ccol = mix(cloudDark, cloudLit, clamp(0.35 + 0.65 * pow(sd, 2.2) + 0.35 * (density - 0.5), 0.0, 1.0));
    ccol += vec3(1.2, 0.58, 0.28) * pow(sd, 7.0) * 1.4 * (1.0 - cloudCover * 0.75);
    float fade = smoothstep(0.015, 0.17, h);
    col = mix(col, ccol, cloud * fade * cloudOpacity);
  }

  // HDR sun disc
  float disc = smoothstep(0.99962, 0.99988, dot(dir, normalize(sunDir)));
  col += sunColor * disc;

  // Below horizon haze
  if (h < 0.0) {
    col = mix(horizon * 0.72, groundCol, smoothstep(0.0, -0.12, h));
  }
  col += vec3(0.72, 0.80, 1.0) * flash;
  gl_FragColor = vec4(col, 1.0);
}`;

// Software-rasteriser sky: same palette, sun glow and weather response with
// no texture lookups or layered cloud math, leaving the CPU budget for the car.
const SKY_FRAG_LOW = /* glsl */`
precision mediump float;
uniform vec3 sunDir;
uniform vec3 sunColor;
uniform vec3 zenith;
uniform vec3 horizon;
uniform vec3 groundCol;
uniform vec3 cloudDark;
uniform vec3 cloudLit;
uniform float cloudCover;
uniform float flash;
varying vec3 vDir;
void main() {
  vec3 dir = normalize(vDir);
  float h = dir.y;
  float t = smoothstep(-0.02, 0.60, h);
  // pow(t, 0.62) and the two sun halo falloffs expressed with multiplies:
  // pow() is a long software-emulated call on SwiftShader/llvmpipe.
  vec3 col = mix(horizon, zenith, sqrt(t) * 0.75 + t * 0.25);
  float s1 = max(dot(dir, vec3(-0.86, 0.21, 0.32)), 0.0);
  float s2 = s1 * s1;
  float s4 = s2 * s2;
  float s5 = s4 * s1;
  float s8 = s4 * s4;
  float s16 = s8 * s8;
  float s24 = s16 * s8;
  float s26 = s24 * s2;
  col += vec3(1.0, 0.56, 0.27) * s5 * 0.42;
  col += vec3(1.0, 0.74, 0.42) * s26 * 0.85;
  col = mix(col, mix(cloudDark, cloudLit, clamp(0.35 + s1 * 0.65, 0.0, 1.0)), cloudCover * 0.62 * smoothstep(0.0, 0.26, h));
  if (h < 0.0) col = mix(horizon * 0.72, groundCol, smoothstep(0.0, -0.12, h));
  col += vec3(0.72, 0.80, 1.0) * flash;
  gl_FragColor = vec4(col, 1.0);
}`;

function makeSkyMaterial(uniforms, low = false) {
  return new THREE.ShaderMaterial({
    uniforms, vertexShader: SKY_VERT, fragmentShader: low ? SKY_FRAG_LOW : SKY_FRAG,
    side: THREE.BackSide, depthWrite: false, fog: false,
  });
}

export class World {
  constructor(scene, renderer, quality = 'medium') {
    this.scene = scene;
    this.renderer = renderer;
    this.quality = ['low', 'medium', 'high', 'ultra'].includes(quality) ? quality : 'medium';
    this.isSoftware = (() => {
      try {
        const gl = renderer.getContext();
        const dbg = gl.getExtension('WEBGL_debug_renderer_info');
        const name = (dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)) || '';
        return /SwiftShader|llvmpipe|Software/i.test(name);
      } catch (_) { return false; }
    })();
    this.animated = [];
    this.colliders = [];
    this.routes = {};
    this.sampleGrid = new Map();
    this.softwareStaticLods = [];
    this.sunDir = new THREE.Vector3(-0.84, 0.205, 0.31).normalize();
    this.rng = mulberry32(20260714);
    const t0 = typeof performance !== 'undefined' ? performance.now() : 0;
    this.textures = this.makeTextures();
    this.materials = this.makeMaterials();
    this._bootT0 = t0;

    this.buildSkyAndLights();
    this.buildTerrain();
    this.buildRoads();
    this.buildFields();
    this.buildLake();
    buildMountains(this);
    buildLandmarks(this);
    buildScatter(this);
    this.buildEnvironment();
    if (this.isSoftware) this.softenSceneMaterials();
    this.mergeStaticGeometry();
  }

  // Props and festival dressing create their own MeshStandardMaterial
  // instances outside makeMaterials(). Swap every remaining PBR material in
  // the finished world for a Lambert/Phong equivalent on software renderers.
  softenSceneMaterials() {
    const cache = new Map();
    const convert = (mat) => {
      if (!mat || (!mat.isMeshStandardMaterial && !mat.isMeshPhysicalMaterial)) return mat;
      if (cache.has(mat)) return cache.get(mat);
      const opts = {
        color: mat.color, map: mat.map || null,
        transparent: !!mat.transparent, opacity: mat.opacity ?? 1,
        side: mat.side ?? THREE.FrontSide, vertexColors: !!mat.vertexColors,
        emissive: mat.emissive ?? new THREE.Color(0x000000),
        emissiveIntensity: mat.emissiveIntensity ?? 1,
        emissiveMap: mat.emissiveMap || null,
        alphaTest: mat.alphaTest || 0,
        depthWrite: mat.depthWrite !== false,
        fog: mat.fog !== false,
      };
      // Software rasterisers pay per fragment for Phong specular; Lambert
      // keeps the colours, textures and baked emissives at a fraction of the
      // shader cost across every prop, building and traffic car.
      const cheap = new THREE.MeshLambertMaterial(opts);
      cheap.name = mat.name || '';
      cache.set(mat, cheap);
      return cheap;
    };
    this.scene.traverse((o) => {
      if (!o.isMesh || !o.material) return;
      if (Array.isArray(o.material)) {
        o.material = o.material.map(convert);
      } else if (o.material !== this.materials.water) {
        // The lake material is referenced by weather/ripple animation, and its
        // physical clearcoat only costs on a handful of pixels.
        o.material = convert(o.material);
      }
    });
  }

  // Collapse the hundreds of loose static Builder/prop meshes into one mesh
  // per material (and shadow/render mode). Draw calls for the valley drop by
  // roughly two thirds while the rendered result stays identical.
  mergeStaticGeometry() {
    const scene = this.scene;
    scene.updateMatrixWorld(true);
    const buckets = new Map();
    const paletteMats = new Map();
    const isDynamic = (o) => {
      let p = o;
      while (p) { if (p.userData && p.userData.dynamic) return true; p = p.parent; }
      return false;
    };
    const skipSet = new Set([this.skyMesh, this.terrain, this.lake, this.flare]);
    scene.traverse((o) => {
      if (!o.isMesh || o.isInstancedMesh || skipSet.has(o)) return;
      if (isDynamic(o)) return;
      const mat = o.material;
      if (!mat || Array.isArray(mat) || !mat.isMaterial) return;
      // Keep textured panels (unique sign/banner maps) and shader/transparent
      // materials as-is; merge the opaque untextured architecture palette.
      if (mat.transparent || mat.isShaderMaterial || mat.vertexColors || mat.map) return;
      if (!(mat.isMeshStandardMaterial || mat.isMeshLambertMaterial || mat.isMeshBasicMaterial || mat.isMeshPhysicalMaterial)) return;
      if (mat.depthWrite === false || mat.blending !== THREE.NormalBlending) return;
      if (mat.opacity !== undefined && mat.opacity < 1) return;
      if (mat.alphaTest > 0 || mat.userData.noPaletteMerge) return;
      const g = o.geometry;
      if (!g || !g.attributes.position || g.morphAttributes && Object.keys(g.morphAttributes).length) return;
      if (o.onBeforeRender !== THREE.Object3D.prototype.onBeforeRender) return;
      if (g.attributes.position.count > 120000) return;
      const shadowKey = `${o.castShadow ? 1 : 0}|${o.receiveShadow ? 1 : 0}|${o.renderOrder}|${o.frustumCulled ? 1 : 0}`;
      // Untextured matte palette materials (walls, roofs, timber, cloth…) can
      // share one vertex-coloured draw call instead of ~20 tiny material
      // buckets. Emissive and custom-shader looks keep their own bucket.
      const hasEmissive = mat.emissive && (mat.emissive.r + mat.emissive.g + mat.emissive.b) > 0.001;
      const paletteSafe = mat.isMeshLambertMaterial && !hasEmissive && mat.fog !== false
        && !g.attributes.color && mat.emissiveMap === null;
      let key, bucketMat = mat, bakeColor = null;
      if (paletteSafe) {
        const pk = `pal|${mat.side}|${mat.flatShading ? 1 : 0}|${shadowKey}`;
        key = pk;
        let pm = paletteMats.get(pk);
        if (!pm) {
          pm = new THREE.MeshLambertMaterial({
            color: 0xffffff, vertexColors: true,
            side: mat.side, flatShading: !!mat.flatShading,
          });
          pm.name = 'Palette';
          paletteMats.set(pk, pm);
        }
        bucketMat = pm;
        bakeColor = mat.color;
      } else {
        key = `${mat.uuid}|${shadowKey}`;
      }
      let arr = buckets.get(key);
      if (!arr) { arr = { mat: bucketMat, entries: [], bakeColor: null }; buckets.set(key, arr); }
      arr.entries.push(o);
      if (bakeColor && !arr.bakeColor) arr.bakeColor = bakeColor;
    });

    const removed = [];
    const removedGeos = new Set();
    let mergedGroups = 0;
    for (const { mat, entries, bakeColor } of buckets.values()) {
      if (entries.length < 2) continue;
      // Mountains/terrain-style coloured or huge custom geometry stays alone.
      const geos = [];
      for (const mesh of entries) {
        let g = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
        // Work in world space; matrixWorld was updated above.
        g.applyMatrix4(mesh.matrixWorld);
        for (const name of Object.keys(g.attributes)) {
          if (name !== 'position' && name !== 'normal' && name !== 'uv') g.deleteAttribute(name);
        }
        if (!g.attributes.normal) g.computeVertexNormals();
        if (!g.attributes.uv) {
          g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
        }
        if (bakeColor) {
          // Each source mesh carries its own palette colour; bake it into the
          // vertex colours so all of them can share one material and draw call.
          const col = mesh.material.color || bakeColor;
          const n = g.attributes.position.count;
          const colors = new Float32Array(n * 3);
          for (let i = 0; i < n; i++) {
            colors[i * 3] = col.r; colors[i * 3 + 1] = col.g; colors[i * 3 + 2] = col.b;
          }
          g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        }
        geos.push(g);
      }
      const merged = geos.length > 1 ? mergeGeometries(geos, false) : geos[0];
      for (const g of geos) if (g !== merged) g.dispose();
      if (!merged) continue;
      const first = entries[0];
      if (this.isSoftware && merged.attributes.position.count > 6000) {
        // One merged mesh spanning the whole valley is never frustum-culled:
        // SwiftShader re-shades every off-screen triangle every frame. Bucket
        // the triangles into ~110 m cells so the camera only draws the cells
        // it can actually see. Vertex data and appearance are unchanged.
        this.addSoftwareStaticChunks(merged, mat, first);
      } else {
        const mesh = new THREE.Mesh(merged, mat);
        mesh.name = `Static_${mat.name || 'mat'}`;
        mesh.castShadow = first.castShadow;
        mesh.receiveShadow = first.receiveShadow;
        mesh.renderOrder = first.renderOrder;
        mesh.frustumCulled = first.frustumCulled;
        mesh.matrixAutoUpdate = false;
        mesh.updateMatrix();
        scene.add(mesh);
      }
      for (const src of entries) {
        if (src.parent) src.parent.remove(src);
        removed.push(src);
        removedGeos.add(src.geometry);
      }
      mergedGroups++;
    }
    // Release GPU buffers for the source meshes that are no longer referenced.
    if (removed.length) {
      const liveGeos = new Set();
      scene.traverse((o) => { if (o.isMesh && o.geometry) liveGeos.add(o.geometry); });
      for (const g of removedGeos) if (!liveGeos.has(g)) g.dispose();
    }
    this.staticMergeStats = { mergedGroups, collapsedMeshes: removed.length };
  }

  addSoftwareStaticChunks(merged, mat, first, cellSize = 110) {
    const pos = merged.attributes.position;
    const triCount = Math.floor(pos.count / 3);
    const cells = new Map();
    const pa = pos.array;
    // Longest squared edge per triangle. Distant LODs drop triangles smaller
    // than a pixel footprint (window slats, shutter rails, trim), while the
    // structural walls and roofs remain.
    const edge2 = new Float32Array(triCount);
    for (let t = 0; t < triCount; t++) {
      const i = t * 9;
      const e1 = (pa[i + 3] - pa[i]) ** 2 + (pa[i + 4] - pa[i + 1]) ** 2 + (pa[i + 5] - pa[i + 2]) ** 2;
      const e2 = (pa[i + 6] - pa[i]) ** 2 + (pa[i + 7] - pa[i + 1]) ** 2 + (pa[i + 8] - pa[i + 2]) ** 2;
      const e3 = (pa[i + 6] - pa[i + 3]) ** 2 + (pa[i + 7] - pa[i + 4]) ** 2 + (pa[i + 8] - pa[i + 5]) ** 2;
      edge2[t] = Math.max(e1, e2, e3);
      const cx = (pa[i] + pa[i + 3] + pa[i + 6]) / 3;
      const cz = (pa[i + 2] + pa[i + 5] + pa[i + 8]) / 3;
      const key = `${Math.floor(cx / cellSize)},${Math.floor(cz / cellSize)}`;
      let bucket = cells.get(key);
      if (!bucket) { bucket = []; cells.set(key, bucket); }
      bucket.push(t);
    }
    const attrs = Object.keys(merged.attributes).map((name) => ({
      name, itemSize: merged.attributes[name].itemSize, array: merged.attributes[name].array,
    }));
    // [max nearest-box distance, minimum longest edge] for each reduced level.
    const levels = [
      { maxDist: 150, minEdge: 0.0 },
      { maxDist: 320, minEdge: 0.9 },
      { maxDist: 520, minEdge: 2.0 },
      { maxDist: Infinity, minEdge: 3.5 },
    ];
    const buildGeometry = (tris, minEdge) => {
      const keep = minEdge > 0 ? tris.filter((t) => edge2[t] >= minEdge * minEdge) : tris;
      if (!keep.length) return null;
      const g = new THREE.BufferGeometry();
      const verts = keep.length * 3;
      for (const a of attrs) {
        const out = new Float32Array(verts * a.itemSize);
        const stride = 3 * a.itemSize;
        const src = a.array;
        let o = 0;
        for (let k = 0; k < keep.length; k++) {
          const base = keep[k] * stride;
          for (let j = 0; j < stride; j++) out[o++] = src[base + j];
        }
        g.setAttribute(a.name, new THREE.BufferAttribute(out, a.itemSize));
      }
      g.computeBoundingBox();
      return g;
    };
    for (const [key, tris] of cells) {
      const geos = [];
      const unique = [];
      for (const lvl of levels) {
        let g = buildGeometry(tris, lvl.minEdge);
        // Small chunks and repeated thresholds reuse the previous geometry.
        if (!g) continue;
        const prev = unique.length ? unique[unique.length - 1].geo : null;
        if (prev && g.attributes.position.count === prev.attributes.position.count) {
          g.dispose();
          g = prev;
        } else {
          unique.push({ geo: g, minEdge: lvl.minEdge });
        }
        geos.push({ geo: g, maxDist: lvl.maxDist });
      }
      const baseGeo = geos[0]?.geo;
      if (!baseGeo) continue;
      const mesh = new THREE.Mesh(baseGeo, mat);
      mesh.name = `Static_${mat.name || 'mat'}_${key}`;
      mesh.castShadow = first.castShadow;
      mesh.receiveShadow = first.receiveShadow;
      mesh.renderOrder = first.renderOrder;
      mesh.frustumCulled = true;
      mesh.matrixAutoUpdate = false;
      mesh.updateMatrix();
      this.scene.add(mesh);
      const bb = baseGeo.boundingBox;
      this.softwareStaticLods.push({
        mesh,
        minX: bb.min.x, maxX: bb.max.x,
        minY: bb.min.y, maxY: bb.max.y,
        minZ: bb.min.z, maxZ: bb.max.z,
        geos, level: 0,
      });
    }
    merged.dispose();
  }

  updateSoftwareStaticLod(camera) {
    const cam = camera.position;
    for (const entry of this.softwareStaticLods) {
      const dx = cam.x < entry.minX ? entry.minX - cam.x : cam.x > entry.maxX ? cam.x - entry.maxX : 0;
      const dy = cam.y < entry.minY ? entry.minY - cam.y : cam.y > entry.maxY ? cam.y - entry.maxY : 0;
      const dz = cam.z < entry.minZ ? entry.minZ - cam.z : cam.z > entry.maxZ ? cam.z - entry.maxZ : 0;
      const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
      let level = entry.geos.length - 1;
      for (let i = 0; i < entry.geos.length; i++) {
        if (d <= entry.geos[i].maxDist) { level = i; break; }
      }
      if (level !== entry.level) {
        entry.level = level;
        entry.mesh.geometry = entry.geos[level].geo;
      }
    }
  }

  makeTextures() {
    const t = {};
    t.asphalt = TX.makeAsphaltTexture();
    t.gravel = TX.makeGravelTexture();
    t.terrain = TX.makeTerrainDetail();
    t.terrain.repeat.set(96, 96);
    t.lavender = TX.makeLavenderTexture();
    t.vineyard = TX.makeVineyardTexture();
    t.sunflower = TX.makeSunflowerTexture();
    t.flare = TX.makeFlareTexture();
    t.smoke = TX.makeSmokeTexture();
    t.cloud = TX.makeCloudTexture();
    t.cloudNoise = TX.makeCloudNoiseTexture(256);
    return t;
  }

  makeMaterials() {
    // On software rasterisers every PBR fragment/vertex shader is emulated on
    // the CPU. Drop the Standard/Physical materials to Lambert/Phong while
    // keeping maps, vertex colours, emissive lamps and transparency.
    const cheapFrom = (opts, glossy) => {
      const base = {
        color: opts.color ?? 0xffffff,
        map: opts.map || null,
        transparent: !!opts.transparent,
        opacity: opts.opacity ?? 1,
        side: opts.side ?? THREE.FrontSide,
        vertexColors: !!opts.vertexColors,
        emissive: opts.emissive ?? 0x000000,
        emissiveIntensity: opts.emissiveIntensity ?? 1,
        emissiveMap: opts.emissiveMap || null,
        alphaTest: opts.alphaTest || 0,
        depthWrite: opts.depthWrite !== false,
        fog: opts.fog !== false,
      };
      if (glossy) {
        const mat = new THREE.MeshPhongMaterial({
          ...base,
          shininess: 38,
          specular: new THREE.Color(0x353535),
          normalMap: opts.normalMap || null,
          normalScale: opts.normalScale ? opts.normalScale.clone() : new THREE.Vector2(1, 1),
        });
        return mat;
      }
      return new THREE.MeshLambertMaterial(base);
    };
    const std = (opts) => (this.isSoftware ? cheapFrom(opts, false) : new THREE.MeshStandardMaterial(opts));
    const phys = (opts) => (this.isSoftware ? cheapFrom(opts, true) : new THREE.MeshPhysicalMaterial(opts));
    // Matte surfaces (terrain, crops, plaster, timber, fabric) are rough
    // enough that IBL/specular adds little: Lambert shading is visually close
    // and much cheaper per pixel on mobile GPUs, where full-screen ground and
    // building shading dominates the frame.
    const lam = (opts) => new THREE.MeshLambertMaterial(opts);
    const M = {};
    M.asphalt = std({ map: this.textures.asphalt, roughness: 0.82, metalness: 0.02, envMapIntensity: 0.55 });
    M.gravel = std({ map: this.textures.gravel, roughness: 0.95, metalness: 0.0, envMapIntensity: 0.35 });
    M.shoulder = lam({ color: 0x8f7d61 });
    M.shoulder.userData.noPaletteMerge = true; // wetness tint is animated at runtime
    M.terrain = lam({ map: this.textures.terrain, vertexColors: true });
    M.lavender = lam({ map: this.textures.lavender });
    M.vineyard = lam({ map: this.textures.vineyard });
    M.sunflower = lam({ map: this.textures.sunflower });

    // Architecture palette
    M.wallCream = lam({ color: 0xf0e2c4 });
    M.wallOchre = lam({ color: 0xe6c187 });
    M.wallRose = lam({ color: 0xe9c3ac });
    M.wallWhite = lam({ color: 0xf3ead9 });
    M.wallBeige = lam({ color: 0xdec9a4 });
    M.chateauStone = lam({ color: 0xeee2c8 });
    M.stone = lam({ color: 0xb4a58c });
    M.stoneDark = lam({ color: 0x81756a });
    M.roofTerracotta = lam({ color: 0xc2633d });
    M.roofTerracottaDark = lam({ color: 0xa64f30 });
    M.roofSlate = lam({ color: 0x42536b });
    M.roofSlateDark = lam({ color: 0x2f3c52 });
    M.trim = lam({ color: 0xf6efdf });
    M.wood = lam({ color: 0x5c3c26 });
    M.woodDark = lam({ color: 0x3b2a1d });
    M.doorGreen = lam({ color: 0x33584a });
    M.doorRed = lam({ color: 0x7a2f2a });
    M.shutterBlue = lam({ color: 0x3f6fa0 });
    M.shutterSage = lam({ color: 0x76917c });
    M.shutterRed = lam({ color: 0x9c4a3d });
    M.shutterLav = lam({ color: 0x7d6aa3 });
    M.iron = std({ color: 0x20242b, roughness: 0.42, metalness: 0.8, envMapIntensity: 1.0 });
    M.gold = std({ color: 0xe2b04a, roughness: 0.25, metalness: 0.95, envMapIntensity: 1.4 });
    M.glass = std({ color: 0x16222f, roughness: 0.12, metalness: 0.55, envMapIntensity: 1.3 });
    M.glassLit = std({ color: 0x4b3118, emissive: 0xffb45a, emissiveIntensity: 2.8, roughness: 0.3 });
    M.lampGlow = std({ color: 0xffe0a0, emissive: 0xffc46a, emissiveIntensity: 5.0, roughness: 0.4 });
    M.hedge = lam({ color: 0x2f4a2a });
    M.hedgeLight = lam({ color: 0x48663a });
    M.whiteFabric = lam({ color: 0xf5f0e4 });
    M.fabricBlue = lam({ color: 0x1f4fd8 });
    M.fabricRed = lam({ color: 0xe23c3c });
    M.fabricYellow = lam({ color: 0xffcf3f });
    M.fabricNavy = lam({ color: 0x101a33 });
    M.water = phys({
      color: 0x1a5670, roughness: 0.06, metalness: 0.0, clearcoat: 1.0, clearcoatRoughness: 0.06,
      transparent: true, opacity: 0.9, envMapIntensity: 1.5, side: THREE.DoubleSide,
    });
    M.water.normalMap = this.makeWaterNormal();
    M.water.normalScale.set(0.35, 0.35);
    M.water.normalMap.repeat.set(9, 9);
    M.soil = lam({ color: 0x6d5a41 });
    M.flowerPurple = lam({ color: 0x7a55c8, emissive: 0x3a1c70, emissiveIntensity: 0.25 });
    M.flowerPink = lam({ color: 0xe0709b });
    M.slateBlue = lam({ color: 0x556b88 });
    return M;
  }

  makeWaterNormal() {
    return TX.makeCanvasTexture(256, 256, (ctx, w, h) => {
      const rng = mulberry32(77);
      ctx.fillStyle = '#8080ff'; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 900; i++) {
        const x = rng() * w, y = rng() * h, r = 4 + rng() * 16;
        const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 0, x, y, r);
        g.addColorStop(0, 'rgba(210,210,255,0.35)'); g.addColorStop(1, 'rgba(128,128,255,0)');
        ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
      }
    }, { repeat: true, srgb: false });
  }

  buildSkyAndLights() {
    const uniforms = {
      sunDir: { value: this.sunDir.clone() },
      sunColor: { value: new THREE.Color(38.0, 26.0, 13.0) },
      zenith: { value: new THREE.Color(0.025, 0.105, 0.36) },
      horizon: { value: new THREE.Color(1.12, 0.58, 0.31) },
      groundCol: { value: new THREE.Color(0.20, 0.16, 0.13) },
      cloudDark: { value: new THREE.Color(0.46, 0.46, 0.62) },
      cloudLit: { value: new THREE.Color(1.34, 0.94, 0.70) },
      cloudCover: { value: 0 },
      cloudOpacity: { value: 0.86 },
      flash: { value: 0 },
      cloudShift: { value: 0 },
      cloudNoise: { value: this.textures.cloudNoise },
    };
    this.skyUniforms = uniforms;
    this.skyMat = makeSkyMaterial(uniforms, this.isSoftware);
    this.skyMesh = new THREE.Mesh(
      new THREE.SphereGeometry(3600, this.isSoftware ? 18 : 32, this.isSoftware ? 10 : 18),
      this.skyMat,
    );
    this.skyMesh.frustumCulled = false;
    // Software rasterisers win a lot from early-Z rejection on the sky: draw it
    // after all opaque geometry so pixels already covered by terrain/cars skip
    // the sky shader entirely.
    this.skyMesh.renderOrder = this.isSoftware ? 1000 : -10;
    this.scene.add(this.skyMesh);

    this.scene.fog = new THREE.FogExp2(0xc79b7d, 0.00046);

    const hemi = new THREE.HemisphereLight(0x9fc4ff, 0x6e563b, 0.9);
    this.scene.add(hemi);
    this.hemi = hemi;

    const sun = new THREE.DirectionalLight(0xffd0a0, 3.7);
    sun.castShadow = true;
    const isSoftware = this.isSoftware;
    const gl = this.renderer.getContext();
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererName = (dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)) || '';
    this.rendererName = rendererName;
    const lowPower = isSoftware || ((navigator.hardwareConcurrency || 8) <= 4)
      || (typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches);
    const shadowRes = isSoftware ? 512 : this.quality === 'low' ? 512 : this.quality === 'medium' ? 1024 : 2048;
    sun.shadow.mapSize.set(shadowRes, shadowRes);
    sun.shadow.camera.left = -62; sun.shadow.camera.right = 62;
    sun.shadow.camera.top = 62; sun.shadow.camera.bottom = -62;
    sun.shadow.camera.near = 20; sun.shadow.camera.far = 520;
    sun.shadow.bias = -0.00035;
    sun.shadow.normalBias = 0.035;
    this.scene.add(sun); this.scene.add(sun.target);
    this.sun = sun;

    // Cool fill from the opposite side so shadowed paint still reads
    const rim = new THREE.DirectionalLight(0x7fa6ff, 0.55);
    rim.position.set(120, 80, -160);
    this.scene.add(rim);
    this.rim = rim;

    // Soft sun flare billboard
    const flareMat = new THREE.SpriteMaterial({
      map: this.textures.flare, color: new THREE.Color(2.0, 1.3, 0.7), transparent: true,
      blending: THREE.AdditiveBlending, depthWrite: false, depthTest: true, opacity: 0.9, fog: false,
    });
    this.flare = new THREE.Sprite(flareMat);
    this.flare.scale.set(420, 420, 1);
    this.scene.add(this.flare);
  }

  setShadowMapSize(size) {
    if (!this.sun || !this.sun.shadow) return;
    if (this.sun.shadow.mapSize.x === size) return;
    this.sun.shadow.mapSize.set(size, size);
    // Changing mapSize only takes effect once the old render target is released.
    if (this.sun.shadow.map) {
      this.sun.shadow.map.dispose();
      this.sun.shadow.map = null;
    }
  }

  applyQuality(quality) {
    this.quality = ['low', 'medium', 'high', 'ultra'].includes(quality) ? quality : 'medium';
    if (this.sun) {
      const q = this.quality;
      const size = this.isSoftware ? 512 : q === 'low' ? 512 : q === 'medium' ? 1024 : 2048;
      this.setShadowMapSize(size);
    }
    if (this.scatterMeshes) {
      const lowTier = this.isSoftware || this.quality === 'low';
      const treeR = this.isSoftware ? 145 : lowTier ? 185 : this.quality === 'ultra' ? 300 : this.quality === 'high' ? 265 : 235;
      const shrubR = this.isSoftware ? 78 : lowTier ? 105 : this.quality === 'ultra' ? 185 : 150;
      for (const m of this.scatterMeshes) {
        m.visibleRadius = m.userData.isShrub ? shrubR : treeR;
        const c = m.userData.scatterCull;
        if (c) { c.lastX = Infinity; c.lastY = Infinity; c.lastZ = Infinity; }
      }
    }
  }

  buildEnvironment() {
    // Building an IBL cube map from the sky shader is expensive on software
    // rasterisers. The valley uses cheap Lambert materials there and the hero
    // cars drop PBR, so the direct sun/sky lights are enough.
    if (this.isSoftware) return;
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const envScene = new THREE.Scene();
    const envMat = makeSkyMaterial({
      sunDir: { value: this.sunDir.clone() },
      sunColor: { value: new THREE.Color(60, 42, 22) },
      zenith: { value: this.skyUniforms.zenith.value.clone() },
      horizon: { value: this.skyUniforms.horizon.value.clone() },
      groundCol: { value: new THREE.Color(0.10, 0.09, 0.07) },
      cloudDark: { value: new THREE.Color(0.46, 0.46, 0.62) },
      cloudLit: { value: new THREE.Color(1.34, 0.94, 0.70) },
      cloudCover: { value: 0 },
      cloudOpacity: { value: 0.86 },
      flash: { value: 0 },
      cloudShift: { value: 0.0 },
      cloudNoise: { value: this.textures.cloudNoise },
    });
    const envSky = new THREE.Mesh(new THREE.SphereGeometry(100, 24, 14), envMat);
    envScene.add(envSky);
    const ground = new THREE.Mesh(new THREE.CircleGeometry(120, 24), new THREE.MeshBasicMaterial({ color: 0x4c4032 }));
    ground.rotation.x = -Math.PI / 2; ground.position.y = -4;
    envScene.add(ground);
    const envRT = pmrem.fromScene(envScene, 0.02, 0.1, 500);
    this.scene.environment = envRT.texture;
    this.scene.environmentIntensity = 0.75;
    pmrem.dispose();
    envMat.dispose();
  }

  buildTerrain() {
    const size = WORLD.size;
    const tier = this.isSoftware ? 'low' : this.quality;
    const seg = this.isSoftware
      ? (this.quality === 'ultra' ? 64 : this.quality === 'low' ? 44 : 52)
      : tier === 'ultra' ? 240 : tier === 'high' ? 208 : tier === 'medium' ? 176 : 128;
    const geo = new THREE.PlaneGeometry(size, size, seg, seg);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const c = new THREE.Color();
    const grassA = new THREE.Color(0x6f7e3d);
    const grassB = new THREE.Color(0x8b954b);
    const grassC = new THREE.Color(0xa59b54);
    const grassD = new THREE.Color(0x5b713d);
    const dry = new THREE.Color(0xb9a05f);
    const rockA = new THREE.Color(0x8c806e);
    const rockB = new THREE.Color(0x9a9184);
    const sand = new THREE.Color(0xd0bc8d);
    const soil = new THREE.Color(0x66543f);
    const tmp = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      const h = terrainHeight(x, z);
      pos.setY(i, h);
      const n1 = fbm(x * 0.011 + 4, z * 0.011 + 9, 3);
      const n2 = fbm(x * 0.0038 + 1, z * 0.0038 + 2, 3);
      const n3 = valueNoise(x * 0.06, z * 0.06);
      c.copy(grassA).lerp(grassB, smoothstep(0.3, 0.7, n1)).lerp(grassD, smoothstep(0.35, 0.75, n2) * 0.55);
      if (n2 > 0.58) c.lerp(dry, smoothstep(0.58, 0.78, n2) * 0.55);
      // patchwork fields
      const patch = patchAt(x, z);
      if (patch) {
        tmp.set(patch.color);
        c.lerp(tmp, 0.82 + (n3 - 0.5) * 0.14);
      }
      // crop fields: bare soil beneath the crop planes
      for (const f of FIELDS) {
        const { u, v } = fieldLocal(f, x, z);
        if (Math.abs(u) < f.w / 2 + 3 && Math.abs(v) < f.d / 2 + 3) {
          c.copy(soil).lerp(grassA, 0.18);
          break;
        }
      }
      // lake shore
      const ld = Math.hypot(x - WORLD.lake.x, z - WORLD.lake.z);
      if (ld < WORLD.lake.radius + 16) c.lerp(sand, (1 - smoothstep(WORLD.lake.radius - 6, WORLD.lake.radius + 16, ld)) * 0.9);
      // altitude rock / alpine meadow
      c.lerp(tmp.set(0x8a8a5a), smoothstep(38, 62, h) * 0.55);
      c.lerp(rockA, smoothstep(62, 88, h) * 0.7);
      c.lerp(rockB, smoothstep(88, 120, h) * 0.65);
      // subtle large-scale luminance variation
      const shade = 0.92 + (fbm(x * 0.017 + 20, z * 0.017 + 5, 2) - 0.5) * 0.28;
      colors[i * 3] = c.r * shade * 1.16;
      colors[i * 3 + 1] = c.g * shade * 1.16;
      colors[i * 3 + 2] = c.b * shade * 1.16;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, this.materials.terrain);
    mesh.receiveShadow = true;
    mesh.matrixAutoUpdate = false;
    this.terrain = mesh;
    this.scene.add(mesh);
  }

  buildRoads() {
    for (const def of ROADS) this.createRoute(def);
  }

  createRoute(def) {
    const ctrl = def.points.map(([x, z]) => new THREE.Vector3(x, 0, z));
    const curve = new THREE.CatmullRomCurve3(ctrl, def.closed, 'centripetal', 0.5);
    const L = curve.getLength();
    const segCount = Math.round(L / 3.5);
    const raw = curve.getSpacedPoints(segCount);
    if (def.closed) raw.pop();
    const xs = [], zs = [], ys = [], cums = [];
    let cum = 0;
    for (let i = 0; i < raw.length; i++) {
      const p = raw[i];
      if (i > 0) cum += Math.hypot(p.x - raw[i - 1].x, p.z - raw[i - 1].z);
      xs.push(p.x); zs.push(p.z); ys.push(terrainHeight(p.x, p.z)); cums.push(cum);
    }
    let totalLen = cum;
    if (def.closed) totalLen += Math.hypot(raw[0].x - raw[raw.length - 1].x, raw[0].z - raw[raw.length - 1].z);
    else { // getSpacedPoints includes final point for open curves; segCount spacing gives segCount+1 points
    }
    const n = xs.length;
    const tx = new Float32Array(n), tz = new Float32Array(n);
    const lx = new Float32Array(n), lz = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const i0 = def.closed ? (i - 1 + n) % n : Math.max(0, i - 1);
      const i1 = def.closed ? (i + 1) % n : Math.min(n - 1, i + 1);
      let dx = xs[i1] - xs[i0], dz = zs[i1] - zs[i0];
      const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l;
      tx[i] = dx; tz[i] = dz;
      // left vector for forward (dx,dz) is (dz, -dx)
      lx[i] = dz; lz[i] = -dx;
    }
    const route = {
      id: def.id, name: def.name, closed: def.closed, width: def.width, surface: def.surface,
      points: raw.map((p, i) => ({ x: xs[i], z: zs[i], y: ys[i] })), count: n, length: totalLen,
      cum: cums, tx, tz, lx, lz, step: totalLen / n, curve,
    };
    this.routes[def.id] = route;

    // Spatial hash
    const cell = 24;
    for (let i = 0; i < n; i++) {
      const key = `${Math.floor(xs[i] / cell)},${Math.floor(zs[i] / cell)}`;
      let arr = this.sampleGrid.get(key);
      if (!arr) { arr = []; this.sampleGrid.set(key, arr); }
      arr.push(def.id, i);
    }

    // Shoulder ribbon + road ribbon
    const halfW = def.width / 2;
    const makeRibbon = (half, yOff, mat, uvScale) => {
      const count = def.closed ? n + 1 : n;
      const positions = new Float32Array(count * 2 * 3);
      const uvs = new Float32Array(count * 2 * 2);
      const indices = [];
      for (let k = 0; k < count; k++) {
        const i = k % n;
        const x = xs[i], z = zs[i];
        const y = ys[i] + yOff + (k === n && def.closed ? (terrainHeight(x, z) - ys[i]) : 0);
        const Lx = lx[i], Lz = lz[i];
        positions[k * 6 + 0] = x + Lx * half; positions[k * 6 + 1] = y; positions[k * 6 + 2] = z + Lz * half;
        positions[k * 6 + 3] = x - Lx * half; positions[k * 6 + 4] = y; positions[k * 6 + 5] = z - Lz * half;
        const v = (cums[i] + (k === n && def.closed ? totalLen - cums[i] : 0)) / uvScale;
        uvs[k * 4 + 0] = 0; uvs[k * 4 + 1] = v;
        uvs[k * 4 + 2] = 1; uvs[k * 4 + 3] = v;
        if (k < count - 1) {
          const a = k * 2, b = k * 2 + 1, c2 = (k + 1) * 2, d = (k + 1) * 2 + 1;
          indices.push(a, b, c2, b, d, c2);
        }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      g.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
      g.setIndex(indices);
      g.computeVertexNormals();
      const mesh = new THREE.Mesh(g, mat);
      mesh.receiveShadow = true;
      mesh.renderOrder = 1;
      return mesh;
    };
    const shoulder = makeRibbon(halfW + 1.4, 0.055, this.materials.shoulder, 10);
    const road = makeRibbon(halfW, 0.115, def.surface === 'gravel' ? this.materials.gravel : this.materials.asphalt, 9);
    this.scene.add(shoulder, road);
    route.roadMesh = road;

    // Store height at samples
    for (let i = 0; i < n; i++) ys[i] += 0.115;
    return route;
  }

  buildFields() {
    for (const f of FIELDS) {
      const isVine = f.type === 'vineyard';
      const mat = f.type === 'lavender' ? this.materials.lavender : isVine ? this.materials.vineyard : this.materials.sunflower;
      const geo = new THREE.PlaneGeometry(f.w - 2, f.d - 2, this.isSoftware ? 10 : 26, this.isSoftware ? 8 : 16);
      geo.rotateX(-Math.PI / 2);
      const pos = geo.attributes.position, uv = geo.attributes.uv;
      const cosR = Math.cos(f.rot), sinR = Math.sin(f.rot);
      for (let i = 0; i < pos.count; i++) {
        const pxL = pos.getX(i), pzL = pos.getZ(i);
        const wx = f.x + pxL * cosR + pzL * sinR;
        const wz = f.z - pxL * sinR + pzL * cosR;
        pos.setY(i, terrainHeight(wx, wz) + 0.055);
        if (isVine) uv.setXY(i, pzL / 12, pxL / 12);
        else uv.setXY(i, pxL / 12, pzL / 12);
      }
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(f.x, 0, f.z);
      mesh.rotation.y = f.rot;
      mesh.receiveShadow = true;
      this.scene.add(mesh);
      f.mesh = mesh;
    }
  }

  buildLake() {
    const L = WORLD.lake;
    const water = new THREE.Mesh(new THREE.CircleGeometry(L.radius + 6, this.isSoftware ? 28 : 72), this.materials.water);
    water.rotation.x = -Math.PI / 2;
    water.position.set(L.x, -1.35, L.z);
    water.receiveShadow = true;
    this.scene.add(water);
    this.lake = water;
    this.depth = 0;
  }

  // ---------- Queries ----------
  roadInfo(x, z) {
    const cell = 24;
    const cx = Math.floor(x / cell), cz = Math.floor(z / cell);
    let best = null, bestD2 = 1e12;
    for (let ix = -2; ix <= 2; ix++) {
      for (let iz = -2; iz <= 2; iz++) {
        const arr = this.sampleGrid.get(`${cx + ix},${cz + iz}`);
        if (!arr) continue;
        for (let k = 0; k < arr.length; k += 2) {
          const r = this.routes[arr[k]];
          const i = arr[k + 1];
          const p = r.points[i];
          const dx = x - p.x, dz = z - p.z;
          const d2 = dx * dx + dz * dz;
          if (d2 < bestD2) { bestD2 = d2; best = { r, i }; }
        }
      }
    }
    if (!best) {
      return { onRoad: false, dist: 999, route: null, idx: 0, lateral: 0, type: null };
    }
    const { r, i } = best;
    const p = r.points[i];
    const dist = Math.sqrt(bestD2);
    const dx = x - p.x, dz = z - p.z;
    const lateral = dx * r.lx[i] + dz * r.lz[i];
    const along = dx * r.tx[i] + dz * r.tz[i];
    const halfW = r.width / 2;
    const onRoad = dist <= halfW + 0.9;
    let t = (r.cum[i] + along) / r.length;
    if (r.closed) t = ((t % 1) + 1) % 1;
    return {
      onRoad, dist, route: r, idx: i, lateral, along, t,
      rawDist: dist, heading: Math.atan2(r.tx[i], r.tz[i]),
    };
  }

  nearestOnRoute(routeId, x, z, hintIdx = null, window = null) {
    const r = this.routes[routeId];
    const n = r.count;
    let i0 = 0, i1 = n - 1;
    if (hintIdx != null) {
      i0 = hintIdx - window; i1 = hintIdx + window;
    } else {
      // coarse scan then fine scan for speed
      let best = 0, bd = 1e12;
      for (let i = 0; i < n; i += 6) {
        const p = r.points[i]; const dx = x - p.x, dz = z - p.z; const d = dx * dx + dz * dz;
        if (d < bd) { bd = d; best = i; }
      }
      i0 = best - 8; i1 = best + 8;
    }
    let bi = 0, bd = 1e12;
    for (let k = i0; k <= i1; k++) {
      let i = k;
      if (r.closed) i = ((i % n) + n) % n;
      else i = Math.max(0, Math.min(n - 1, i));
      const p = r.points[i]; const dx = x - p.x, dz = z - p.z; const d = dx * dx + dz * dz;
      if (d < bd) { bd = d; bi = i; }
    }
    const p = r.points[bi]; const dx = x - p.x, dz = z - p.z;
    const lateral = dx * r.lx[bi] + dz * r.lz[bi];
    const along = dx * r.tx[bi] + dz * r.tz[bi];
    let cum = r.cum[bi] + along;
    if (r.closed) cum = ((cum % r.length) + r.length) % r.length;
    else cum = clamp(cum, 0, r.length);
    return { idx: bi, dist: Math.sqrt(bd), lateral, cum, heading: Math.atan2(r.tx[bi], r.tz[bi]), route: r };
  }

  surfaceAtCar(x, z) {
    const info = this.roadInfo(x, z);
    if (info.onRoad) {
      if (info.route.surface === 'gravel') return { type: 'gravel', grip: 0.94, drag: 0.22, rough: 0.85, accel: 0.96, onRoad: true, route: info.route };
      return { type: 'asphalt', grip: 1.0, drag: 0.0, rough: 0.12, accel: 1.0, onRoad: true, route: info.route };
    }
    return { ...surfaceAt(x, z), onRoad: false };
  }

  // ---------- Weather response ----------
  setWetness(wet) {
    const w = clamp(wet, 0, 1);
    const M = this.materials;
    if (!M) return;
    M.asphalt.roughness = lerp(0.82, 0.27, w);
    M.asphalt.color.setScalar(lerp(1, 0.72, w));
    M.asphalt.envMapIntensity = lerp(0.55, 1.42, w);
    M.gravel.roughness = lerp(0.95, 0.66, w);
    M.gravel.color.setScalar(lerp(1, 0.8, w));
    M.gravel.envMapIntensity = lerp(0.35, 0.72, w);
    M.terrain.roughness = lerp(1.0, 0.84, w);
    M.terrain.color.setScalar(lerp(1, 0.82, w));
    M.terrain.envMapIntensity = lerp(0.45, 0.72, w);
    const cropDark = lerp(1, 0.86, w);
    M.lavender.color.setScalar(cropDark);
    M.vineyard.color.setScalar(cropDark);
    M.sunflower.color.setScalar(cropDark);
    M.shoulder.color.setScalar(lerp(1, 0.8, w));
    if (this.water) {
      M.water.roughness = lerp(0.06, 0.04, w);
    }
  }

  // ---------- Update ----------
  update(dt, time, camera, focus) {
    this.skyMesh.position.copy(camera.position);
    this.cloudShiftAcc = (this.cloudShiftAcc || 0) + dt * 0.006 * (this.windSpeed ?? 1);
    this.skyUniforms.cloudShift.value = this.cloudShiftAcc;
    if (this.flare) {
      this.flare.position.copy(camera.position).addScaledVector(this.sunDir, 1150);
    }
    if (this.lake) {
      this.materials.water.normalMap.offset.set(time * 0.012, time * 0.007);
    }
    updateScatterCulling(this.scatterMeshes, camera, dt || 0);
    if (this.softwareStaticLods.length) this.updateSoftwareStaticLod(camera);
    for (const a of this.animated) a(dt, time, camera);
    if (focus) {
      this.sun.position.copy(focus).addScaledVector(this.sunDir, 260);
      this.sun.target.position.copy(focus);
      this.sun.target.updateMatrixWorld();

      // Tighter, player-following shadow bounds avoid expensive shadow coverage
      // of the entire valley while keeping visible road and vehicle shadows crisp.
      const span = this.quality === 'high' || this.quality === 'ultra' ? 38 : 30;
      this.sun.shadow.camera.left = -span;
      this.sun.shadow.camera.right = span;
      this.sun.shadow.camera.top = span;
      this.sun.shadow.camera.bottom = -span;
      this.sun.shadow.camera.near = 80;
      this.sun.shadow.camera.far = 470;
      this.sun.shadow.camera.updateProjectionMatrix();
    }
  }
}
