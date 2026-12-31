import * as THREE from 'three';
import { createSky, createTerrain, createSea, createRoads, createSign } from './environment.js';
import { createFields, createVegetation } from './nature.js';
import { createLandmarks } from './props.js';
import { createFestival, createCoastLife } from './festival.js';
import { mulberry32, heightAt, WORLD_SIZE, FESTIVAL_CENTER } from './terrain.js';

export function createWorld(scene, renderer, roads) {
  const sky = createSky(scene, renderer);
  const terrain = createTerrain(scene);
  const sea = createSea(scene);
  createRoads(scene, roads);
  createSign(scene, roads);
  const fields = createFields(scene, roads);
  const vegetation = createVegetation(scene, roads);
  const landmarks = createLandmarks(scene, roads);
  const festival = createFestival(scene, roads);
  const coast = createCoastLife(scene);

  // HDR light glints on important landmarks (cheap bloom feeders)
  const glintMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(6, 4.4, 2.4) });
  const glintGeo = new THREE.SphereGeometry(0.22, 6, 5);
  for (let i = 0; i < 14; i++) {
    const m = new THREE.Mesh(glintGeo, glintMat);
    const ox = -13 + (i % 7) * 4.3, oz = (i < 7 ? 3.1 : -2.2);
    m.position.set(FESTIVAL_CENTER.x + ox, heightAt(FESTIVAL_CENTER.x, FESTIVAL_CENTER.z) + 6.2, FESTIVAL_CENTER.z - 5 + oz);
    scene.add(m);
  }

  // Floating pollen / golden dust motes for atmosphere
  const POLLEN = 320;
  const pPos = new Float32Array(POLLEN * 3);
  const pSeed = new Float32Array(POLLEN * 3);
  const rand = mulberry32(818);
  for (let i = 0; i < POLLEN; i++) {
    pSeed[i * 3] = (rand() - 0.5) * 70;
    pSeed[i * 3 + 1] = rand() * 13 + 0.4;
    pSeed[i * 3 + 2] = (rand() - 0.5) * 70;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({
    color: 0xffd9a2, size: 0.11, sizeAttenuation: true, transparent: true, opacity: 0.75,
    depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
  });
  const pollen = new THREE.Points(pGeo, pMat);
  pollen.frustumCulled = false;
  scene.add(pollen);

  const colliders = [...landmarks.colliders, ...festival.colliders];

  function update(dt, time, camera, focus) {
    sky.update(camera, time, focus);
    sea.update(time);
    landmarks.update(dt, time);
    festival.update(dt, time);
    coast.update(dt, time);
    // pollen drifts around focus
    const attr = pGeo.attributes.position;
    for (let i = 0; i < POLLEN; i++) {
      const bx = pSeed[i * 3], by = pSeed[i * 3 + 1], bz = pSeed[i * 3 + 2];
      let x = bx + Math.sin(time * 0.25 + i * 1.7) * 2.2 + focus.x;
      let z = bz + Math.cos(time * 0.19 + i * 0.9) * 2.2 + focus.z;
      let y = by + Math.sin(time * 0.5 + i * 2.1) * 0.8 + focus.y;
      attr.setXYZ(i, x, y, z);
    }
    attr.needsUpdate = true;
  }

  return { sky, terrain, sea, roads, fields, vegetation, landmarks, festival, coast, colliders, update };
}
