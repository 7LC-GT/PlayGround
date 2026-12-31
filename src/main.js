import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import {
  buildRoadNetwork, heightAt, sampleRoad, nearestU, regionAt, REGIONS, clamp,
  FESTIVAL_CENTER,
} from './terrain.js';
import { createWorld } from './world.js';
import { PlayerCar, createTrafficCar } from './car.js';
import { GameAudio } from './audio.js';
import { createMarker } from './festival.js';
import { buildEvents, buildTraps, RaceSession } from './race.js';
import { GameUI } from './ui.js';
import { Input } from './input.js';

const $ = (id) => document.getElementById(id);
const SAVE_KEY = 'driving-horizons-france-save-v2';

// ===========================================================================
// Persistent festival profile
// ===========================================================================
function defaultProgress() {
  return { credits: 12500, xp: 0, events: {}, traps: {}, music: true, sound: true };
}
function loadProgress() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return defaultProgress();
    const p = JSON.parse(raw);
    return { ...defaultProgress(), ...p, events: p.events || {}, traps: p.traps || {} };
  } catch {
    return defaultProgress();
  }
}
const progress = loadProgress();
let saveTimer = 0;
function saveProgress() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(progress)); } catch {}
  }, 120);
}

// ===========================================================================
// Global game state
// ===========================================================================
let renderer, scene, camera, composer, bloomPass;
let roads, world, car, audio, ui, input, race;
let events = [], traps = [], markers = [], traffic = [];
let mode = 'menu'; // menu | driving | racing | paused | map | results
let mapReturnMode = null;
let cameraMode = 0; // 0 chase, 1 bonnet
let cameraSnap = true;
let starting = false;
let ready = false;
let elapsed = 0;
let lastFrame = performance.now();
let interactTarget = null;
let lastRegionId = null;
let regionCooldown = 0;
let trapCooldown = 0;
let currentEvent = null;
let pendingToasts = [];
let drift = { active: false, score: 0, mult: 1, idle: 0 };
let quality = { pixelRatio: 1, bloom: true };

const camPos = new THREE.Vector3();
const camLook = new THREE.Vector3();
const focusTmp = new THREE.Vector3();
const MENU_LABELS = {
  lavender: 'LAVENDER SPRINT', loire: 'LOIRE DASH', paris: 'LUMIÈRES DE PARIS',
  alps: 'ALPINE ASCENT', cote: "CÔTE D'AZUR", finale: 'GRANDES ALPES',
};

// ===========================================================================
// Boot
// ===========================================================================
boot().catch((err) => {
  console.error(err);
  showFatal(err);
});

