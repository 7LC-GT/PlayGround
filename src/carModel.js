import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import * as TX from './textures.js';
import { addKestrelBodyKit } from './kestrelKit.js';
import { addKestrelInterior } from './kestrelInterior.js';

// ---------------------------------------------------------------------------
// High-detail GLB car assets:
//   2017 Nocturne GT3 (race + street variants)
//   2013 Kestrel R  (hero supercar with aero kit + optimised WebP textures)
// Every vehicle shares template geometry while keeping its own materials so
// paint and lamp state never leak between cars.
// ---------------------------------------------------------------------------
const CAR_MODEL_FILES = {
  'nocturne-race': 'models/nocturne-race.glb',
  'nocturne-street': 'models/nocturne-street.glb',
  'kestrel-r': 'models/kestrel-r.glb',
  vanguard: 'models/vanguard.glb',
  'sportster-gts': 'models/sportster-gts.glb',
  'arclight-e-hybrid': 'models/arclight.glb',
};
// Pre-baked vertex-clustered variants keep the silhouette, livery, materials
// and animated wheel/steering nodes while cutting hero-car triangles by ~4x.
const LOW_CAR_MODEL_FILES = {
  'kestrel-r': 'models/kestrel-r-low.glb',
  vanguard: 'models/vanguard-low.glb',
  'sportster-gts': 'models/sportster-gts-low.glb',
  'arclight-e-hybrid': 'models/arclight-low.glb',
};
const KESTREL_TEXTURE_FILES = {
  body: 'models/kestrel/body.webp',
  orm: 'models/kestrel/body-orm.webp',
  tireNormal: 'models/kestrel/tire-normal.webp',
  tireOrm: 'models/kestrel/tire-orm.webp',
};
const carTemplates = new Map();
let carPreload = null;
let lowSpecCars = false;

// Software rasterisers (and very weak GPUs) cannot afford full PBR/clearcoat
// fragment + vertex work for the hero car. Keep the same geometry, colours,
// textures and emissive lamps, but swap the heavy physical materials for
// lambert/phong equivalents. Real GPUs keep the full PBR path.
export function setLowSpecCars(on) { lowSpecCars = !!on; }

function toCheapCarMaterial(mat) {
  if (!mat || (!mat.isMeshStandardMaterial && !mat.isMeshPhysicalMaterial)) return mat;
  const name = mat.name || '';
  const common = {
    color: mat.color, map: mat.map || null, transparent: !!mat.transparent,
    opacity: mat.opacity, side: mat.side, vertexColors: !!mat.vertexColors,
    emissive: mat.emissive, emissiveIntensity: mat.emissiveIntensity,
    emissiveMap: mat.emissiveMap || null, alphaTest: mat.alphaTest || 0,
  };
  // Per-pixel Phong specular is expensive for SwiftShader, and every car's
  // bodywork fills a large part of the screen. Lambert keeps the mapped
  // paint, liveries, emissive lamps and fog while moving lighting to the
  // vertex stage, which is dramatically cheaper in software.
  const cheap = new THREE.MeshLambertMaterial({
    ...common,
    depthWrite: mat.depthWrite !== false,
    fog: mat.fog !== false,
  });
  cheap.name = name;
  if (mat.transparent) cheap.depthWrite = mat.depthWrite !== false;
  return cheap;
}

// Custom liveries reuse each car's authored livery/body artwork and recolour
// only its paint pixels, so decals, numbers and lamp details stay intact.
// Recoloured maps are cached per source texture + palette and shared by all
// instances of that colour scheme.
const liveryTextureCache = new WeakMap();
function recolorLiveryTexture(source, paintHex, stripeHex = null, opts = {}) {
  if (!source || !source.image || typeof document === 'undefined') return source;
  const neutral = opts.neutral === true;
  const preserveLights = opts.preserveLights === true;
  const key = `${paintHex}|${stripeHex ?? ''}|${neutral ? 1 : 0}|${preserveLights ? 1 : 0}`;
  let cache = liveryTextureCache.get(source);
  if (!cache) {
    cache = new Map();
    liveryTextureCache.set(source, cache);
  }
  if (cache.has(key)) return cache.get(key);
  try {
    const img = source.image;
    const w = img.width || img.naturalWidth || img.videoWidth || 0;
    const h = img.height || img.naturalHeight || img.videoHeight || 0;
    if (!w || !h) return source;
    const scale = Math.min(1, 1024 / Math.max(w, h));
    const cw = Math.max(1, Math.round(w * scale));
    const ch = Math.max(1, Math.round(h * scale));
    const canvas = document.createElement('canvas');
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, cw, ch);
    const pixels = ctx.getImageData(0, 0, cw, ch);
    const d = pixels.data;
    const pr = (paintHex >> 16) & 255;
    const pg = (paintHex >> 8) & 255;
    const pb = paintHex & 255;
    const hasStripe = stripeHex != null;
    const sr = hasStripe ? (stripeHex >> 16) & 255 : 0;
    const sg = hasStripe ? (stripeHex >> 8) & 255 : 0;
    const sb = hasStripe ? stripeHex & 255 : 0;
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i], g = d[i + 1], b = d[i + 2];
      // Original paint pixels are strongly red-dominant. Preserve very bright
      // saturated reds (baked tail lamps) on the Kestrel body map.
      const isPaint = r > 30 && r > g * 1.65 + 8 && r > b * 1.4 + 8;
      if (isPaint) {
        if (preserveLights && r > 185 && g < 85) continue;
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        const f = Math.min(1.35, Math.max(0.35, lum / 52));
        d[i] = Math.min(255, pr * f);
        d[i + 1] = Math.min(255, pg * f);
        d[i + 2] = Math.min(255, pb * f);
        continue;
      }
      if (hasStripe && neutral && r > 95 && g > 95 && b > 95) {
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        if (max > 0 && (max - min) / max < 0.18) {
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          const f = Math.min(1.25, Math.max(0.6, lum / 180));
          d[i] = Math.min(255, sr * f);
          d[i + 1] = Math.min(255, sg * f);
          d[i + 2] = Math.min(255, sb * f);
        }
      }
    }
    ctx.putImageData(pixels, 0, 0);
    const tex = new THREE.CanvasTexture(canvas);
    tex.name = `${source.name || 'livery'}-${paintHex.toString(16)}`;
    tex.colorSpace = source.colorSpace;
    tex.flipY = source.flipY;
    tex.wrapS = source.wrapS;
    tex.wrapT = source.wrapT;
    tex.magFilter = source.magFilter;
    tex.minFilter = source.minFilter;
    tex.anisotropy = source.anisotropy;
    tex.generateMipmaps = source.generateMipmaps;
    tex.channel = source.channel;
    tex.needsUpdate = true;
    cache.set(key, tex);
    return tex;
  } catch (err) {
    console.warn('[Car model] Livery recolour failed, using factory artwork.', err);
    return source;
  }
}

