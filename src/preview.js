import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { addKestrelBodyKit } from './kestrelKit.js';

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(1);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x27303c);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.add(new THREE.HemisphereLight(0xbfd4ff, 0x554433, 1.2));
const sun = new THREE.DirectionalLight(0xffe0b0, 3.0); sun.position.set(6, 10, 5); scene.add(sun);
const camera = new THREE.PerspectiveCamera(36, window.innerWidth / window.innerHeight, 0.05, 200);
scene.add(new THREE.GridHelper(12, 24, 0x556, 0x334));

const params = new URLSearchParams(location.search);
const texLoader = new THREE.TextureLoader();
const loadTex = async (url, srgb = false) => {
  const t = await texLoader.loadAsync(url);
  t.flipY = params.get('flip') !== '0';
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = 8; return t;
};
const state = {
  angle: +(params.get('az') || 35), height: +(params.get('el') || 1.8),
  dist: +(params.get('dist') || 7.6), targetY: +(params.get('ty') || 0.65),
  kit: params.get('kit') !== '0',
};

async function init() {
  const gltf = await new GLTFLoader().loadAsync('/models/kestrel-r.glb');
  const root = gltf.scene;
  scene.add(root);
  const [bodyMap, bodyOrm, tireNormal, tireOrm] = await Promise.all([
    loadTex('/models/kestrel/body.webp', true), loadTex('/models/kestrel/body-orm.webp'),
    loadTex('/models/kestrel/tire-normal.webp'), loadTex('/models/kestrel/tire-orm.webp'),
  ]);
  const mats = {
    body: new THREE.MeshPhysicalMaterial({ name: 'KestrelPaint', map: bodyMap, aoMap: bodyOrm, roughnessMap: bodyOrm, metalnessMap: bodyOrm, roughness: 1, metalness: 1, envMapIntensity: 1.4, clearcoat: 0.9, clearcoatRoughness: 0.07 }),
    tire: new THREE.MeshStandardMaterial({ name: 'KestrelTire', color: 0x161616, normalMap: tireNormal, aoMap: tireOrm, roughnessMap: tireOrm, metalnessMap: tireOrm, roughness: 1, metalness: 1, envMapIntensity: 0.6 }),
    glass: new THREE.MeshPhysicalMaterial({ name: 'KestrelGlass', color: 0x0b2025, transparent: true, opacity: 0.74, roughness: 0.04, metalness: 0.1, clearcoat: 1, envMapIntensity: 1.9, depthWrite: false, side: THREE.DoubleSide }),
    carbon: new THREE.MeshPhysicalMaterial({ name: 'KestrelCarbon', color: 0x0b0d11, metalness: 0.5, roughness: 0.3, clearcoat: 0.75, clearcoatRoughness: 0.14, envMapIntensity: 1.35 }),
    accent: new THREE.MeshPhysicalMaterial({ name: 'KestrelAccent', color: 0xd7b56d, metalness: 0.72, roughness: 0.24, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.5 }),
    head: new THREE.MeshStandardMaterial({ name: 'Headlight', color: 0xe8f2ff, emissive: 0xcfe4ff, emissiveIntensity: 5.2 }),
    drl: new THREE.MeshStandardMaterial({ name: 'DRL', color: 0xffffff, emissive: 0xdcecff, emissiveIntensity: 6.5 }),
    tail: new THREE.MeshStandardMaterial({ name: 'Taillight', color: 0x5a0606, emissive: 0xff1a12, emissiveIntensity: 3.2 }),
  };
  root.traverse((o) => {
    if (!o.isMesh) return;
    const mn = o.material?.name || '';
    o.material = mn === 'car_tire' ? mats.tire : mn === 'car_glass' ? mats.glass : mats.body;
    o.castShadow = mn !== 'car_glass';
    o.receiveShadow = false;
  });
  const body = root.getObjectByName('Body');
  if (state.kit) addKestrelBodyKit(body, mats);
  root.updateMatrixWorld(true);
  const nb = new THREE.Box3().setFromObject(root);
  const wheels = ['FL','FR','RL','RR'].map((n) => {
    const p = root.getObjectByName('Wheel' + n); const s = root.getObjectByName('Wheel' + n + '_Spin');
    return { n, p: p?.getWorldPosition(new THREE.Vector3()).toArray(), s: !!s };
  });
  window.__PREVIEW = { root, mats, box: { min: nb.min.toArray(), max: nb.max.toArray() }, wheels, scene, camera, renderer };
  const a = state.angle * Math.PI / 180;
  camera.position.set(Math.sin(a) * state.dist, state.height, Math.cos(a) * state.dist);
  camera.lookAt(0, state.targetY, 0);
  renderer.render(scene, camera);
}
init().catch((e) => { console.error(e); window.__PREVIEW_ERR = String(e && e.message || e); });