async function boot() {
  const canvas = $('game-canvas');
  if (!canvas) throw new Error('Canvas #game-canvas not found');

  audio = new GameAudio();
  input = new Input({ onAction: handleAction, touchRoot: $('touch-controls') });

  ui = new GameUI({
    roads: null, events: [], traps: [], progress,
    callbacks: {
      onStart: startGame,
      onResume: resumeGame,
      onRestartEvent: restartCurrentEvent,
      onQuit: quitToMenu,
      onOpenMap: openMap,
      onCloseMap: closeMap,
      onMapAction: handleMapAction,
      onResultsContinue: resultsContinue,
      onResultsRetry: resultsRetry,
      onResultsMap: resultsMap,
      onToggleMusic: toggleMusic,
      onToggleSound: toggleSound,
      onToggleAudio: toggleSound,
      onClick: () => audio?.click(),
      onHover: () => audio?.hover(),
    },
  });
  ui.setBootText('Laying out the routes of France…');
  await nextFrame();

  // ---- Renderer ----
  renderer = new THREE.WebGLRenderer({
    canvas, antialias: false, powerPreference: 'high-performance', stencil: false, alpha: false,
  });
  initRendererSize();
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x0b1220, 1);

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.25, 9000);
  camera.position.set(70, 25, 520);

  // ---- Road network, events, markers data ----
  roads = buildRoadNetwork();
  events = buildEvents(roads);
  traps = buildTraps(roads);
  ui.roads = roads;
  ui.events = events;
  ui.traps = traps;

  // ---- World ----
  ui.setBootText('Sculpting the Alps and planting lavender fields…');
  await nextFrame();
  world = createWorld(scene, renderer, roads);

  // Festival telemetry beacons
  for (const ev of events) {
    ev.marker = createMarker(scene, {
      x: ev.markerPos.x, z: ev.markerPos.z, color: ev.color, type: ev.typeLabel,
      label: MENU_LABELS[ev.id] || ev.name.toUpperCase(), height: 108, scale: 0.95,
    });
    markers.push(ev.marker);
  }
  for (const trap of traps) {
    trap.marker = createMarker(scene, {
      x: trap.markerPos.x, z: trap.markerPos.z, color: trap.color, type: 'SPEED TRAP',
      label: trap.name.toUpperCase(), height: 68, scale: 0.72,
    });
    markers.push(trap.marker);
  }

  // ---- Hero car ----
  ui.setBootText('Polishing the Ventoux GT and the HDR pipeline…');
  await nextFrame();
  car = new PlayerCar(scene, { paint: 0x0c46d6 });
  car.driftChain = 0; car.driftMult = 1; car.slipAngle = 0;
  initTraffic();
  resetMenuPose();

  race = new RaceSession(scene, roads, car, {
    onStart: () => { cameraSnap = true; ui.setEventCardVisible(true); },
    onCountdown: (label) => { ui.showCountdown(label, false); audio.countdown(false); },
    onGo: () => { ui.showCountdown('GO!', true); audio.countdown(true); },
    onCheckpoint: (info) => {
      audio.checkpoint();
      ui.showCheckpoint(`CHECKPOINT <i>·</i> <b>${String(info.index).padStart(2, '0')} / ${String(info.total).padStart(2, '0')}</b>`);
    },
    onFinish: handleFinish,
  });

  // ---- HDR post-processing pipeline (permanent) ----
  try {
    const w = window.innerWidth, h = window.innerHeight;
    const rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: 4 });
    composer = new EffectComposer(renderer, rt);
    composer.setPixelRatio(quality.pixelRatio);
    composer.setSize(w, h);
    composer.addPass(new RenderPass(scene, camera));
    bloomPass = new UnrealBloomPass(new THREE.Vector2(w, h), 0.46, 0.62, 0.9);
    composer.addPass(bloomPass);
    composer.addPass(new OutputPass());
  } catch (err) {
    console.warn('HDR composer unavailable, using direct HDR output', err);
    composer = null;
  }

  window.addEventListener('resize', onResize);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && (mode === 'driving' || mode === 'racing')) pauseGame();
  });

  // First frame & reveal
  ui.setBootText('Lights, camera, road trip.');
  await nextFrame();
  cameraSnap = true;
  updateCamera(0.016, false);
  focusTmp.set(car.x, heightAt(car.x, car.z) + 1.2, car.z);
  world.update(0.016, 0, camera, focusTmp);
  render();
  ready = true;
  document.body.classList.add('ready');
  lastFrame = performance.now();
  window.__DH__ = {
    THREE, renderer, scene, camera, world, car, roads, events, userData: {},
    get composer() { return composer; }, get bloomPass() { return bloomPass; },
    get mode() { return mode; }, get race() { return race; }, get quality() { return quality; },
    renderDirect() { renderer.setRenderTarget(null); renderer.render(scene, camera); },
  };
  requestAnimationFrame(frame);
}

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)));
}

function showFatal(err) {
  const el = $('global-error');
  if (!el) return;
  el.textContent = `Driving Horizons could not start.\n${err && err.message ? err.message : String(err)}`;
  el.classList.remove('hidden');
}

function initRendererSize() {
  const w = window.innerWidth, h = window.innerHeight;
  const pr = Math.min(window.devicePixelRatio || 1, w < 800 ? 1.25 : 1.5);
  quality.pixelRatio = pr;
  renderer.setPixelRatio(pr);
  renderer.setSize(w, h, false);
}