// Vanguard has no UVs on its solid-colour body, so its twin racing stripes
// are painted in the fragment shader from the car-local body coordinates.
function addTwinStripeLivery(mat, stripeHex) {
  if (!mat) return;
  const stripe = new THREE.Color(stripeHex);
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uLiveryStripe = { value: stripe };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vLiveryPos;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvLiveryPos = position;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vLiveryPos;\nuniform vec3 uLiveryStripe;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        {
          float ax = abs(vLiveryPos.x);
          float band = smoothstep(0.05, 0.065, ax) * (1.0 - smoothstep(0.16, 0.175, ax));
          float upper = smoothstep(0.34, 0.42, vLiveryPos.y);
          diffuseColor.rgb = mix(diffuseColor.rgb, uLiveryStripe, band * upper * 0.95);
        }`);
  };
  mat.customProgramCacheKey = () => 'vanguard-livery-twin-stripe';
  mat.needsUpdate = true;
}

// ---------------------------------------------------------------------------
// Template compaction
// The cooked GLBs contain one mesh per material per rigid part (26–31 draw
// calls per car). Before any car is cloned we bake the small non-paint
// materials into vertex-coloured bucket materials and collapse every rigid
// group down to a handful of shared meshes. The visual result is unchanged
// for the hero car and a big draw-call/triangle saving for traffic & rivals.
// ---------------------------------------------------------------------------
function makeBucketMaterial(name, opts = {}) {
  const mat = new THREE.MeshStandardMaterial({
    name, color: 0xffffff, vertexColors: true, roughness: 0.55, metalness: 0.25, envMapIntensity: 0.9,
    ...opts,
  });
  return mat;
}

function compactTemplate(gltf, key) {
  const scene = gltf.scene;
  scene.updateMatrixWorld(true);
  const isRace = key === 'nocturne-race';
  const body = scene.getObjectByName('Body');
  const wheels = ['FL', 'FR', 'RL', 'RR'].map((n) => ({
    pivot: scene.getObjectByName(`Wheel${n}`),
    spin: scene.getObjectByName(`Wheel${n}_Spin`),
  })).filter((w) => w.pivot && w.spin);

  const defaultColors = {
    Seats: 0x24211f,
    SteeringWheel: 0x15161a,
    Vents: 0x14161a,
    Underbody: 0x08090b,
    InteriorDark: 0x101115,
    Blower: 0x1b1d22,
    BlowerFlap: 0x6a6e77,
    LightHousing: 0x08090a,
    Metal: 0x9aa0aa,
  };
  const colorOf = (mesh) => {
    const mat = mesh.material;
    const name = mat?.name;
    if (name && defaultColors[name] != null && (!mat.color || mat.color.getHex() === 0xffffff)) {
      return new THREE.Color(defaultColors[name]);
    }
    return mat?.color ? mat.color.clone() : new THREE.Color(0x888888);
  };

  // Pull geometries out of a group and merge them into buckets.
  function compactGroup(group, bucketSpecs, extraItems = []) {
    const items = [];
    group.updateWorldMatrix(true, true);
    const inv = group.matrixWorld.clone().invert();
    for (const child of [...group.children]) {
      if (!child.isMesh) continue;
      child.updateWorldMatrix(true, false);
      items.push({ mesh: child, rel: new THREE.Matrix4().multiplyMatrices(inv, child.matrixWorld) });
      group.remove(child);
    }
    for (const ex of extraItems) {
      ex.mesh.updateWorldMatrix(true, false);
      items.push({ mesh: ex.mesh, rel: new THREE.Matrix4().multiplyMatrices(inv, ex.mesh.matrixWorld) });
      ex.from.remove(ex.mesh);
    }

    const byBucket = new Map();
    for (const it of items) {
      const matName = it.mesh.material?.name;
      let bucketKey = null;
      for (const [bKey, spec] of Object.entries(bucketSpecs)) {
        if (spec.sources.includes(matName)) { bucketKey = bKey; break; }
      }
      if (!bucketKey) {
        // Keep unexpected materials intact rather than losing parts.
        const key2 = matName || 'Misc';
        bucketSpecs[key2] = { keepMaterial: it.mesh.material, keepUv: !!it.mesh.material?.map, single: true };
        bucketKey = key2;
      }
      let arr = byBucket.get(bucketKey);
      if (!arr) { arr = []; byBucket.set(bucketKey, arr); }
      arr.push(it);
    }

    // The source GLBs use KHR_mesh_quantization (normalised int16 positions /
    // int8 normals). Baking a node matrix into those raw integer arrays
    // overflows, so decode every attribute to float32 first.
    const _v = new THREE.Vector3();
    const _n = new THREE.Vector3();
    function bakeGeometry(src, matrix, allowUv, color) {
      const posAttr = src.attributes.position;
      if (!posAttr) return null;
      const index = src.index ? src.index.array : null;
      const count = index ? index.length : posAttr.count;
      const positions = new Float32Array(count * 3);
      const normals = new Float32Array(count * 3);
      const uvs = allowUv ? new Float32Array(count * 2) : null;
      const colors = color ? new Float32Array(count * 3) : null;
      const normalMat = new THREE.Matrix3().getNormalMatrix(matrix);
      const nrmAttr = src.attributes.normal;
      const uvAttr = src.attributes.uv;
      for (let i = 0; i < count; i++) {
        const vi = index ? index[i] : i;
        _v.set(posAttr.getX(vi), posAttr.getY(vi), posAttr.getZ(vi)).applyMatrix4(matrix);
        positions[i * 3] = _v.x; positions[i * 3 + 1] = _v.y; positions[i * 3 + 2] = _v.z;
        if (nrmAttr) {
          _n.set(nrmAttr.getX(vi), nrmAttr.getY(vi), nrmAttr.getZ(vi)).applyMatrix3(normalMat);
          if (_n.lengthSq() > 1e-12) _n.normalize(); else _n.set(0, 1, 0);
        } else {
          _n.set(0, 1, 0);
        }
        normals[i * 3] = _n.x; normals[i * 3 + 1] = _n.y; normals[i * 3 + 2] = _n.z;
        if (uvs) {
          uvs[i * 2] = uvAttr ? uvAttr.getX(vi) : 0;
          uvs[i * 2 + 1] = uvAttr ? uvAttr.getY(vi) : 0;
        }
        if (colors) {
          colors[i * 3] = color.r; colors[i * 3 + 1] = color.g; colors[i * 3 + 2] = color.b;
        }
      }
      const out = new THREE.BufferGeometry();
      out.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      out.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
      if (uvs) out.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
      if (colors) out.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      return out;
    }

    for (const [bKey, list] of byBucket) {
      const spec = bucketSpecs[bKey];
      const geos = [];
      for (const it of list) {
        const mesh = it.mesh;
        const allowUv = !!spec.keepUv;
        const g = bakeGeometry(mesh.geometry, it.rel, allowUv, spec.color ? colorOf(mesh) : null);
        if (!g) continue;
        geos.push(g);
      }
      if (!geos.length) continue;
      const merged = geos.length === 1 ? geos[0] : mergeGeometries(geos, false);
      if (!merged) { console.warn('[Nocturne GT3] merge failed for', bKey); continue; }
      if (geos.length > 1) for (const g of geos) g.dispose();
      const mat = spec.keepMaterial || spec.material;
      const mesh = new THREE.Mesh(merged, mat);
      mesh.name = `Nocturne_${bKey}`;
      const cast = spec.cast !== undefined ? spec.cast : true;
      mesh.castShadow = cast;
      mesh.userData.castShadow = cast;
      mesh.receiveShadow = false;
      if (mat.name === 'Glass' || mat.name === 'LightGlass') mesh.renderOrder = 2;
      group.add(mesh);
    }
  }

  const bodyOpaque = makeBucketMaterial('BodyOpaque', { roughness: 0.52, metalness: 0.28 });
  const wheelSingle = makeBucketMaterial('WheelSpin', { roughness: 0.58, metalness: 0.38, envMapIntensity: 0.8 });
  const rimMetal = makeBucketMaterial('RimMetal', { roughness: 0.28, metalness: 0.82, envMapIntensity: 1.0 });

  // Gather all calipers from the wheel pivots so they can be baked into the
  // static body (a tiny 24–32 triangle part that used to cost 4 draw calls).
  const caliperExtras = [];
  for (const w of wheels) {
    const c = w.pivot.children.find((ch) => ch.isMesh && ch.material?.name === 'Caliper');
    if (c) caliperExtras.push({ mesh: c, from: w.pivot });
  }

  if (body) {
    const bodyBuckets = isRace ? {
      Paint: { sources: ['Paint'], keepMaterial: scene.getObjectByName('body_Paint')?.material || undefined, cast: true },
      BodyOpaque: { sources: ['LightHousing', 'Underbody', 'Metal', 'Blower', 'BlowerFlap', 'InteriorDark', 'Seats', 'SteeringWheel', 'Caliper'], color: true, material: bodyOpaque, cast: true },
      Vents: { sources: ['Vents'], keepUv: true, keepMaterial: scene.getObjectByName('body_Vents')?.material || undefined, cast: false },
      Glass: { sources: ['Glass'], keepMaterial: scene.getObjectByName('body_Glass')?.material || undefined, cast: false },
      LightGlass: { sources: ['LightGlass'], keepMaterial: scene.getObjectByName('body_LightGlass')?.material || undefined, cast: false },
      Headlight: { sources: ['Headlight'], keepMaterial: scene.getObjectByName('body_Headlight')?.material || undefined, keepUv: true, cast: false },
      Taillight: { sources: ['Taillight'], keepMaterial: scene.getObjectByName('body_Taillight')?.material || undefined, cast: false },
      Indicator: { sources: ['Indicator'], keepMaterial: scene.getObjectByName('body_Indicator')?.material || undefined, cast: false },
    } : {
      Paint: { sources: ['Paint'], cast: true },
      BodyOpaque: { sources: ['LightHousing', 'Underbody', 'Vents', 'Metal', 'Caliper'], color: true, material: bodyOpaque, cast: true },
      Glass: { sources: ['Glass'], cast: false },
      LightGlass: { sources: ['LightGlass'], cast: false },
      Headlight: { sources: ['Headlight'], keepUv: true, cast: false },
      Taillight: { sources: ['Taillight'], cast: false },
      Indicator: { sources: ['Indicator'], cast: false },
    };
    // Resolve kept materials from the actual meshes before we detach them.
    // Vertex-coloured buckets use their shared bucket material instead.
    const resolve = (spec) => {
      if (!spec.keepMaterial && !spec.color) {
        for (const child of body.children) {
          if (child.isMesh && spec.sources.includes(child.material?.name)) { spec.keepMaterial = child.material; return; }
        }
      }
    };
    for (const spec of Object.values(bodyBuckets)) resolve(spec);
    compactGroup(body, bodyBuckets, caliperExtras);
  }

  for (const w of wheels) {
    if (isRace) {
      const tyreMat = w.spin.children.find((ch) => ch.isMesh && ch.material?.name === 'Tyre')?.material;
      const wheelBuckets = {
        Tyre: { sources: ['Tyre'], keepMaterial: tyreMat, cast: true },
        RimMetal: { sources: ['Rim', 'BrakeDisc'], color: true, material: rimMetal, cast: false },
      };
      compactGroup(w.spin, wheelBuckets, []);
    } else {
      const wheelBuckets = {
        WheelSpin: { sources: ['Tyre', 'Rim', 'BrakeDisc', 'Caliper'], color: true, material: wheelSingle, cast: false },
      };
      compactGroup(w.spin, wheelBuckets, []);
    }
  }
  return scene;
}

async function loadKestrelTemplate(loader, base) {
  const texLoader = new THREE.TextureLoader();
  const loadTex = async (file, srgb) => {
    const tex = await texLoader.loadAsync(`${base}${file}`);
    tex.flipY = false;
    tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    // Anisotropic filtering is emulated in software; skip it on low-spec cars.
    tex.anisotropy = lowSpecCars ? 1 : 4;
    tex.needsUpdate = true;
    return tex;
  };
  const [gltf, wheelGltf, body, orm, tireNormal, tireOrm] = await Promise.all([
    loader.loadAsync(`${base}${lowSpecCars ? LOW_CAR_MODEL_FILES['kestrel-r'] : CAR_MODEL_FILES['kestrel-r']}`),
    loader.loadAsync(`${base}models/${lowSpecCars ? 'kestrel-steering-wheel-low.glb' : 'kestrel-steering-wheel.glb'}`).catch((err) => {
      console.warn('[Car model] Could not load Kestrel steering wheel, using fallback.', err);
      return null;
    }),
    loadTex(KESTREL_TEXTURE_FILES.body, true),
    loadTex(KESTREL_TEXTURE_FILES.orm, false),
    loadTex(KESTREL_TEXTURE_FILES.tireNormal, false),
    loadTex(KESTREL_TEXTURE_FILES.tireOrm, false),
  ]);
  return {
    kind: 'kestrel',
    scene: gltf.scene,
    wheel: wheelGltf?.scene || null,
    textures: { body, orm, tireNormal, tireOrm },
  };
}

export function preloadCarModels() {
  if (carPreload) return carPreload;
  carPreload = (async () => {
    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    const base = import.meta.env.BASE_URL || '/';
    const jobs = Object.entries(CAR_MODEL_FILES).map(async ([key, file]) => {
      try {
        const modelFile = lowSpecCars && LOW_CAR_MODEL_FILES[key] ? LOW_CAR_MODEL_FILES[key] : file;
        const template = key === 'kestrel-r'
          ? await loadKestrelTemplate(loader, base)
          : key === 'vanguard'
            ? { kind: 'vanguard', scene: (await loader.loadAsync(`${base}${modelFile}`)).scene }
            : key === 'sportster-gts'
              ? { kind: 'sportster', scene: (await loader.loadAsync(`${base}${modelFile}`)).scene }
              : key === 'arclight-e-hybrid'
                ? { kind: 'arclight', scene: (await loader.loadAsync(`${base}${modelFile}`)).scene }
                : { scene: compactTemplate(await loader.loadAsync(`${base}${file}`), key) };
        carTemplates.set(key, template);
      } catch (err) {
        console.warn(`[Car model] Could not load ${key}, using fallback model.`, err);
      }
    });
    await Promise.all(jobs);
  })();
  return carPreload;
}

function createKestrelCarModel(template, opts = {}) {
  const root = template.scene.clone(true);
  const t = template.textures;
  const customLivery = (opts.livery || 'factory') !== 'factory';
  const paintMap = customLivery
    ? recolorLiveryTexture(t.body, opts.color ?? 0x8a1322, null, { preserveLights: true })
    : t.body;
  const makeMat = (Ctor, params) => {
    const full = new Ctor(params);
    if (!lowSpecCars) return full;
    const cheap = toCheapCarMaterial(full);
    if (cheap !== full) full.dispose();
    return cheap;
  };

  // The optimised Kestrel diffuse already carries the burgundy paint, livery
  // and lamp art, so the base colour stays white instead of tinting it twice.
  const paint = makeMat(THREE.MeshPhysicalMaterial, {
    name: 'KestrelPaint', map: paintMap, aoMap: t.orm, roughnessMap: t.orm, metalnessMap: t.orm,
    roughness: 1, metalness: 1, clearcoat: 0.9, clearcoatRoughness: 0.07, envMapIntensity: 1.4,
  });
  // The baked paint map is authored for PBR lighting. On software fallbacks the
  // environment reflections are gone, so a low self-lit contribution keeps the
  // burgundy body and livery readable instead of collapsing to black.
  if (lowSpecCars) {
    paint.emissiveMap = paintMap;
    paint.emissive = new THREE.Color(0xffffff);
    paint.emissiveIntensity = 0.32;
    paint.needsUpdate = true;
  }
  const tire = makeMat(THREE.MeshStandardMaterial, {
    name: 'KestrelTire', color: 0x161616, normalMap: t.tireNormal, aoMap: t.tireOrm,
    roughnessMap: t.tireOrm, metalnessMap: t.tireOrm, roughness: 1, metalness: 1, envMapIntensity: 0.6,
  });
  const glass = makeMat(THREE.MeshPhysicalMaterial, {
    name: 'KestrelGlass', color: 0x0b2025, transparent: true, opacity: 0.74, roughness: 0.04,
    metalness: 0.1, clearcoat: 1, envMapIntensity: 1.9, depthWrite: false, side: THREE.DoubleSide,
  });
  const carbon = makeMat(THREE.MeshPhysicalMaterial, {
    name: 'KestrelCarbon', color: 0x0b0d11, metalness: 0.5, roughness: 0.3, clearcoat: 0.75,
    clearcoatRoughness: 0.14, envMapIntensity: 1.35,
  });
  const accent = makeMat(THREE.MeshPhysicalMaterial, {
    name: 'KestrelAccent', color: opts.accent ?? 0xd7b56d, metalness: 0.72, roughness: 0.24,
    clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.5,
  });
  const interiorAccentColor = customLivery ? (opts.accent ?? 0xd7b56d) : 0xe8c57e;
  const tailMat = makeMat(THREE.MeshStandardMaterial, {
    name: 'KestrelTaillight', color: 0x5a0606, emissive: 0xff1a12, emissiveIntensity: 3.2,
    roughness: 0.3, metalness: 0.1,
  });
  // Remastered cockpit materials (used only by the player's Kestrel).
  const leather = makeMat(THREE.MeshPhysicalMaterial, {
    name: 'KestrelLeather', color: 0x3e434e, roughness: 0.66, metalness: 0.06,
    clearcoat: 0.10, clearcoatRoughness: 0.5, envMapIntensity: 0.9,
    emissive: 0x181b22, emissiveIntensity: 0.85,
  });
  const alcantara = makeMat(THREE.MeshPhysicalMaterial, {
    name: 'KestrelAlcantara', color: 0x631822, roughness: 0.9, metalness: 0.02,
    envMapIntensity: 0.65, emissive: 0x20070d, emissiveIntensity: 0.8,
  });
  const interiorMetal = makeMat(THREE.MeshStandardMaterial, {
    name: 'KestrelInteriorMetal', color: 0x8a919d, metalness: 0.72, roughness: 0.3,
    envMapIntensity: 1.25, emissive: 0x101216, emissiveIntensity: 0.7,
  });
  const interiorCarbon = makeMat(THREE.MeshPhysicalMaterial, {
    name: 'KestrelInteriorCarbon', color: 0x242932, metalness: 0.5, roughness: 0.34,
    clearcoat: 0.8, clearcoatRoughness: 0.18, envMapIntensity: 1.15,
    emissive: 0x0b0c0f, emissiveIntensity: 0.85,
  });
  const interiorAccent = makeMat(THREE.MeshPhysicalMaterial, {
    name: 'KestrelInteriorAccent', color: interiorAccentColor, metalness: 0.45, roughness: 0.3,
    clearcoat: 0.7, clearcoatRoughness: 0.2, envMapIntensity: 1.35,
    emissive: customLivery ? new THREE.Color(interiorAccentColor).multiplyScalar(0.28) : 0x3b2a12,
    emissiveIntensity: 0.8,
  });
  const interiorGlow = new THREE.MeshBasicMaterial({
    name: 'KestrelInteriorGlow', color: 0xffc46b, toneMapped: false,
  });
  // The source shell bakes its lamp lenses into the body map; these stand-ins
  // keep the shared headlamp/indicator/reverse update paths safe.
  const stubMat = (name) => makeMat(THREE.MeshStandardMaterial, { name, color: 0x000000, roughness: 0.45 });
  const headMat = stubMat('Headlight');
  const drlMat = stubMat('DRL');
  const reverseMat = stubMat('Reverse');
  const amberMat = stubMat('Indicator');

  const matsBySource = { car_body: paint, car_tire: tire, car_glass: glass };
  root.traverse((o) => {
    if (!o.isMesh) return;
    const src = o.material?.name || '';
    o.material = matsBySource[src] || paint;
    o.castShadow = src !== 'car_glass';
    o.receiveShadow = false;
    if (src === 'car_glass') o.renderOrder = 2;
    o.userData.castShadow = o.castShadow;
  });

  const body = root.getObjectByName('Body') || root;
  const wheels = [];
  const wheelDefs = [
    ['FL', true, -1], ['FR', true, 1], ['RL', false, -1], ['RR', false, 1],
  ];
  for (const [name, front, outer] of wheelDefs) {
    const pivot = root.getObjectByName(`Wheel${name}`);
    const spin = root.getObjectByName(`Wheel${name}_Spin`);
    if (pivot && spin) wheels.push({ pivot, spin, outer, front });
  }

  const kitMeshes = addKestrelBodyKit(body, { carbon, accent, tail: tailMat }, { lowSpec: lowSpecCars });
  const interior = opts.isPlayer !== false
    ? addKestrelInterior(body, {
      leather, alcantara, metal: interiorMetal, carbon: interiorCarbon, accent: interiorAccent,
      glow: interiorGlow, lowSpec: lowSpecCars,
    }, { wheel: template.wheel, lowSpec: lowSpecCars })
    : null;
  const ownedMats = new Set([
    paint, tire, glass, carbon, accent, tailMat, headMat, drlMat, reverseMat, amberMat,
    leather, alcantara, interiorMetal, interiorCarbon, interiorAccent, interiorGlow,
  ]);

  return {
    root, body, wheels,
    mats: {
      paint, tailMat, reverseMat, headMat, drlMat, glass,
      accentMat: accent, amberMat,
    },
    dims: { length: 4.74, width: 2.28, height: 1.39 },
    steering: interior?.steering || null,
    interior,
    // Camera anchors tuned to the low mid-engine cabin (metres above the
    // terrain-relative camera base, plus the cabin offset for the cockpit).
    camProfile: {
      hood: { z: 0.86, y: 0.82 },
      interior: { x: 0.32, z: -0.02, y: 0.83 },
      cinematic: { dist: 7.7, height: 1.28, lookY: 0.5 },
    },
    dispose() {
      interior?.dispose();
      for (const m of ownedMats) m.dispose();
      for (const mesh of kitMeshes) mesh.geometry?.dispose();
    },
  };
}

// 2018 Veltrix Vanguard: the converted VANGUARD-F asset keeps its full
// cockpit, detailed engine bay, separate spinning wheels and fixed calipers.
function createVanguardCarModel(template, opts = {}) {
  const root = template.scene.clone(true);
  const customLivery = (opts.livery || 'factory') !== 'factory';
  const baseMats = new Map();
  template.scene.traverse((o) => {
    if (o.isMesh && o.material && !baseMats.has(o.material.name)) baseMats.set(o.material.name, o.material);
  });
  const ownedMats = new Set();
  const fit = (mat, clone = false) => {
    let m = clone ? mat.clone() : mat;
    if (clone) ownedMats.add(m);
    if (lowSpecCars) {
      const cheap = toCheapCarMaterial(m);
      if (cheap !== m) {
        ownedMats.delete(m);
        m.dispose();
        ownedMats.add(cheap);
        return cheap;
      }
    }
    return m;
  };

  const { color = 0x1c54c4 } = opts;
  const paintSource = baseMats.get('Paint') || new THREE.MeshPhysicalMaterial({
    color, metalness: 0.72, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.06,
  });
  const paint = fit(paintSource, true);
  paint.name = 'Paint';
  paint.color.set(color);
  if (customLivery) addTwinStripeLivery(paint, opts.stripe ?? 0xf4f1e8);
  if (lowSpecCars) {
    paint.emissive = paint.color.clone().multiplyScalar(0.18);
    paint.needsUpdate = true;
  }

  const headMat = fit(baseMats.get('Headlight')?.clone() || new THREE.MeshStandardMaterial({
    color: 0xe8f2ff, emissive: 0xd6e8ff,
  }), false);
  if (!ownedMats.has(headMat)) ownedMats.add(headMat);
  headMat.name = 'Headlight';
  headMat.emissiveIntensity = 5.2;
  const tailMat = fit(baseMats.get('Taillight')?.clone() || new THREE.MeshStandardMaterial({
    color: 0x5c0606, emissive: 0xff1a12,
  }), false);
  if (!ownedMats.has(tailMat)) ownedMats.add(tailMat);
  tailMat.name = 'Taillight';
  tailMat.emissiveIntensity = 2.8;
  const amberMat = fit(baseMats.get('Indicator')?.clone() || new THREE.MeshStandardMaterial({
    color: 0xffa63a, emissive: 0xff7a1a,
  }), false);
  if (!ownedMats.has(amberMat)) ownedMats.add(amberMat);
  amberMat.name = 'Indicator';
  amberMat.emissiveIntensity = 1.7;

  const glassSource = baseMats.get('Glass') || new THREE.MeshPhysicalMaterial({
    color: 0x0a1822, transparent: true, opacity: 0.58, roughness: 0.05,
  });
  const glass = fit(glassSource, false);
  if (!ownedMats.has(glass)) ownedMats.add(glass);
  glass.name = 'Glass';
  glass.depthWrite = false;
  glass.needsUpdate = true;

  // Stand-ins for the legacy update paths (the Vanguard has one combined
  // headlamp assembly and no separate reverse/DRL lenses).
  const drlMat = new THREE.MeshStandardMaterial({ name: 'DRL', color: 0x000000, roughness: 0.45 });
  const reverseMat = new THREE.MeshStandardMaterial({ name: 'Reverse', color: 0x000000, roughness: 0.45 });
  ownedMats.add(drlMat);
  ownedMats.add(reverseMat);

  // Per-car calipers and interior trim follow the livery accent.
  const caliperBase = baseMats.get('Caliper');
  const caliper = fit(caliperBase ? caliperBase.clone() : new THREE.MeshStandardMaterial({
    name: 'Caliper', color: 0xc0281c, metalness: 0.35, roughness: 0.3,
  }), false);
  if (!ownedMats.has(caliper)) ownedMats.add(caliper);
  caliper.name = 'Caliper';
  if (customLivery) caliper.color.set(opts.accent ?? opts.color ?? 0xd7b56d);

  const interiorAccentBase = baseMats.get('InteriorAccent');
  const interiorAccentMat = fit(interiorAccentBase ? interiorAccentBase.clone() : new THREE.MeshStandardMaterial({
    name: 'InteriorAccent', color: 0x17356f, metalness: 0.35, roughness: 0.36,
  }), false);
  if (!ownedMats.has(interiorAccentMat)) ownedMats.add(interiorAccentMat);
  interiorAccentMat.name = 'InteriorAccent';
  if (customLivery) {
    const trimColor = opts.accent ?? opts.stripe ?? 0xd7b56d;
    interiorAccentMat.color.set(trimColor);
    interiorAccentMat.emissive = new THREE.Color(trimColor).multiplyScalar(0.22);
    interiorAccentMat.emissiveIntensity = 0.65;
  } else {
    // Keep the factory cabin trim boosted exactly as the shared interior tune.
    interiorAccentMat.emissive = new THREE.Color(0x17356f);
    interiorAccentMat.emissiveIntensity = 0.75;
  }
  interiorAccentMat.needsUpdate = true;

  // Slight self-lit base keeps the dark cabin trims readable at dusk and in
  // the cockpit camera without washing out the dashboard shapes.
  const interiorTune = {
    InteriorLeather: [0x15171c, 0.55],
    InteriorAlcantara: [0x1a1e26, 0.5],
    InteriorTrim: [0x0c0e12, 0.6],
    InteriorAccent: [0x17356f, 0.75],
    Chrome: [0x24272d, 0.25],
    DarkMetal: [0x15181d, 0.25],
  };

  const overrides = new Map([
    ['Paint', paint],
    ['Headlight', headMat],
    ['Taillight', tailMat],
    ['Indicator', amberMat],
    ['Caliper', caliper],
    ['InteriorAccent', interiorAccentMat],
  ]);
  const cheapCache = new Map();
  const tuned = new Set();
  const cabinMeshes = [];
  root.traverse((o) => {
    if (!o.isMesh) return;
    const mat = o.material;
    const name = mat?.name || '';
    if (/Interior/i.test(name) || /Interior/i.test(o.name || '')) cabinMeshes.push(o);
    if (overrides.has(name)) o.material = overrides.get(name);
    else if (lowSpecCars && mat) {
      let cm = cheapCache.get(mat);
      if (!cm) {
        cm = toCheapCarMaterial(mat);
        if (cm !== mat) ownedMats.add(cm);
        cheapCache.set(mat, cm);
      }
      o.material = cm;
    } else if (mat && interiorTune[name] && !tuned.has(mat)) {
      const [em, inten] = interiorTune[name];
      mat.emissive = new THREE.Color(em);
      mat.emissiveIntensity = inten;
      mat.needsUpdate = true;
      tuned.add(mat);
    }
    const noShadow = name === 'Glass' || name === 'Headlight' || name === 'Taillight'
      || name === 'Indicator' || name === 'LicensePlate';
    o.castShadow = !noShadow;
    o.receiveShadow = false;
    if (name === 'Glass') o.renderOrder = 2;
    o.userData.castShadow = o.castShadow;
  });

  const body = root.getObjectByName('Body') || root;
  const wheels = [];
  const wheelDefs = [
    ['FL', true, -1], ['FR', true, 1], ['RL', false, -1], ['RR', false, 1],
  ];
  for (const [name, front, outer] of wheelDefs) {
    const pivot = root.getObjectByName(`Wheel${name}`);
    const spin = root.getObjectByName(`Wheel${name}_Spin`);
    if (pivot && spin) wheels.push({ pivot, spin, outer, front });
  }

  const steeringSpin = root.getObjectByName('SteeringSpin');
  const steering = steeringSpin ? { spin: steeringSpin } : null;

  // Soft cabin fill light for the driver's footwell and dashboard. Every
  // extra light re-shades every pixel of the software rasteriser, and the
  // cabin is hidden outside the cockpit camera there anyway.
  const cabinLight = new THREE.PointLight(0xffd7b4, 0.55, 2.6, 2);
  cabinLight.position.set(0.42, 0.95, 0.02);
  if (!lowSpecCars) body.add(cabinLight);

  return {
    root, body, wheels,
    mats: {
      paint, tailMat, reverseMat, headMat, drlMat, glass,
      accentMat: caliper, amberMat,
    },
    dims: { length: 4.64, width: 1.98, height: 1.24 },
    cabinMeshes,
    steering,
    camProfile: {
      hood: { z: 0.88, y: 0.78 },
      interior: { x: -0.42, z: -0.16, y: 0.88 },
      cinematic: { dist: 7.4, height: 1.22, lookY: 0.46 },
    },
    dispose() {
      for (const m of ownedMats) m.dispose();
      cabinLight.dispose?.();
    },
  };
}

// 2017 Sportster GTS: the converted Rayback Mohawk race coupe. It keeps the
// baked red livery, detailed V8 bay, separate spinning wheels and lamp
// clusters. The low-spec GLB embeds only the livery map and bakes the other
// materials to flat colours so software rasterisers stay fast.
function createSportsterCarModel(template, opts = {}) {
  const root = template.scene.clone(true);
  const customLivery = (opts.livery || 'factory') !== 'factory';
  const baseMats = new Map();
  template.scene.traverse((o) => {
    if (o.isMesh && o.material && !baseMats.has(o.material.name)) baseMats.set(o.material.name, o.material);
  });
  const ownedMats = new Set();
  const { color = 0x9b1c24 } = opts;
  const cheapCache = new Map();
  const cheap = (mat) => {
    let cm = cheapCache.get(mat);
    if (!cm) {
      cm = toCheapCarMaterial(mat);
      if (cm !== mat) ownedMats.add(cm);
      cheapCache.set(mat, cm);
    }
    return cm;
  };
  const ownOverride = (source, fallback) => {
    const base = source ? source.clone() : fallback;
    ownedMats.add(base);
    if (!lowSpecCars) return base;
    const cm = toCheapCarMaterial(base);
    if (cm !== base) {
      ownedMats.delete(base);
      base.dispose();
      ownedMats.add(cm);
    }
    return cm;
  };

  const paint = ownOverride(baseMats.get('Paintjob'), new THREE.MeshPhysicalMaterial({
    color, metalness: 0.3, roughness: 0.28, clearcoat: 0.75, clearcoatRoughness: 0.12,
  }));
  paint.name = 'Paint';
  if (paint.map) {
    // The livery map already carries the paint and stripes; keep it untinted
    // so the white graphics stay crisp. Custom schemes recolour only the red
    // paint and grey stripe/graphic pixels, preserving the logos and numbers.
    paint.color.setRGB(1, 1, 1);
    if (customLivery) {
      paint.map = recolorLiveryTexture(paint.map, color, opts.stripe ?? null, {
        neutral: opts.stripe != null,
      });
      paint.needsUpdate = true;
    }
    if (lowSpecCars) {
      paint.emissiveMap = paint.map;
      paint.emissive = new THREE.Color(0xffffff);
      paint.emissiveIntensity = 0.3;
      paint.needsUpdate = true;
    }
  } else {
    paint.color.set(color);
  }

  const headMat = ownOverride(baseMats.get('Headlight'), new THREE.MeshStandardMaterial({
    color: 0xe8f2ff, emissive: 0xd6e8ff, roughness: 0.2,
  }));
  headMat.name = 'Headlight';
  headMat.emissiveIntensity = 5.2;

  const tailMat = ownOverride(baseMats.get('Taillight'), new THREE.MeshStandardMaterial({
    color: 0x5c0606, emissive: 0xff1a12, roughness: 0.18,
  }));
  tailMat.name = 'Taillight';
  tailMat.depthWrite = false;
  tailMat.emissiveIntensity = 2.8;

  const glass = ownOverride(baseMats.get('Glass'), new THREE.MeshPhysicalMaterial({
    color: 0x0a1822, transparent: true, opacity: 0.5, roughness: 0.05,
  }));
  glass.name = 'Glass';
  glass.depthWrite = false;
  glass.needsUpdate = true;

  // Stand-ins for the legacy DRL / reverse / indicator update paths.
  const drlMat = new THREE.MeshStandardMaterial({ name: 'DRL', color: 0x000000, roughness: 0.45 });
  const reverseMat = new THREE.MeshStandardMaterial({ name: 'Reverse', color: 0x000000, roughness: 0.45 });
  const amberMat = new THREE.MeshStandardMaterial({ name: 'Indicator', color: 0x000000, roughness: 0.45 });
  ownedMats.add(drlMat);
  ownedMats.add(reverseMat);
  ownedMats.add(amberMat);

  const liveryPart = (name, colorHex) => {
    const source = baseMats.get(name);
    const mat = source ? source.clone() : new THREE.MeshStandardMaterial({ name });
    ownedMats.add(mat);
    if (source?.map) {
      mat.map = recolorLiveryTexture(source.map, colorHex, null, {});
      mat.color.setRGB(1, 1, 1);
    } else {
      mat.color.setHex(colorHex);
    }
    mat.needsUpdate = true;
    if (lowSpecCars) {
      const cm = toCheapCarMaterial(mat);
      if (cm !== mat) {
        ownedMats.delete(mat);
        mat.dispose();
        ownedMats.add(cm);
        cm.name = name;
        return cm;
      }
    }
    return mat;
  };

  const overrides = new Map([
    ['Paintjob', paint],
    ['Headlight', headMat],
    ['Taillight', tailMat],
    ['Glass', glass],
  ]);
  if (customLivery) {
    const accent = opts.accent ?? 0xd7b56d;
    overrides.set('Frame', liveryPart('Frame', accent));
    overrides.set('Klotz', liveryPart('Klotz', accent));
  }
  root.traverse((o) => {
    if (!o.isMesh) return;
    const mat = o.material;
    const name = mat?.name || '';
    if (overrides.has(name)) o.material = overrides.get(name);
    else if (lowSpecCars && mat) o.material = cheap(mat);
    const finalName = o.material?.name || name;
    const noShadow = finalName === 'Glass' || finalName === 'Headlight' || finalName === 'Taillight';
    o.castShadow = !noShadow;
    o.receiveShadow = false;
    if (finalName === 'Glass' || finalName === 'Taillight') o.renderOrder = 2;
    o.userData.castShadow = o.castShadow;
  });

  const body = root.getObjectByName('Body') || root;
  const wheels = [];
  const wheelDefs = [
    ['FL', true, -1], ['FR', true, 1], ['RL', false, -1], ['RR', false, 1],
  ];
  for (const [name, front, outer] of wheelDefs) {
    const pivot = root.getObjectByName(`Wheel${name}`);
    const spin = root.getObjectByName(`Wheel${name}_Spin`);
    if (pivot && spin) wheels.push({ pivot, spin, outer, front });
  }

  return {
    root, body, wheels,
    mats: {
      paint, tailMat, reverseMat, headMat, drlMat, glass,
      accentMat: paint, amberMat,
    },
    dims: { length: 4.66, width: 2.29, height: 1.39 },
    camProfile: {
      hood: { z: 0.88, y: 0.86 },
      interior: { x: -0.38, z: -0.12, y: 0.9 },
      cinematic: { dist: 7.5, height: 1.26, lookY: 0.52 },
    },
    dispose() {
      for (const m of ownedMats) m.dispose();
    },
  };
}

// 2027 Arclight E Hybrid: the converted supercar coupe. It carries a carbon
// aero shell, tinted canopy, lamp clusters and separate spinning wheels with
// fixed brake calipers. Carbon weave and tyre textures come from the full GLB;
// the low-spec variant embeds flat colours instead.
function addArclightStripeLivery(mat, stripeHex) {
  if (!mat) return;
  const stripe = new THREE.Color(stripeHex);
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uLiveryStripe = { value: stripe };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vArclightPos;\nvarying vec3 vArclightNrm;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvArclightPos = position;\nvArclightNrm = normal;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vArclightPos;\nvarying vec3 vArclightNrm;\nuniform vec3 uLiveryStripe;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        {
          vec3 n = normalize(vArclightNrm);
          float top = smoothstep(0.35, 0.65, n.y);
          float ax = abs(vArclightPos.x);
          float band = smoothstep(0.045, 0.06, ax) * (1.0 - smoothstep(0.15, 0.17, ax));
          diffuseColor.rgb = mix(diffuseColor.rgb, uLiveryStripe, band * top * 0.92);
        }`);
  };
  mat.customProgramCacheKey = () => 'arclight-livery-twin-stripe';
  mat.needsUpdate = true;
}