function onResize() {
  if (!renderer) return;
  const w = window.innerWidth, h = window.innerHeight;
  initRendererSize();
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  if (composer) {
    composer.setPixelRatio(quality.pixelRatio);
    composer.setSize(w, h);
  }
}

function render() {
  if (composer) composer.render();
  else renderer.render(scene, camera);
}

// ===========================================================================
// Traffic
// ===========================================================================
const TRAFFIC_COLORS = ['#b03a34', '#d9dbe0', '#274b8a', '#3d3f46', '#d9b23a', '#2d7a63', '#8a4a2e', '#e8e4da', '#5a6f8f'];
function initTraffic() {
  const main = roads.main;
  for (let i = 0; i < 9; i++) {
    const dir = i % 2 === 0 ? 1 : -1;
    const api = createTrafficCar(scene, TRAFFIC_COLORS[i % TRAFFIC_COLORS.length]);
    traffic.push({
      api, u: (i * 0.113 + 0.071) % 1, dir, speed: 10.5 + (i % 4) * 1.5,
      lane: dir > 0 ? 2.35 : -2.35,
    });
  }
}
function updateTraffic(dt) {
  const main = roads.main;
  for (const t of traffic) {
    t.u = (t.u + (t.dir * t.speed * dt) / main.length + 1) % 1;
    const p = sampleRoad(main, t.u, t.lane);
    t.api.setPose(p.x, p.z, p.yaw + (t.dir < 0 ? Math.PI : 0), 0);
    t.api.roll(dt, t.speed);
  }
}

// ===========================================================================
// Camera
// ===========================================================================
function resetMenuPose() {
  if (!car) return;
  const cx = FESTIVAL_CENTER.x, cz = FESTIVAL_CENTER.z;
  car.reset(cx + 11, cz + 15, 2.45);
  car.steer = 0.28;
  cameraSnap = true;
}

function updateMenuCamera(dt) {
  const cx = FESTIVAL_CENTER.x, cz = FESTIVAL_CENTER.z;
  const by = heightAt(cx, cz);
  const sway = Math.sin(elapsed * 0.055);
  camera.position.set(cx + 47 + sway * 4.5, by + 8.6 + Math.sin(elapsed * 0.09) * 0.7, cz - 35 + sway * 3.2);
  camLook.set(cx - 9, by + 4.6, cz + 6);
  camera.lookAt(camLook);
  if (Math.abs(camera.fov - 56) > 0.01) {
    camera.fov = 56;
    camera.updateProjectionMatrix();
  }
}

function updateCamera(dt, live) {
  if (!car) return;
  const h = heightAt(car.x, car.z);
  if (ready && mode === 'menu') { updateMenuCamera(dt); return; }
  const fx = Math.sin(car.yaw), fz = Math.cos(car.yaw);
  const speedF = clamp(Math.abs(car.forwardSpeed) / 64, 0, 1);
  let targetFov = 60;

  if (cameraMode === 1) {
    camera.position.set(car.x + fx * 0.4, h + 1.34, car.z + fz * 0.4);
    camLook.set(car.x + fx * 22, h + 1.1, car.z + fz * 22);
    camera.lookAt(camLook);
    targetFov = 72 + speedF * 8;
    cameraSnap = false;
  } else {
    const dist = 7.5 + speedF * 2.6;
    const height = 2.9 + speedF * 0.55;
    const dx = car.x - fx * dist, dz = car.z - fz * dist;
    const dy = h + height;
    const lx = car.x + fx * (3.2 + speedF * 7.5);
    const ly = h + 1.28;
    const lz = car.z + fz * (3.2 + speedF * 7.5);
    if (cameraSnap || !live) {
      camPos.set(dx, dy, dz);
      camLook.set(lx, ly, lz);
      cameraSnap = false;
    } else {
      const kp = 1 - Math.exp(-dt * 6.2);
      const kl = 1 - Math.exp(-dt * 8.5);
      camPos.x += (dx - camPos.x) * kp;
      camPos.y += (dy - camPos.y) * kp;
      camPos.z += (dz - camPos.z) * kp;
      camLook.x += (lx - camLook.x) * kl;
      camLook.y += (ly - camLook.y) * kl;
      camLook.z += (lz - camLook.z) * kl;
    }
    const minY = heightAt(camPos.x, camPos.z) + 1.15;
    if (camPos.y < minY) camPos.y = minY;
    camera.position.copy(camPos);
    camera.lookAt(camLook);
    targetFov = 59 + speedF * 10;
  }
  const newFov = camera.fov + (targetFov - camera.fov) * Math.min(1, dt * 3.2);
  if (Math.abs(newFov - camera.fov) > 0.02 || camera.aspect !== window.innerWidth / window.innerHeight) {
    camera.fov = newFov;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
  }
}

// ===========================================================================
// Main loop
// ===========================================================================
function frame(now) {
  requestAnimationFrame(frame);
  const rawDt = Math.min(Math.max((now - lastFrame) / 1000, 0), 0.1);
  lastFrame = now;
  if (!ready) return;
  const dt = Math.min(rawDt, 0.05);
  elapsed += rawDt;
  try {
    update(dt);
    render();
  } catch (err) {
    console.error(err);
    showFatal(err);
    ready = false;
  }
}

function update(dt) {
  const playing = mode === 'driving' || mode === 'racing';
  let locked = false;

  if (playing) {
    if (mode === 'racing' && race.active && (race.phase === 'countdown' || race.phase === 'finished')) locked = true;
    const ctrl = input.state();
    car.step(dt, ctrl, world, { locked });
    car.updateVisual(dt, ctrl);

    if (mode === 'racing' && race.active) race.update(dt);

    const stillPlaying = mode === 'driving' || mode === 'racing';
    if (stillPlaying) {
      updateDrift(dt, true);
      updateTraps(dt);
      updateInteraction();
      updateRegions(dt);
      updateTraffic(dt);
      audio.updateEngine({
        active: true, rpm: car.rpm, throttle: locked ? 0.18 : ctrl.throttle,
        speed: car.speedKmh, gear: car.gear, drift: car.drift, offroad: car.offroad,
      });
      const reg = regionAt(car.x, car.z);
      ui.updateHUD(car, race.active ? race : null, reg);
      ui.drawCompass(car, buildCompassTargets());
      ui.drawMinimap(car, { race: race.active ? race : null, event: currentEvent });
    }
  } else {
    updateDrift(dt, false);
    audio.updateEngine({ active: false, rpm: 900, throttle: 0, speed: 0, gear: 1, drift: 0, offroad: false });
    if (mode !== 'paused' && mode !== 'map') updateTraffic(dt);
  }

  // World markers always breathe & billboard nicely
  for (const m of markers) {
    m.group.userData.camDist = camera.position.distanceTo(m.group.position);
    m.update(elapsed);
  }

  updateCamera(dt, playing);
  focusTmp.set(car.x, heightAt(car.x, car.z) + 1.2, car.z);
  world.update(dt, elapsed, camera, focusTmp);
}

// ===========================================================================
// Driving systems: drift, speed traps, interactions, region discovery
// ===========================================================================
function resetDrift() {
  drift.active = false; drift.score = 0; drift.mult = 1; drift.idle = 0;
  if (car) { car.driftChain = 0; car.driftMult = 1; car.slipAngle = 0; }
  $('drift-meter')?.classList.remove('show');
}

function updateDrift(dt, live) {
  if (!live || !car) {
    if (drift.active || drift.score > 0) resetDrift();
    return;
  }
  const drifting = car.drift > 0.24 && car.speedKmh > 35;
  if (drifting) {
    drift.active = true;
    drift.idle = 0;
    drift.mult = 1 + Math.min(4, Math.floor(drift.score / 450) * 0.5);
    drift.score += dt * car.drift * Math.min(car.speedKmh, 240) * 0.55 * drift.mult;
    car.driftChain = drift.score;
    car.driftMult = drift.mult;
    car.slipAngle = Math.atan2(car.lateralSpeed || 0, Math.max(3, Math.abs(car.forwardSpeed || 0)));
  } else if (drift.active) {
    drift.idle += dt;
    if (drift.idle > 0.7) {
      const gained = Math.round(drift.score);
      if (gained > 80) {
        const xp = Math.round(gained * 0.35);
        const cr = Math.round(gained * 0.12);
        progress.credits += cr;
        addXP(xp);
        saveProgress();
        ui.syncProfile();
        ui.skill('Drift Chain', `+${xp} XP · +${cr} CR`);
        ui.toast(`<b>DRIFT CHAIN</b> · ${fmtInt(gained)} PTS`, { icon: '↯', cls: 'best', duration: 2800 });
      }
      drift.active = false; drift.score = 0; drift.mult = 1; drift.idle = 0;
      car.driftChain = 0; car.driftMult = 1;
    }
  }
}