function createArclightCarModel(template, opts = {}) {
  const root = template.scene.clone(true);
  const customLivery = (opts.livery || 'factory') !== 'factory';
  const baseMats = new Map();
  template.scene.traverse((o) => {
    if (o.isMesh && o.material && !baseMats.has(o.material.name)) baseMats.set(o.material.name, o.material);
  });
  const ownedMats = new Set();
  const { color = 0xc82024 } = opts;
  const ownOverride = (source, fallback, configure) => {
    let mat = source ? source.clone() : fallback;
    if (configure) configure(mat);
    if (lowSpecCars) {
      const cm = toCheapCarMaterial(mat);
      if (cm !== mat) {
        mat.dispose();
        mat = cm;
      }
    }
    ownedMats.add(mat);
    return mat;
  };

  const paint = ownOverride(baseMats.get('Paint'), new THREE.MeshPhysicalMaterial({
    color, metalness: 0.62, roughness: 0.24, clearcoat: 1.0, clearcoatRoughness: 0.06, envMapIntensity: 1.35,
  }), (mat) => {
    mat.name = 'Paint';
    mat.color.set(color);
    mat.metalness = 0.62;
    mat.roughness = 0.24;
    if ('clearcoat' in mat) {
      mat.clearcoat = 1.0;
      mat.clearcoatRoughness = 0.06;
    }
    if (customLivery) addArclightStripeLivery(mat, opts.stripe ?? 0xf4f1e8);
    if (lowSpecCars) {
      mat.emissive = mat.color.clone().multiplyScalar(0.16);
      mat.emissiveIntensity = 0.85;
      mat.needsUpdate = true;
    }
  });

  const canopy = ownOverride(baseMats.get('Canopy'), new THREE.MeshPhysicalMaterial({
    color: 0x090c10, metalness: 0.45, roughness: 0.08, clearcoat: 1.0, clearcoatRoughness: 0.03, envMapIntensity: 1.6,
  }), (mat) => {
    mat.name = 'GlassCanopy';
    mat.color.set(0x090c10);
    mat.metalness = 0.45;
    mat.roughness = 0.08;
    if ('clearcoat' in mat) {
      mat.clearcoat = 1.0;
      mat.clearcoatRoughness = 0.03;
    }
    mat.envMapIntensity = 1.6;
    mat.needsUpdate = true;
  });

  const glass = ownOverride(baseMats.get('Glass'), new THREE.MeshPhysicalMaterial({
    color: 0x0b1620, transparent: true, opacity: 0.52, roughness: 0.05, metalness: 0.1, clearcoat: 1.0, envMapIntensity: 1.8,
  }), (mat) => {
    mat.name = 'Glass';
    mat.color.set(0x0b1620);
    mat.transparent = true;
    mat.opacity = 0.52;
    mat.roughness = 0.05;
    mat.metalness = 0.1;
    mat.depthWrite = false;
    mat.side = THREE.DoubleSide;
    mat.needsUpdate = true;
  });

  const headMat = ownOverride(baseMats.get('Headlight'), new THREE.MeshStandardMaterial({
    color: 0xe8f2ff, emissive: 0xd6e8ff, roughness: 0.2,
  }), (mat) => {
    mat.name = 'Headlight';
    mat.color.set(0xe8f2ff);
    mat.emissive = new THREE.Color(0xd6e8ff);
    mat.emissiveIntensity = 5.2;
    mat.roughness = 0.2;
    mat.metalness = 0.1;
    mat.toneMapped = false;
    mat.needsUpdate = true;
  });

  const tailMat = ownOverride(baseMats.get('Taillight'), new THREE.MeshStandardMaterial({
    color: 0x5c0606, emissive: 0xff1a12, roughness: 0.18,
  }), (mat) => {
    mat.name = 'Taillight';
    mat.color.set(0x5c0606);
    mat.emissive = new THREE.Color(0xff1a12);
    mat.emissiveIntensity = 2.8;
    mat.roughness = 0.18;
    mat.metalness = 0.1;
    mat.transparent = false;
    mat.opacity = 1;
    mat.depthWrite = false;
    mat.toneMapped = false;
    mat.needsUpdate = true;
  });

  const accentColor = customLivery ? (opts.accent ?? 0xd7b56d) : null;
  const caliper = ownOverride(baseMats.get('Caliper'), new THREE.MeshStandardMaterial({
    color: 0xd9772c, metalness: 0.7, roughness: 0.28,
  }), (mat) => {
    mat.name = 'Caliper';
    if (accentColor != null) mat.color.set(accentColor);
    if (lowSpecCars) {
      mat.emissive = mat.color.clone().multiplyScalar(0.18);
      mat.emissiveIntensity = 0.7;
    }
    mat.needsUpdate = true;
  });

  const accent = ownOverride(baseMats.get('Accent'), new THREE.MeshStandardMaterial({
    color: 0xb88a4f, metalness: 1.0, roughness: 0.2,
  }), (mat) => {
    mat.name = 'Accent';
    if (accentColor != null) mat.color.set(accentColor);
    if (lowSpecCars) {
      mat.emissive = mat.color.clone().multiplyScalar(0.18);
      mat.emissiveIntensity = 0.65;
    }
    mat.needsUpdate = true;
  });

  const drlMat = new THREE.MeshStandardMaterial({ name: 'DRL', color: 0x000000, roughness: 0.45 });
  const reverseMat = new THREE.MeshStandardMaterial({ name: 'Reverse', color: 0x000000, roughness: 0.45 });
  const amberMat = new THREE.MeshStandardMaterial({ name: 'Indicator', color: 0x000000, roughness: 0.45 });
  ownedMats.add(drlMat);
  ownedMats.add(reverseMat);
  ownedMats.add(amberMat);

  const overrides = new Map([
    ['Paint', paint],
    ['Canopy', canopy],
    ['Glass', glass],
    ['Headlight', headMat],
    ['Taillight', tailMat],
    ['TailLens', tailMat],
    ['Caliper', caliper],
    ['Accent', accent],
  ]);
  const cheapCache = new Map();
  root.traverse((o) => {
    if (!o.isMesh) return;
    const mat = o.material;
    const name = mat?.name || '';
    if (overrides.has(name)) o.material = overrides.get(name);
    else if (lowSpecCars && mat) {
      let cm = cheapCache.get(mat);
      if (!cm) {
        cm = toCheapCarMaterial(mat);
        if (cm !== mat) ownedMats.add(cm);
        cheapCache.set(mat, cm);
      }
      o.material = cm;
    }
    const finalName = o.material?.name || name;
    const noShadow = finalName === 'Glass' || finalName === 'GlassCanopy'
      || finalName === 'Headlight' || finalName === 'Taillight';
    o.castShadow = !noShadow;
    o.receiveShadow = false;
    if (finalName === 'Glass' || finalName === 'Taillight') o.renderOrder = 2;
    o.userData.castShadow = o.castShadow;
  });

  const body = root.getObjectByName('Body') || root;
  const wheels = [];
  const wheelDefs = [
    ['FL', true, -1], ['FR', true, 1], ['RL', false, -1], ['RR', false, 1],
  ];
  for (const [name, front, outer] of wheelDefs) {
    const pivot = root.getObjectByName(`Wheel${name}`);
    const spin = root.getObjectByName(`Wheel${name}_Spin`);
    if (pivot && spin) wheels.push({ pivot, spin, outer, front });
  }

  return {
    root, body, wheels,
    mats: {
      paint, tailMat, reverseMat, headMat, drlMat, glass,
      accentMat: caliper, amberMat,
    },
    dims: { length: 4.51, width: 2.04, height: 1.16 },
    camProfile: {
      hood: { z: 0.78, y: 0.82 },
      interior: { x: -0.32, z: -0.14, y: 0.86 },
      cinematic: { dist: 7.4, height: 1.2, lookY: 0.48 },
    },
    dispose() {
      for (const m of ownedMats) m.dispose();
    },
  };
}