function updateTraps(dt) {
  trapCooldown = Math.max(0, trapCooldown - dt);
  if (trapCooldown > 0 || car.speedKmh < 40) return;
  for (const trap of traps) {
    if (Math.hypot(car.x - trap.x, car.z - trap.z) < 9.5) {
      trapCooldown = 6;
      const speed = Math.round(car.speedKmh);
      const rec = progress.traps[trap.id];
      if (!rec || speed > rec.best) {
        progress.traps[trap.id] = { best: speed };
        progress.credits += trap.rewardCR;
        addXP(trap.rewardXP);
        saveProgress();
        ui.syncProfile();
        ui.toast(`<b>SPEED TRAP</b> · ${speed} KM/H · +${trap.rewardCR} CR`, { icon: '⚡', cls: 'green', duration: 3600 });
        audio.speedTrap();
      } else {
        ui.toast(`<b>SPEED TRAP</b> · ${speed} KM/H`, { icon: '⚡', duration: 2200 });
      }
      break;
    }
  }
}

function updateInteraction() {
  let best = null, bestD = 12.5;
  if (mode === 'driving' && !race.active) {
    for (const ev of events) {
      const d = Math.hypot(car.x - ev.markerPos.x, car.z - ev.markerPos.z);
      if (d < bestD) { bestD = d; best = ev; }
    }
  }
  interactTarget = best;
  if (best) {
    if (!ui.isUnlocked(best)) ui.setInteract(`LOCKED · COMPLETE ${best.unlock} EVENTS`, best.name);
    else ui.setInteract(`${best.typeLabel} · ENTER`, best.name);
  } else {
    ui.setInteract(null);
  }
}

function updateRegions(dt) {
  regionCooldown = Math.max(0, regionCooldown - dt);
  const reg = regionAt(car.x, car.z);
  if (reg.id !== lastRegionId) {
    lastRegionId = reg.id;
    if (regionCooldown <= 0 && mode === 'driving') {
      regionCooldown = 6;
      ui.showIntro(reg);
    }
  }
}

function buildCompassTargets() {
  const targets = [];
  if (race.active && race.phase !== 'finished') {
    const cp = race.currentCheckpoint();
    if (cp) targets.push({ x: cp.x, z: cp.z, color: cp.isFinish ? '#7cf0c0' : '#ffd166', primary: true, label: true, always: true });
    return targets;
  }
  for (const ev of events) {
    const d = Math.hypot(ev.markerPos.x - car.x, ev.markerPos.z - car.z);
    if (d < 680) targets.push({ x: ev.markerPos.x, z: ev.markerPos.z, color: ev.color, primary: false });
  }
  for (const trap of traps) {
    const d = Math.hypot(trap.x - car.x, trap.z - car.z);
    if (d < 380) targets.push({ x: trap.x, z: trap.z, color: trap.color, primary: false });
  }
  return targets;
}

function addXP(n) {
  if (!n) return;
  const before = 1 + Math.floor(progress.xp / 1000);
  progress.xp += n;
  const after = 1 + Math.floor(progress.xp / 1000);
  if (after > before) {
    ui.toast(`<b>LEVEL ${after}</b> · the festival is taking notice`, { icon: '↑', cls: 'green', duration: 3800 });
  }
}

function fmtInt(n) { return Math.round(n).toLocaleString('en-US'); }

// ===========================================================================
// Mode transitions
// ===========================================================================
function fadeDo(fn) {
  const fade = $('fade');
  fade.classList.add('on');
  setTimeout(() => {
    try { fn(); } finally {
      setTimeout(() => fade.classList.remove('on'), 90);
    }
  }, 340);
}

function startGame() {
  if (mode !== 'menu' || starting) return;
  starting = true;
  audio.start();
  audio.setMuted(!progress.sound);
  audio.setMusic(!!progress.music);
  ui.setToggles(progress.music, progress.sound);
  const main = roads.main;
  const startU = nearestU(main, 120, 560) + 0.0008;
  fadeDo(() => {
    const s = sampleRoad(main, startU, -1.6);
    car.reset(s.x, s.z, s.yaw);
    cameraSnap = true;
    cameraMode = 0;
    mode = 'driving';
    document.body.classList.add('playing');
    ui.showHUD();
    ui.setInteract(null);
    ui.hideCountdown();
    lastRegionId = regionAt(car.x, car.z).id;
    regionCooldown = 5;
    trapCooldown = 2;
    resetDrift();
    interactTarget = null;
    starting = false;
    input.clear();
    ui.showIntro(REGIONS[lastRegionId]);
    const first = events[0];
    ui.toast(`<b>${first.name.toUpperCase()}</b> · ${first.lengthKm.toFixed(1)} km · follow the gold beacon`, { icon: '★', duration: 4600 });
  });
}

function pauseGame() {
  if (mode !== 'driving' && mode !== 'racing') return;
  mode = 'paused';
  ui.showPause(race.active && race.phase !== 'finished' && race.phase !== 'idle');
  input.clear();
  audio.updateEngine({ active: false, rpm: 900, throttle: 0, speed: 0, gear: 1 });
}

function resumeGame() {
  if (mode !== 'paused') return;
  ui.hidePause();
  if (race.active && race.phase !== 'finished' && race.phase !== 'idle') mode = 'racing';
  else mode = 'driving';
  cameraSnap = true;
  input.clear();
}

function quitToMenu() {
  if (mode !== 'paused') return;
  ui.hidePause();
  disposeRace();
  ui.hideCountdown();
  ui.hideHUD();
  resetDrift();
  currentEvent = null;
  mode = 'menu';
  document.body.classList.remove('playing');
  resetMenuPose();
  input.clear();
  audio.updateEngine({ active: false, rpm: 900, throttle: 0, speed: 0, gear: 1 });
  ui.setSaveHint();
  saveProgress();
}

function openMap() {
  if (mode === 'map' || mode === 'results' || mode === 'menu') return;
  mapReturnMode = mode;
  if (mode === 'paused') ui.hidePause();
  mode = 'map';
  input.clear();
  const reg = regionAt(car.x, car.z);
  ui.openMap({
    playerPos: { x: car.x, z: car.z }, playerYaw: car.yaw, regionId: reg.id,
    activeRace: race.active && race.phase !== 'idle',
  });
}

function closeMap() {
  if (mode !== 'map') return;
  ui.closeMap();
  if (mapReturnMode === 'paused') {
    mode = 'paused';
    ui.showPause(race.active && race.phase !== 'finished' && race.phase !== 'idle');
  } else {
    mode = mapReturnMode === 'racing' ? 'racing' : 'driving';
  }
  mapReturnMode = null;
  input.clear();
}

function handleMapAction(action, item) {
  if (!item || mode !== 'map') return;
  if (race.active && race.phase !== 'idle') return;
  if (action === 'start') {
    if (ui.isUnlocked(item) && !traps.includes(item)) {
      ui.closeMap(); mapReturnMode = null;
      ui.hidePause();
      mode = 'driving';
      startRace(item);
    }
    return;
  }
  if (action === 'travel') {
    ui.closeMap(); mapReturnMode = null;
    ui.hidePause();
    teleportTo(item.startPos.x, item.startPos.z, item.startPos.yaw);
    mode = 'driving';
    resetDrift();
    input.clear();
    const reg = regionAt(car.x, car.z);
    lastRegionId = reg.id; regionCooldown = 4;
    ui.toast(`<b>FAST TRAVEL</b> · ${item.name}`, { icon: '➤', duration: 2800 });
  }
}