function createLoadedCarModel(template, opts = {}) {
  if (template.kind === 'kestrel') return createKestrelCarModel(template, opts);
  if (template.kind === 'vanguard') return createVanguardCarModel(template, opts);
  if (template.kind === 'sportster') return createSportsterCarModel(template, opts);
  if (template.kind === 'arclight') return createArclightCarModel(template, opts);
  const { color = 0x1747c8 } = opts;
  const root = template.scene.clone(true);

  // Per-vehicle materials: paint and lamp lenses are the only materials whose
  // state changes at runtime, so share everything else with the template.
  const baseMats = new Map();
  template.scene.traverse((o) => {
    if (o.isMesh && o.material && !baseMats.has(o.material.name)) baseMats.set(o.material.name, o.material);
  });
  const fit = (m) => (lowSpecCars ? toCheapCarMaterial(m) : m);
  let paint = baseMats.get('Paint')?.clone() || new THREE.MeshPhysicalMaterial({ color, metalness: 0.72, roughness: 0.22, clearcoat: 1 });
  if (lowSpecCars) paint = toCheapCarMaterial(paint);
  paint.color.set(color);
  const glass = fit(baseMats.get('Glass') || new THREE.MeshPhysicalMaterial({ color: 0x0a1624, metalness: 0.55, roughness: 0.05 }));
  const headMat = fit(baseMats.get('Headlight')?.clone() || new THREE.MeshStandardMaterial({ color: 0xe8f2ff, emissive: 0xcfe4ff }));
  const tailMat = fit(baseMats.get('Taillight')?.clone() || new THREE.MeshStandardMaterial({ color: 0x6a0708, emissive: 0xff1a12 }));
  const amberMat = fit(baseMats.get('Indicator')?.clone() || new THREE.MeshStandardMaterial({ color: 0xffa63a, emissive: 0xff7a1a }));
  headMat.emissiveIntensity = 5.2;
  tailMat.emissiveIntensity = 2.8;
  amberMat.emissiveIntensity = 1.7;
  const accentMat = fit(baseMats.get('Caliper') || paint);
  // The converted car has no separate DRL / reverse lenses; keep the legacy
  // material handles as inert stand-ins so all vehicle light logic works.
  const drlMat = new THREE.MeshStandardMaterial({ color: 0x000000, roughness: 0.4 });
  const reverseMat = new THREE.MeshStandardMaterial({ color: 0x000000, roughness: 0.4 });

  const overrides = { Paint: paint, Headlight: headMat, Taillight: tailMat, Indicator: amberMat };
  const cheapCache = new Map();
  if (lowSpecCars && baseMats.has('Glass')) cheapCache.set(baseMats.get('Glass'), glass);
  root.traverse((o) => {
    if (!o.isMesh) return;
    const name = o.material?.name;
    if (name && overrides[name]) o.material = overrides[name];
    else if (lowSpecCars && o.material) {
      let cm = cheapCache.get(o.material);
      if (cm === undefined) {
        // Shared template materials must be cloned per vehicle before swap so
        // runtime light/paint updates never leak across cars.
        cm = baseMats.has(name) ? toCheapCarMaterial(o.material.clone ? o.material.clone() : o.material) : toCheapCarMaterial(o.material);
        cheapCache.set(o.material, cm);
      }
      o.material = cm;
    }
    o.castShadow = o.userData.castShadow !== undefined ? o.userData.castShadow : true;
    o.receiveShadow = false;
    // Mirror-clear and other double-sided glass helps the cabin read better.
    if (name === 'LightGlass' || name === 'Glass') o.renderOrder = 2;
  });

  const body = root.getObjectByName('Body') || root;
  const wheels = [];
  const wheelDefs = [
    ['FL', true, -1], ['FR', true, 1], ['RL', false, -1], ['RR', false, 1],
  ];
  for (const [name, front, outer] of wheelDefs) {
    const pivot = root.getObjectByName(`Wheel${name}`);
    const spin = root.getObjectByName(`Wheel${name}_Spin`);
    if (pivot && spin) wheels.push({ pivot, spin, outer, front });
  }

  const ownedMats = [paint, headMat, tailMat, amberMat, drlMat, reverseMat];
  return {
    root, body, wheels,
    mats: { paint, tailMat, reverseMat, headMat, drlMat, glass, accentMat, amberMat },
    dims: { length: 4.68, width: 2.18, height: 1.12 },
    dispose() { for (const m of ownedMats) m.dispose(); },
  };
}

export function createCarModel(opts = {}) {
  const template = carTemplates.get(opts.model);
  if (template) return createLoadedCarModel(template, opts);
  return createFallbackCarModel(opts);
}

// ---------------------------------------------------------------------------
// Low-detail vehicle proxy (~340 triangles, 3 draw calls) used for distant
// traffic and ambient rivals. It keeps the silhouette, paint colour, glass and
// glowing lamps of the full car while cutting ~15.8k triangles and 8 draw
// calls per background vehicle. Cars swap to the full template up close.
// ---------------------------------------------------------------------------
let lodBodyMaterial = null;
function getLodBodyMaterial() {
  if (!lodBodyMaterial) {
    lodBodyMaterial = lowSpecCars
      ? new THREE.MeshLambertMaterial({ vertexColors: true })
      : new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.52, metalness: 0.24, envMapIntensity: 0.75 });
  }
  return lodBodyMaterial;
}

export function createCarLodProxy({ color = 0x1747c8, stripe = 0xf4f1e8, model = null } = {}) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const isKestrel = model === 'kestrel-r';
  const paintCol = new THREE.Color(color);
  const stripeCol = new THREE.Color(stripe);
  const darkCol = new THREE.Color(0x121419);
  const glassCol = new THREE.Color(0x0b1724);
  const geos = [];
  const _v = new THREE.Vector3(), _q = new THREE.Quaternion(), _e = new THREE.Euler();
  const _s = new THREE.Vector3(1, 1, 1), _m = new THREE.Matrix4();
  const addBody = (geo, x, y, z, col, rx = 0, ry = 0, rz = 0) => {
    let g = geo.index ? geo.toNonIndexed() : geo;
    if (g !== geo) geo.dispose();
    if (g.attributes.uv) g.deleteAttribute('uv');
    const count = g.attributes.position.count;
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) { colors[i * 3] = col.r; colors[i * 3 + 1] = col.g; colors[i * 3 + 2] = col.b; }
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    _e.set(rx, ry, rz); _q.setFromEuler(_e); _v.set(x, y, z);
    _m.compose(_v, _q, _s);
    g.applyMatrix4(_m);
    geos.push(g);
  };

  if (isKestrel) {
    // 2013 Kestrel R: low, wide mid-engine silhouette with a big swan-neck wing.
    addBody(new THREE.BoxGeometry(1.94, 0.38, 4.34), 0, 0.53, 0, paintCol);
    addBody(new THREE.BoxGeometry(1.84, 0.2, 1.46), 0, 0.79, 1.42, paintCol);
    addBody(new THREE.BoxGeometry(1.9, 0.2, 1.28), 0, 0.81, -1.54, paintCol);
    addBody(new THREE.BoxGeometry(1.43, 0.34, 1.7), 0, 1.03, -0.24, glassCol);
    addBody(new THREE.BoxGeometry(1.22, 0.075, 1.12), 0, 1.245, -0.42, paintCol);
    // Carbon splitter, skirts, diffuser and wing.
    addBody(new THREE.BoxGeometry(0.07, 0.11, 2.55), 1.01, 0.32, -0.08, darkCol);
    addBody(new THREE.BoxGeometry(0.07, 0.11, 2.55), -1.01, 0.32, -0.08, darkCol);
    addBody(new THREE.BoxGeometry(1.96, 0.055, 0.46), 0, 0.16, 2.17, darkCol);
    addBody(new THREE.BoxGeometry(1.72, 0.13, 0.38), 0, 0.2, -2.12, darkCol);
    addBody(new THREE.BoxGeometry(1.9, 0.055, 0.42), 0, 1.22, -1.99, darkCol, 0.15, 0, 0);
    addBody(new THREE.BoxGeometry(0.045, 0.25, 0.52), 0.965, 1.23, -1.99, darkCol);
    addBody(new THREE.BoxGeometry(0.045, 0.25, 0.52), -0.965, 1.23, -1.99, darkCol);
    addBody(new THREE.BoxGeometry(0.06, 0.34, 0.17), 0.47, 1.05, -1.86, darkCol, -0.58, 0, 0);
    addBody(new THREE.BoxGeometry(0.06, 0.34, 0.17), -0.47, 1.05, -1.86, darkCol, -0.58, 0, 0);
    addBody(new THREE.BoxGeometry(1.05, 0.035, 0.08), 0, 1.27, -2.15, stripeCol);
    // Wheels sized and positioned to the normalised Kestrel axles.
    const wheelGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.29, 10, 1);
    for (const sx of [-1, 1]) {
      addBody(wheelGeo.clone(), sx * 0.81, 0.36, 1.22, darkCol, 0, 0, Math.PI / 2);
      addBody(wheelGeo.clone(), sx * 0.91, 0.37, -1.42, darkCol, 0, 0, Math.PI / 2);
    }
    wheelGeo.dispose();
  } else {
    // 2017 Nocturne GT3 coupe silhouette
    addBody(new THREE.BoxGeometry(1.88, 0.46, 4.36), 0, 0.6, 0, paintCol);
    addBody(new THREE.BoxGeometry(1.78, 0.22, 1.45), 0, 0.84, 1.4, paintCol);
    addBody(new THREE.BoxGeometry(1.82, 0.22, 1.25), 0, 0.86, -1.55, paintCol);
    addBody(new THREE.BoxGeometry(1.52, 0.42, 1.9), 0, 1.1, -0.3, glassCol);
    addBody(new THREE.BoxGeometry(1.4, 0.09, 1.35), 0, 1.33, -0.42, paintCol);
    // Aero / trim
    addBody(new THREE.BoxGeometry(0.07, 0.15, 2.4), 0.95, 0.36, 0, darkCol);
    addBody(new THREE.BoxGeometry(0.07, 0.15, 2.4), -0.95, 0.36, 0, darkCol);
    addBody(new THREE.BoxGeometry(1.86, 0.08, 0.42), 0, 0.32, 2.12, darkCol);
    addBody(new THREE.BoxGeometry(1.76, 0.2, 0.28), 0, 0.38, -2.12, darkCol);
    addBody(new THREE.BoxGeometry(1.66, 0.06, 0.32), 0, 1.07, -2.14, darkCol);
    addBody(new THREE.BoxGeometry(1.6, 0.1, 0.08), 0, 0.86, -2.2, darkCol);
    // Racing stripes
    addBody(new THREE.BoxGeometry(0.44, 0.025, 1.42), 0, 0.962, 1.4, stripeCol);
    addBody(new THREE.BoxGeometry(0.44, 0.022, 1.3), 0, 1.386, -0.42, stripeCol);
    addBody(new THREE.BoxGeometry(0.44, 0.025, 1.2), 0, 0.982, -1.55, stripeCol);
    // Wheels
    const wheelGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.28, 10, 1);
    for (const sx of [-1, 1]) for (const sz of [1.38, -1.38]) {
      addBody(wheelGeo.clone(), sx * 0.87, 0.35, sz, darkCol, 0, 0, Math.PI / 2);
    }
    wheelGeo.dispose();
  }
  const merged = mergeGeometries(geos, false);
  for (const g of geos) g.dispose();
  const bodyMesh = new THREE.Mesh(merged, getLodBodyMaterial());
  bodyMesh.castShadow = false;
  bodyMesh.receiveShadow = false;
  body.add(bodyMesh);

  // Lamp geometry (two draws: headlights + taillights)
  const box = (w, h, d, x, y, z) => {
    const g = new THREE.BoxGeometry(w, h, d).toNonIndexed();
    g.deleteAttribute('uv');
    g.translate(x, y, z);
    return g;
  };
  const hy = isKestrel ? 0.68 : 0.82;
  const hz = isKestrel ? 2.16 : 2.17;
  const ty = isKestrel ? 0.78 : 0.86;
  const tz = isKestrel ? -2.19 : -2.24;
  const headGeo = mergeGeometries([
    box(0.42, 0.085, 0.07, 0.61, hy, hz),
    box(0.42, 0.085, 0.07, -0.61, hy, hz),
  ], false);
  const tailGeo = mergeGeometries([
    box(isKestrel ? 1.62 : 1.56, 0.075, 0.06, 0, ty, tz),
    box(0.09, 0.17, 0.06, 0.74, ty - 0.08, tz + 0.02),
    box(0.09, 0.17, 0.06, -0.74, ty - 0.08, tz + 0.02),
  ], false);
  const headMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.25, 1.45, 1.75) });
  const tailMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.45, 0.12, 0.06) });
  const headMesh = new THREE.Mesh(headGeo, headMat);
  const tailMesh = new THREE.Mesh(tailGeo, tailMat);
  body.add(headMesh, tailMesh);

  return {
    root, body, headMat, tailMat,
    setLights(boost = 0, braking = false) {
      headMat.color.setRGB(1.0 + boost * 1.1, 1.15 + boost * 1.2, 1.4 + boost * 1.4);
      if (braking) tailMat.color.setRGB(2.6 + boost * 0.8, 0.16, 0.08);
      else tailMat.color.setRGB(1.25 + boost * 1.1, 0.08 + boost * 0.04, 0.04);
    },
  };
}