function teleportTo(x, z, yaw) {
  car.reset(x, z, yaw);
  car.driftChain = 0;
  cameraSnap = true;
  trapCooldown = 1.5;
}

function recoverToRoad() {
  if (!(mode === 'driving' || mode === 'racing')) return;
  if (mode === 'racing' && race.active && race.phase !== 'racing') return;
  const nr = roads.nearestRoad(car.x, car.z);
  let s = nr ? nr.sample : null;
  if (!s) {
    let bd = Infinity;
    for (const smp of roads.samples) {
      const d = (smp.x - car.x) ** 2 + (smp.z - car.z) ** 2;
      if (d < bd) { bd = d; s = smp; }
    }
  }
  if (!s) return;
  const yaw = Math.atan2(s.tx, s.tz);
  car.reset(s.x, s.z, yaw);
  cameraSnap = true;
  ui.showRespawn();
  input.clear();
}

function toggleCamera() {
  if (!(mode === 'driving' || mode === 'racing' || mode === 'paused')) return;
  cameraMode = cameraMode === 0 ? 1 : 0;
  cameraSnap = true;
}

function startRace(event) {
  if (starting || mode === 'menu' || mode === 'map') return;
  if (!ui.isUnlocked(event)) {
    ui.toast(`<b>LOCKED</b> · complete ${event.unlock} events to unlock ${event.name}`, { icon: '🔒', duration: 3200 });
    return;
  }
  if (race.active) disposeRace();
  pendingToasts = [];
  starting = true;
  input.clear();
  resetDrift();
  interactTarget = null;
  ui.setInteract(null);
  fadeDo(() => {
    mode = 'racing';
    currentEvent = event;
    cameraMode = 0;
    cameraSnap = true;
    lastRegionId = regionAt(event.startPos.x, event.startPos.z).id;
    regionCooldown = 99;
    trapCooldown = 2;
    event.marker?.setVisible(false);
    race.start(event);
    starting = false;
  });
}

function disposeRace() {
  if (!race) return;
  race.event?.marker?.setVisible(true);
  race.dispose();
  ui.setEventCardVisible(false);
  ui.hideCountdown();
}

function handleFinish(result) {
  const ev = result.event;
  const prev = progress.events[ev.id];
  result.isBest = !prev || result.time < prev.best;
  result.best = result.isBest ? result.time : prev.best;

  const beforeDone = ui.completedCount();
  progress.credits += result.credits;
  const xpBefore = progress.xp;
  progress.events[ev.id] = {
    best: result.best, pos: result.place,
    stars: Math.max(result.stars, prev?.stars || 0),
  };
  const afterDone = ui.completedCount();

  // XP + level-up handling
  progress.xp += result.xp;
  saveProgress();
  ui.syncProfile();
  ui.setSaveHint();

  const lvlBefore = 1 + Math.floor(xpBefore / 1000);
  const lvlAfter = 1 + Math.floor(progress.xp / 1000);

  if (ev.id === 'finale') {
    if (afterDone >= events.length) {
      pendingToasts.push({ html: '<b>FESTIVAL CHAMPION</b> · every Driving Horizons event conquered', opts: { icon: '🏆', cls: 'best', duration: 5600 } });
    }
  } else if (beforeDone < 3 && afterDone >= 3) {
    pendingToasts.push({ html: '<b>FESTIVAL MILESTONE</b> · Route des Grandes Alpes unlocked', opts: { icon: '★', cls: 'best', duration: 5000 } });
  }
  if (lvlAfter > lvlBefore) {
    pendingToasts.push({ html: `<b>LEVEL ${lvlAfter}</b> · the festival is taking notice`, opts: { icon: '↑', cls: 'green', duration: 4200 } });
  }

  resetDrift();
  audio.updateEngine({ active: false, rpm: 900, throttle: 0, speed: 0, gear: 1 });
  audio.finish(result.place === 1);
  input.clear();
  interactTarget = null;
  ui.setInteract(null);
  mode = 'results';
  ui.showResults(result, prev?.best ?? null);
}