function R(w, h, d, r = 0.08, seg = 4) {
  return new RoundedBoxGeometry(w, h, d, seg, r);
}

function part(geo, mat, parent, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, cast = true) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  m.castShadow = cast;
  m.receiveShadow = false;
  parent.add(m);
  return m;
}

// Collapse static meshes that share a material into one draw call. Everything
// in `group` moves rigidly (body shell or a spinning wheel), so the visual
// result is identical while cutting the car from ~180 draw calls to ~50.
function mergeGroupByMaterial(group) {
  const byMat = new Map();
  for (const child of [...group.children]) {
    if (!child.isMesh) continue;
    child.updateMatrix();
    let g = child.geometry.clone();
    g.applyMatrix4(child.matrix);
    if (g.index) {
      const ng = g.toNonIndexed();
      g.dispose();
      g = ng;
    }
    g.clearGroups();
    for (const name of Object.keys(g.attributes)) {
      if (name !== 'position' && name !== 'normal' && name !== 'uv') g.deleteAttribute(name);
    }
    if (!g.attributes.normal) g.computeVertexNormals();
    if (!g.attributes.uv) {
      g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    }
    let entry = byMat.get(child.material);
    if (!entry) {
      entry = { cast: false, geos: [], fallback: child };
      byMat.set(child.material, entry);
    }
    entry.cast = entry.cast || child.castShadow;
    entry.geos.push(g);
    group.remove(child);
  }
  for (const [mat, entry] of byMat) {
    let merged;
    if (entry.geos.length === 1) {
      merged = entry.geos[0];
    } else {
      merged = mergeGeometries(entry.geos, false);
      for (const g of entry.geos) g.dispose();
      if (!merged) {
        // Should not happen with normalised attributes, but stay safe.
        merged = entry.geos[0];
      }
    }
    const mesh = new THREE.Mesh(merged, mat);
    mesh.castShadow = entry.cast;
    mesh.receiveShadow = false;
    group.add(mesh);
  }
}