function flushPendingToasts() {
  const list = pendingToasts;
  pendingToasts = [];
  list.forEach((t, i) => setTimeout(() => ui.toast(t.html, t.opts), 350 + i * 800));
}

function resultsContinue() {
  if (mode !== 'results') return;
  ui.hideResults();
  disposeRace();
  mode = 'driving';
  input.clear();
  resetDrift();
  cameraSnap = true;
  regionCooldown = 6;
  offfsetsAfterRace();
  flushPendingToasts();
}

function offfsetsAfterRace() {
  // Refresh location label silently so crossing the finish line never triggers
  // a stale region intro; the next genuine region change still gets announced.
  lastRegionId = regionAt(car.x, car.z).id;
  currentEvent = null;
}

function resultsRetry() {
  if (mode !== 'results' || !race.event) return;
  const ev = race.event;
  ui.hideResults();
  disposeRace();
  mode = 'driving';
  startRace(ev);
}

function resultsMap() {
  if (mode !== 'results') return;
  const evId = race.event?.id;
  ui.hideResults();
  disposeRace();
  mode = 'driving';
  resetDrift();
  input.clear();
  pendingToasts = [];
  openMap();
  if (evId) ui.selectMapItem(evId);
}

function restartCurrentEvent() {
  if (mode !== 'paused' || !race.event || !race.active) return;
  const ev = race.event;
  ui.hidePause();
  ui.hideCountdown();
  disposeRace();
  mode = 'driving';
  pendingToasts = [];
  startRace(ev);
}

// ===========================================================================
// Audio toggles
// ===========================================================================
function toggleSound() {
  progress.sound = !progress.sound;
  audio.start();
  audio.setMuted(!progress.sound);
  ui.setToggles(progress.music, progress.sound);
  saveProgress();
  if (progress.sound) audio.click();
  ui.toast(`<b>SOUND</b> · ${progress.sound ? 'ON' : 'MUTED'}`, { icon: progress.sound ? '♪' : '×', duration: 1800 });
}

function toggleMusic() {
  progress.music = !progress.music;
  audio.start();
  audio.setMusic(progress.music);
  ui.setToggles(progress.music, progress.sound);
  saveProgress();
  ui.toast(`<b>MUSIC</b> · ${progress.music ? 'ON' : 'OFF'}`, { icon: '♫', duration: 1800 });
}

// ===========================================================================
// Keyboard / touch actions
// ===========================================================================
function handleAction(code) {
  if (!ready) return;
  switch (code) {
    case 'Enter':
      if (mode === 'menu') startGame();
      else if (mode === 'driving' && interactTarget) tryInteract();
      else if (mode === 'results') resultsContinue();
      else if (mode === 'paused') resumeGame();
      break;
    case 'KeyE':
      if (mode === 'driving' && interactTarget) tryInteract();
      break;
    case 'Escape':
      if (mode === 'map') closeMap();
      else if (mode === 'paused') resumeGame();
      else if (mode === 'driving' || mode === 'racing') pauseGame();
      break;
    case 'KeyP':
      if (mode === 'paused') resumeGame();
      else if (mode === 'driving' || mode === 'racing') pauseGame();
      break;
    case 'KeyM':
    case 'Tab':
      if (mode === 'map') closeMap();
      else if (mode === 'driving' || mode === 'racing' || mode === 'paused') openMap();
      break;
    case 'KeyR':
      if (mode === 'driving' || mode === 'racing') recoverToRoad();
      break;
    case 'KeyC':
      toggleCamera();
      break;
  }
}

function tryInteract() {
  if (!interactTarget) return;
  const ev = interactTarget;
  if (!ui.isUnlocked(ev)) {
    ui.toast(`<b>LOCKED</b> · complete ${ev.unlock} events to unlock ${ev.name}`, { icon: '🔒', duration: 3200 });
    audio.click();
    return;
  }
  startRace(ev);
}