function createFallbackCarModel({ color = 0x1747c8, stripe = 0xf4f1e8, accent = 0xe4372f, plate = 'DH 512 · FR', simple = false } = {}) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  body.position.y = 0.0;
  root.add(body);

  // ---------- Materials ----------
  const paint = new THREE.MeshPhysicalMaterial({
    color, metalness: 0.7, roughness: 0.22, clearcoat: 1.0, clearcoatRoughness: 0.04, envMapIntensity: 1.55,
  });
  const paintDark = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(color).multiplyScalar(0.52), metalness: 0.72, roughness: 0.28, clearcoat: 1.0, clearcoatRoughness: 0.06, envMapIntensity: 1.3,
  });
  const stripeMat = new THREE.MeshPhysicalMaterial({ color: stripe, metalness: 0.35, roughness: 0.28, clearcoat: 0.95, clearcoatRoughness: 0.07, envMapIntensity: 1.25 });
  const accentMat = new THREE.MeshPhysicalMaterial({ color: accent, metalness: 0.45, roughness: 0.28, clearcoat: 0.95, envMapIntensity: 1.25 });
  const carbon = new THREE.MeshStandardMaterial({ color: 0x0d0f13, metalness: 0.55, roughness: 0.32, envMapIntensity: 1.2 });
  const plastic = new THREE.MeshStandardMaterial({ color: 0x090a0c, metalness: 0.1, roughness: 0.68, envMapIntensity: 0.65 });
  const rubber = new THREE.MeshStandardMaterial({ color: 0x0b0b0c, metalness: 0.0, roughness: 0.9 });
  const chrome = new THREE.MeshStandardMaterial({ color: 0xd9dee6, metalness: 1.0, roughness: 0.12, envMapIntensity: 1.8 });
  const rimDark = new THREE.MeshStandardMaterial({ color: 0x1a1d23, metalness: 0.86, roughness: 0.3, envMapIntensity: 1.3 });
  const rimSilver = new THREE.MeshStandardMaterial({ color: 0xc7ccd5, metalness: 0.95, roughness: 0.2, envMapIntensity: 1.6 });
  const caliperMat = new THREE.MeshStandardMaterial({ color: 0xe0322b, metalness: 0.3, roughness: 0.4, emissive: 0x3a0604, emissiveIntensity: 0.4 });
  const discMat = new THREE.MeshStandardMaterial({ color: 0x8d939c, metalness: 0.9, roughness: 0.34, envMapIntensity: 1.5 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf1c14e, metalness: 0.95, roughness: 0.22, envMapIntensity: 1.6 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x0a1722, metalness: 0.55, roughness: 0.045, clearcoat: 1.0, clearcoatRoughness: 0.03, envMapIntensity: 1.95 });
  const headMat = new THREE.MeshStandardMaterial({ color: 0xe8f2ff, emissive: 0xcfe4ff, emissiveIntensity: 5.2, roughness: 0.25, metalness: 0.2 });
  const drlMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xdcecff, emissiveIntensity: 6.5, roughness: 0.3 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0x4a0404, emissive: 0xff1a12, emissiveIntensity: 2.6, roughness: 0.3 });
  const reverseMat = new THREE.MeshStandardMaterial({ color: 0xdddddd, emissive: 0xffffff, emissiveIntensity: 0.2, roughness: 0.3 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xffa63a, emissive: 0xff7a1a, emissiveIntensity: 1.7, roughness: 0.35 });
  const tireMarkMat = new THREE.MeshStandardMaterial({ color: 0xe7e2d6, roughness: 0.65, metalness: 0.05 });
  const plateTex = TX.makeCanvasTexture(512, 128, (ctx, w, h) => {
    ctx.fillStyle = '#f3f1ea'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#20242c'; ctx.lineWidth = 8; ctx.strokeRect(6, 6, w - 12, h - 12);
    ctx.fillStyle = '#1b3fa0'; ctx.fillRect(6, 6, 58, h - 12);
    ctx.fillStyle = '#f3f1ea'; ctx.font = '700 34px "Manrope", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('F', 35, h / 2 + 2);
    ctx.fillStyle = '#15181d'; ctx.font = '800 72px "Manrope", sans-serif';
    ctx.fillText(plate, w / 2 + 26, h / 2 + 4);
    ctx.fillStyle = '#c02424'; ctx.fillRect(w - 58, 6, 52, h - 12);
  });
  const plateMat = new THREE.MeshStandardMaterial({ map: plateTex, roughness: 0.55, metalness: 0.15 });

  // ---------- Lower chassis + main body ----------
  part(R(1.72, 0.08, 3.78, 0.035, 3), plastic, body, 0, 0.25, 0);
  part(R(1.80, 0.22, 4.3, 0.09, 4), carbon, body, 0, 0.36, 0);
  part(R(1.91, 0.48, 4.38, 0.19, 6), paint, body, 0, 0.665, 0);
  // sculpted side skirts with accent blade
  for (const s of [1, -1]) {
    part(R(0.12, 0.14, 2.3, 0.05, 3), carbon, body, s * 0.95, 0.4, 0);
    part(R(0.035, 0.04, 1.72, 0.015, 2), accentMat, body, s * 0.985, 0.43, 0);
  }
  // front nose and hood
  part(R(1.84, 0.34, 0.62, 0.16, 5), paint, body, 0, 0.67, 2.05);
  part(R(1.66, 0.22, 1.42, 0.11, 5), paint, body, 0, 0.9, 1.35, 0.035, 0, 0);
  // hood crease lines + vents
  for (const s of [1, -1]) {
    part(R(0.05, 0.025, 1.28, 0.012, 2), paintDark, body, s * 0.4, 1.012, 1.32, 0.035, 0, 0);
    if (!simple) {
      part(R(0.34, 0.02, 0.27, 0.014, 3), carbon, body, s * 0.31, 1.014, 1.22, 0.035, 0, 0, false);
      for (let k = -1; k <= 1; k++) {
        part(R(0.29, 0.014, 0.03, 0.006, 2), paintDark, body, s * 0.31, 1.026, 1.22 + k * 0.075, 0.035, 0, 0, false);
      }
    }
  }
  // front splitter, end fences and canards
  part(R(1.9, 0.065, 0.58, 0.03, 3), carbon, body, 0, 0.365, 2.1);
  for (const s of [1, -1]) {
    part(R(0.035, 0.13, 0.48, 0.015, 2), carbon, body, s * 0.93, 0.44, 2.09);
    part(R(0.22, 0.04, 0.34, 0.02, 2), carbon, body, s * 0.91, 0.5, 2.08);
    part(R(0.06, 0.03, 0.26, 0.01, 2), accentMat, body, s * 1.01, 0.5, 2.06, 0, 0, 0, false);
  }
  // grille + intakes
  part(R(1.02, 0.2, 0.1, 0.045, 3), plastic, body, 0, 0.59, 2.325);
  part(R(0.9, 0.165, 0.03, 0.012, 2), carbon, body, 0, 0.59, 2.382, 0, 0, 0, false);
  for (let i = 0; i < 5; i++) part(R(0.9, 0.016, 0.03, 0.005, 2), carbon, body, 0, 0.525 + i * 0.033, 2.392, 0, 0, 0, false);
  for (const s of [1, -1]) {
    part(R(0.38, 0.16, 0.1, 0.04, 3), plastic, body, s * 0.68, 0.63, 2.31, 0, s * 0.32, 0);
    part(R(0.28, 0.1, 0.03, 0.015, 2), carbon, body, s * 0.7, 0.63, 2.365, 0, s * 0.32, 0, false);
  }
  // badge
  const badge = part(new THREE.CylinderGeometry(0.06, 0.06, 0.025, 6), goldMat, body, 0, 0.775, 2.365, Math.PI / 2, 0, 0);
  badge.castShadow = false;
  // front plate on lower bumper
  part(R(0.54, 0.15, 0.035, 0.012, 2), carbon, body, 0, 0.47, 2.36);
  part(new THREE.PlaneGeometry(0.47, 0.115), plateMat, body, 0, 0.47, 2.381, 0, 0, 0, false);

  // headlights — slim angry eyes with projectors
  for (const s of [1, -1]) {
    part(R(0.5, 0.12, 0.08, 0.035, 3), plastic, body, s * 0.6, 0.82, 2.242, 0, s * 0.26, s * -0.1, false);
    part(R(0.44, 0.085, 0.14, 0.035, 3), headMat, body, s * 0.6, 0.82, 2.252, 0, s * 0.26, s * -0.1, false);
    part(new THREE.CylinderGeometry(0.052, 0.052, 0.12, 14), headMat, body, s * 0.62, 0.822, 2.275, Math.PI / 2, 0, 0, false);
    part(R(0.3, 0.032, 0.07, 0.014, 2), drlMat, body, s * 0.63, 0.748, 2.322, 0, s * 0.26, s * -0.08, false);
    part(R(0.07, 0.19, 0.08, 0.025, 2), drlMat, body, s * 0.835, 0.77, 2.17, 0, s * 0.4, 0, false);
    part(R(0.38, 0.06, 0.12, 0.025, 3), carbon, body, s * 0.6, 0.872, 2.235, 0.02, s * 0.26, s * -0.1);
    // amber side marker on the front fender
    part(R(0.035, 0.035, 0.18, 0.012, 2), amberMat, body, s * 0.952, 0.72, 0.66, 0, 0, 0, false);
  }

  // ---------- Cabin / greenhouse ----------
  part(R(1.52, 0.46, 2.02, 0.22, 6), paint, body, 0, 1.1, -0.34);
  part(R(1.28, 0.11, 1.42, 0.055, 5), paint, body, 0, 1.385, -0.4);
  // windshield + rear window (AI cars keep glass too so they read as real cars)
  const glassSeg = simple ? 3 : 4;
  part(R(1.43, 0.76, 0.055, 0.045, glassSeg), glass, body, 0, 1.185, 0.635, -0.86, 0, 0, false);
  part(R(1.3, 0.6, 0.055, 0.045, glassSeg), glass, body, 0, 1.22, -1.26, 0.98, 0, 0, false);
  // side glass + B pillar
  for (const s of [1, -1]) {
    part(R(0.045, 0.29, 1.36, 0.05, glassSeg), glass, body, s * 0.752, 1.205, -0.3, 0, 0, s * -0.12, false);
    part(R(0.06, 0.34, 0.1, 0.025, 2), carbon, body, s * 0.765, 1.19, -0.36, 0, 0, s * -0.12);
    // roof rail / A pillar accents
    part(R(0.075, 0.075, 1.32, 0.03, 3), paint, body, s * 0.655, 1.415, -0.42);
  }
  // racing stripes (hood, roof, deck)
  for (const s of [1, -1]) {
    part(R(0.2, 0.03, 1.35, 0.012, 2), stripeMat, body, s * 0.235, 1.018, 1.35, 0.035, 0, 0, false);
    part(R(0.2, 0.025, 1.34, 0.012, 2), stripeMat, body, s * 0.235, 1.447, -0.4, 0, 0, 0, false);
    part(R(0.2, 0.03, 0.9, 0.012, 2), stripeMat, body, s * 0.235, 0.94, -1.72, 0.07, 0, 0, false);
  }
  // mirrors + indicators (always)
  for (const s of [1, -1]) {
    part(R(0.32, 0.085, 0.06, 0.028, 2), carbon, body, s * 0.97, 1.0, 0.46);
    part(R(0.2, 0.13, 0.16, 0.05, 3), paint, body, s * 1.08, 1.035, 0.48);
    part(R(0.14, 0.022, 0.025, 0.008, 2), amberMat, body, s * 1.08, 1.045, 0.565, 0, 0, 0, false);
  }
  if (!simple) {
    // side tricolor flash
    for (const s of [1, -1]) {
      part(R(0.03, 0.055, 0.36, 0.012, 2), stripeMat, body, s * 0.958, 0.78, -0.92, 0, 0, 0, false);
      part(R(0.03, 0.055, 0.2, 0.012, 2), accentMat, body, s * 0.958, 0.73, -0.96, 0, 0, 0, false);
      // door handle, seam, side vent behind front wheel, fuel cap
      part(R(0.035, 0.035, 0.24, 0.012, 2), carbon, body, s * 0.958, 0.9, -0.2);
      part(R(0.07, 0.34, 0.05, 0.02, 2), carbon, body, s * 0.77, 0.96, 0.62, -0.55, 0, 0);
      part(R(0.035, 0.13, 0.3, 0.015, 2), carbon, body, s * 0.955, 0.79, 0.82, 0, 0, 0, false);
      part(R(0.04, 0.028, 0.24, 0.01, 2), accentMat, body, s * 0.966, 0.825, 0.82, 0, 0, 0, false);
      part(R(0.04, 0.028, 0.24, 0.01, 2), accentMat, body, s * 0.966, 0.755, 0.82, 0, 0, 0, false);
    }
    // fuel filler cap (left rear quarter)
    const cap = part(new THREE.CylinderGeometry(0.075, 0.075, 0.02, 18), carbon, body, -0.957, 0.8, -1.2, 0, 0, Math.PI / 2, false);
    cap.castShadow = false;
    // shark-fin antenna
    part(new THREE.ConeGeometry(0.055, 0.17, 6), carbon, body, 0, 1.52, -0.98, -0.25, 0, 0, false);
  }

  // rear deck
  part(R(1.79, 0.2, 1.15, 0.1, 4), paint, body, 0, 0.915, -1.64, -0.025, 0, 0);
  // rear wing: main plane, endplates, swan supports, LED
  part(R(1.72, 0.05, 0.34, 0.022, 3), carbon, body, 0, 1.085, -2.12, 0.13, 0, 0);
  part(R(1.56, 0.018, 0.055, 0.008, 2), accentMat, body, 0, 1.085, -2.285, 0.13, 0, 0, false);
  for (const s of [1, -1]) {
    part(R(0.035, 0.16, 0.44, 0.018, 2), accentMat, body, s * 0.865, 1.06, -2.1, 0.04, 0, 0);
    part(R(0.06, 0.18, 0.22, 0.025, 2), carbon, body, s * 0.56, 1.0, -2.1);
  }
  part(R(0.07, 0.035, 0.05, 0.012, 2), tailMat, body, 0, 1.03, -2.165, 0, 0, 0, false);
  // rear bumper + diffuser
  part(R(1.84, 0.32, 0.32, 0.13, 4), paintDark, body, 0, 0.58, -2.1);
  part(R(1.56, 0.18, 0.28, 0.05, 3), carbon, body, 0, 0.41, -2.1);
  for (let i = -3; i <= 3; i++) part(R(0.045, 0.2, 0.36, 0.015, 2), carbon, body, i * 0.2, 0.38, -2.16);
  // exhaust tips
  for (const s of [1, -1]) {
    part(new THREE.CylinderGeometry(0.075, 0.085, 0.26, 16, 1, true), chrome, body, s * 0.46, 0.47, -2.23, Math.PI / 2, 0, 0);
    part(new THREE.CylinderGeometry(0.058, 0.07, 0.12, 16), plastic, body, s * 0.46, 0.47, -2.28, Math.PI / 2, 0, 0);
  }
  // full-width taillight bar + claws + housings
  part(R(1.64, 0.1, 0.03, 0.02, 2), carbon, body, 0, 0.856, -2.275, 0, 0, 0, false);
  part(R(1.5, 0.058, 0.09, 0.025, 3), tailMat, body, 0, 0.86, -2.292, 0, 0, 0, false);
  for (const s of [1, -1]) {
    part(R(0.085, 0.21, 0.09, 0.03, 3), tailMat, body, s * 0.74, 0.785, -2.275, 0, s * -0.25, 0.15, false);
    part(R(0.16, 0.055, 0.07, 0.02, 2), reverseMat, body, s * 0.42, 0.665, -2.296, 0, 0, 0, false);
    part(R(0.1, 0.04, 0.04, 0.015, 2), amberMat, body, s * 0.84, 0.6, -2.265, 0, 0, 0, false);
    part(R(0.06, 0.035, 0.03, 0.012, 2), tailMat, body, s * 0.83, 0.52, -2.27, 0, 0, 0, false);
  }
  // rear badge + plate frame + plate lights
  const rearBadge = part(new THREE.CylinderGeometry(0.045, 0.045, 0.02, 6), goldMat, body, 0, 0.78, -2.305, Math.PI / 2, 0, 0, false);
  rearBadge.castShadow = false;
  part(R(0.68, 0.2, 0.025, 0.01, 2), carbon, body, 0, 0.655, -2.305);
  part(new THREE.PlaneGeometry(0.6, 0.15), plateMat, body, 0, 0.655, -2.322, 0, Math.PI, 0, false);
  for (const s of [1, -1]) part(R(0.14, 0.022, 0.03, 0.008, 2), drlMat, body, s * 0.22, 0.755, -2.3, 0, 0, 0, false);
  // tow strap
  part(R(0.04, 0.04, 0.16, 0.012, 2), accentMat, body, 0.62, 0.43, -2.27, 0, 0, 0, false);
  // fender flares over wheels
  for (const s of [1, -1]) for (const zz of [1.36, -1.36]) {
    part(R(0.2, 0.28, 1.02, 0.11, 4), paint, body, s * 0.925, 0.72, zz);
    // wheel arch shadow
    part(R(0.24, 0.42, 0.86, 0.16, 4), plastic, body, s * 0.9, 0.46, zz);
  }

  // ---------- Wheels ----------
  const wheels = [];
  const wheelR = 0.35, wheelW = 0.28;
  // open-ended tire so the rim, brake disc and caliper are visible through the spokes
  const tireGeo = new THREE.CylinderGeometry(wheelR, wheelR, wheelW, 30, 1, true);
  tireGeo.rotateZ(Math.PI / 2);
  const sidewallGeo = new THREE.TorusGeometry(wheelR - 0.055, 0.052, 8, 30);
  sidewallGeo.rotateY(Math.PI / 2);
  const rimBarrelGeo = new THREE.CylinderGeometry(0.25, 0.25, wheelW + 0.006, 26, 1, true);
  rimBarrelGeo.rotateZ(Math.PI / 2);
  const backingGeo = new THREE.CylinderGeometry(0.238, 0.238, 0.016, 22);
  backingGeo.rotateZ(Math.PI / 2);
  const discGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.028, 22);
  discGeo.rotateZ(Math.PI / 2);
  const hubDiscGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.035, 16);
  hubDiscGeo.rotateZ(Math.PI / 2);
  const lipGeo = new THREE.TorusGeometry(0.252, 0.022, 8, 30);
  lipGeo.rotateY(Math.PI / 2);
  const hubGeo = new THREE.CylinderGeometry(0.064, 0.07, 0.055, 14);
  hubGeo.rotateZ(Math.PI / 2);
  const capGeo = new THREE.CylinderGeometry(0.042, 0.042, 0.022, 12);
  capGeo.rotateZ(Math.PI / 2);
  const spokeGeo = R(0.045, 0.225, 0.054, 0.014, 2);
  const markGeo = new THREE.TorusGeometry(wheelR - 0.072, 0.006, 5, 34);
  markGeo.rotateY(Math.PI / 2);
  const treadGeo = new THREE.TorusGeometry(wheelR - 0.006, 0.007, 4, 32);
  treadGeo.rotateY(Math.PI / 2);

  const mkWheel = (x, z, outer) => {
    const pivot = new THREE.Group();
    pivot.position.set(x, wheelR, z);
    root.add(pivot);
    const spin = new THREE.Group();
    pivot.add(spin);
    const tire = new THREE.Mesh(tireGeo, rubber);
    tire.castShadow = true; spin.add(tire);
    for (const sx of [-1, 1]) {
      const sw = new THREE.Mesh(sidewallGeo, rubber); sw.position.x = sx * (wheelW / 2 - 0.016); sw.castShadow = true; spin.add(sw);
    }
    // sidewall stripe on the outer face
    const mark = new THREE.Mesh(markGeo, tireMarkMat);
    mark.position.x = outer * (wheelW / 2 + 0.038);
    mark.castShadow = false; spin.add(mark);
    if (!simple) {
      for (const tx of [-0.075, 0, 0.075]) {
        const tr = new THREE.Mesh(treadGeo, rubber);
        tr.position.x = tx; tr.castShadow = false; spin.add(tr);
      }
    }
    // inner backing + brake disc (spin with the wheel)
    const backing = new THREE.Mesh(backingGeo, plastic); backing.position.x = -outer * 0.115; spin.add(backing);
    const disc = new THREE.Mesh(discGeo, discMat); disc.position.x = outer * 0.105; disc.castShadow = false; spin.add(disc);
    const hubDisc = new THREE.Mesh(hubDiscGeo, rimDark); hubDisc.position.x = outer * 0.11; spin.add(hubDisc);
    // rim barrel + lip
    const barrel = new THREE.Mesh(rimBarrelGeo, rimDark); barrel.castShadow = false; spin.add(barrel);
    const lip = new THREE.Mesh(lipGeo, chrome); lip.position.x = outer * 0.142; spin.add(lip);
    const hub = new THREE.Mesh(hubGeo, rimSilver); hub.position.x = outer * 0.155; spin.add(hub);
    const cap = new THREE.Mesh(capGeo, goldMat); cap.position.x = outer * 0.172; cap.castShadow = false; spin.add(cap);
    const spokeCount = 5;
    for (let k = 0; k < spokeCount; k++) {
      const a = k * Math.PI * 2 / spokeCount;
      const sp = new THREE.Mesh(spokeGeo, rimSilver);
      sp.position.set(outer * 0.152, Math.cos(a) * 0.136, Math.sin(a) * 0.136);
      sp.rotation.x = -a;
      sp.castShadow = false; spin.add(sp);
      if (!simple) {
        for (const ds of [-1, 1]) {
          const sp2 = new THREE.Mesh(spokeGeo, rimSilver);
          const a2 = a + ds * 0.16;
          sp2.position.set(outer * 0.145, Math.cos(a2) * 0.132, Math.sin(a2) * 0.132);
          sp2.rotation.x = -a2;
          sp2.scale.set(0.68, 0.74, 0.8);
          sp2.castShadow = false; spin.add(sp2);
        }
      }
    }
    // brake caliper (fixed to pivot, not spinning)
    const cal = new THREE.Mesh(R(0.06, 0.18, 0.1, 0.028, 2), caliperMat);
    cal.position.set(outer * 0.13, 0.035, -0.155);
    cal.castShadow = false;
    pivot.add(cal);
    mergeGroupByMaterial(spin);
    wheels.push({ pivot, spin, outer, front: z > 0 });
    return pivot;
  };
  mkWheel(0.865, 1.36, 1);
  mkWheel(-0.865, 1.36, -1);
  mkWheel(0.865, -1.36, 1);
  mkWheel(-0.865, -1.36, -1);

  mergeGroupByMaterial(body);

  return {
    root, body, wheels, mats: { paint, tailMat, reverseMat, headMat, drlMat, glass, accentMat, amberMat },
    dims: { length: 4.62, width: 1.98, height: 1.46 },
    dispose() {
      const geos = new Set(), mats = new Set();
      root.traverse((o) => {
        if (o.geometry) geos.add(o.geometry);
        if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => mats.add(m));
      });
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
    },
  };
}
