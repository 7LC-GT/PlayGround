// Driving Horizons: France — main runtime, game loop, UI and event systems.
import '@fontsource/bebas-neue/latin-400.css';
import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/latin-600.css';
import '@fontsource/manrope/latin-700.css';
import '@fontsource/manrope/latin-800.css';
import './styles.css';

import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { AfterimagePass } from 'three/addons/postprocessing/AfterimagePass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { FXAAPass } from 'three/addons/postprocessing/FXAAPass.js';

import { World } from './world.js';
import { Vehicle } from './vehicle.js';
import { preloadCarModels, setLowSpecCars } from './carModel.js';
import { GameAudio } from './audio.js';
import { WeatherSystem } from './weather.js';
import { AmbientRacers } from './ambientRacers.js';
import { TrafficCars } from './traffic.js';
import { EVENTS, WORLD, ROADS, REGION_NAMES, FIELDS, CAR_MODELS, LIVERIES } from './config.js';
import { prepareEvents, sampleRoute, samplePath, aiSpeedAt, isLoopEvent, isTimedEvent } from './events.js';
import { terrainHeight, terrainNormal, regionAt } from './terrain.js';
import { clamp, lerp, damp, angleDiff, formatTime, formatShortTime, formatScore, TAU } from './utils.js';

const $ = (id) => document.getElementById(id);
const MQ = (q) => (typeof window.matchMedia === 'function' ? window.matchMedia(q).matches : false);
const TOUCH_UI = MQ('(pointer: coarse)') || ((navigator.maxTouchPoints || 0) > 0 && MQ('(hover: none)'));
const COARSE = TOUCH_UI;
if (TOUCH_UI) document.documentElement.classList.add('touch-ui');
const show = (el, on) => el && el.classList.toggle('hidden', !on);
const fmtInt = (n) => Math.round(n).toLocaleString('en-US');
const VEHICLES = CAR_MODELS.vehicles;
const DEFAULT_VEHICLE_ID = CAR_MODELS.player.model || 'kestrel-r';
const PROFILE_KEY = 'horizons-profile-v1';
const DEFAULT_LIVERY_ID = 'factory';
const LIVERIES_BY_ID = Object.fromEntries(LIVERIES.map((livery) => [livery.id, livery]));
const hexCss = (n) => '#' + ((n ?? 0x888888) >>> 0).toString(16).padStart(6, '0');
const eventVehicleId = (ev) => ev.vehicle || ((ev.type === 'timeattack' || ev.type === 'hillclimb') ? 'kestrel-r' : 'vanguard');
const eventEligibleIds = (ev) => {
  const ids = Array.isArray(ev.vehicles) && ev.vehicles.length ? ev.vehicles : [eventVehicleId(ev)];
  const valid = ids.filter((id) => !!VEHICLES[id]);
  return valid.length ? valid : [eventVehicleId(ev)];
};
const eventOwnedVehicleId = (ev, preferredId = null) => {
  const eligible = eventEligibleIds(ev);
  if (preferredId && eligible.includes(preferredId) && ownedVehicles.has(preferredId)) return preferredId;
  return eligible.find((id) => ownedVehicles.has(id)) || null;
};

const EVENT_ICONS = {
  circuit: '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 4a8 8 0 1 0 8 8h-3a5 5 0 1 1-5-5V4Z" fill="currentColor"/></svg>',
  sprint: '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M4 12h12l-4-4 1.6-1.6L20 12l-6.4 5.6L12 16l4-4H4Z" fill="currentColor"/></svg>',
  hill: '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M3 19 10 6l4 7 2-3 5 9H3Z" fill="currentColor"/></svg>',
  drift: '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M5 17c0-6 4-9 9-9 2 0 3 .4 4 1.2V6l3 3.6-3 3.6V10c-1-.7-2.3-1-4-1-3.6 0-6 2.3-6 8H5Z" fill="currentColor"/></svg>',
  speed: '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 4a8 8 0 0 0-8 8h2.2a5.8 5.8 0 0 1 11.6 0H20a8 8 0 0 0-8-8Zm.7 5.3-3.8 5.1a1.2 1.2 0 1 0 1.9 1.4l4.4-4.6-2.5-1.9Z" fill="currentColor"/></svg>',
  rally: '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M6 3v18h2.2v-7H18l-2.5-4L18 6H8.2V3H6Zm2.2 5H14l-1.3 2 1.3 2H8.2V8Z" fill="currentColor"/></svg>',
  timeattack: '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M9 2h6v2h-2v1.1a8 8 0 1 1-2 0V4H9V2Zm3 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm-.9 2.5h1.8v4.2l3 1.7-.9 1.6-3.9-2.2V9.5Z" fill="currentColor"/></svg>',
};
const formatTargetValue = (ev, value) =>
  ev.type === 'speed' ? `${value} km/h`
    : isTimedEvent(ev) ? formatShortTime(value)
    : `${formatScore(value)} pts`;
const eventTagline = (ev) => {
  if (isLoopEvent(ev)) return `${ev.laps} LAPS`;
  if (ev.type === 'rally') return `${ev.splits?.length || 3} SPLITS`;
  if (ev.type === 'timeattack') return 'AGAINST THE CLOCK';
  if (ev.type === 'hillclimb') return 'TIME ATTACK';
  if (ev.type === 'drift') return `${ev.duration} SEC`;
  if (ev.type === 'speed') return 'TOP SPEED';
  return 'POINT TO POINT';
};
const eventListSub = (ev) => {
  if (ev.type === 'circuit') return `${ev.laps} laps · ${ev.carClass}`;
  if (ev.type === 'drift') return `${ev.duration}s · ${ev.carClass}`;
  if (ev.type === 'speed') return `${ev.carClass} · Gold ${ev.targets.gold} km/h`;
  if (isTimedEvent(ev)) return `${ev.carClass} · Gold ${formatShortTime(ev.targets.gold)}`;
  return `${ev.carClass} · Sprint`;
};
const eventMapGlyph = (ev) => {
  if (ev.type === 'rally') return 'R';
  if (ev.type === 'timeattack') return 'T';
  if (ev.type === 'hillclimb') return '▲';
  if (ev.type === 'speed') return '»';
  if (ev.type === 'drift') return '◇';
  if (ev.type === 'circuit') return '○';
  return '➤';
};
const SURFACE_LABELS = {
  asphalt: 'ASPHALT', gravel: 'GRAVEL', grass: 'GRASS', lavender: 'LAVENDER',
  vineyard: 'VINEYARD', field: 'CROP FIELD', water: 'WATER',
};
const RIVAL_DEFS = [
  { name: 'Élodie Martin', color: 0xd93b3b, stripe: 0xf5f0e4, accent: 0x1c1c22, model: 'kestrel-r' },
  { name: 'Luc Moreau', color: 0xe6b23c, stripe: 0x1c1c22, accent: 0x1c1c22 },
  { name: 'Camille Laurent', color: 0x2f8f6b, stripe: 0xf5f0e4, accent: 0x111111 },
  { name: 'Théo Girard', color: 0x7a56c9, stripe: 0xf5f0e4, accent: 0x111111 },
];
const GEAR_LABELS = null;

// ---------------------------------------------------------------------------
// DOM handles
// ---------------------------------------------------------------------------
const dom = {
  loader: $('loader'), fatal: $('fatal'), hud: $('hud'), menu: $('menu'),
  speed: $('speed-val'), gear: $('gear-val'), rpm: $('rpm-val'), rpmArc: $('rpm-arc'), rpmTicks: $('rpm-ticks'),
  surface: $('surface-val'), region: $('region-name'), credits: $('credits-val'), carMeta: $('car-meta-label'), menuCredits: $('menu-credits-val'), menuGarageCar: $('menu-garage-car'),
  fpsChip: $('fps-chip'), fpsVal: $('fps-val'), menuFpsChip: $('menu-fps-chip'), menuFpsVal: $('menu-fps-val'),
  freePanel: $('free-panel'), racePanel: $('race-panel'), eventHud: $('event-hud'),
  raceTag: $('race-tag'), raceName: $('race-name'), raceLap: $('race-lap'), raceTime: $('race-time'),
  nextEvent: $('next-event'), neDist: $('ne-dist'), neIcon: $('ne-icon'), neName: $('ne-name'), neTag: $('ne-tag'), neArrow: $('ne-arrow'),
  skillMult: $('skill-mult'), skillScore: $('skill-score'), skillSub: $('skill-sub'), skillChain: $('skill-chain'),
  leaderboard: $('leaderboard'), targets: $('targets'),
  minimap: $('minimap'), prompt: $('prompt'), promptEvent: $('prompt-event'), promptKey: $('prompt-key'), countdown: $('countdown'), toasts: $('toasts'),
  audioBtn: $('audio-btn'), mapBtn: $('map-btn'), cameraBtn: $('camera-btn'), cameraLabel: $('camera-label'), cameraHint: $('camera-hint'), startBtn: $('start-btn'), menuMapBtn: $('menu-map-btn'), menuGarageBtn: $('menu-garage-btn'),
  garageOverlay: $('garage-overlay'), garageList: $('garage-list'), garageCredits: $('garage-credits-val'), garageClose: $('garage-close'), pauseGarageBtn: $('pause-garage-btn'),
  weatherChip: $('weather-chip'), weatherIcon: $('weather-icon'), weatherName: $('weather-name'), weatherNext: $('weather-next'),
  mapOverlay: $('map-overlay'), mapClose: $('map-close'), eventList: $('event-list'), mapCanvas: $('map-canvas'),
  eventDetail: $('event-detail'), mapWrap: document.querySelector('.map-canvas-wrap'),
  pauseOverlay: $('pause-overlay'), resumeBtn: $('resume-btn'), restartBtn: $('restart-btn'), pauseMapBtn: $('pause-map-btn'), quitBtn: $('quit-event-btn'),
  qualitySetting: $('quality-setting'), musicSetting: $('music-setting'), hdrSetting: $('hdr-setting'), motionSetting: $('motion-setting'),
  resultsOverlay: $('results-overlay'), resultsKicker: $('results-kicker'), resultsTitle: $('results-title'),
  resultsMedal: $('results-medal'), resultsHeadline: $('results-headline'), resultStats: $('result-stats'), resultReward: $('result-reward'),
  resultContinue: $('result-continue'), resultRetry: $('result-retry'), resultMap: $('result-map'),
  touchLeft: $('touch-left'), touchRight: $('touch-right'), touchHandbrake: $('touch-handbrake'),
  touchBrake: $('touch-brake'), touchThrottle: $('touch-throttle'),
};

// ---------------------------------------------------------------------------
// Global game state
// ---------------------------------------------------------------------------
const audio = new GameAudio();
const input = {
  keys: new Set(),
  touch: { left: false, right: false, throttle: false, brake: false, handbrake: false },
};
const game = {
  mode: 'loading', // loading | menu | free | event | results
  paused: false,
  credits: 12500,
  ready: false,
  time: 0,
  eventData: null,
  nearestEvent: null,
  regionName: '',
};
const skill = { active: false, chain: 0, base: 0, grace: 0, bankedAt: -10, lastBanked: 0, mult: 1 };
let race = null;
let world = null;
let player = null;
let scene = null;
let weather = null;
let ambientRacers = null;
let traffic = null;
let ownedVehicles = new Set([DEFAULT_VEHICLE_ID]);
let selectedVehicleId = DEFAULT_VEHICLE_ID;
let vehicleLiveries = Object.fromEntries(Object.keys(VEHICLES).map((id) => [id, DEFAULT_LIVERY_ID]));
const getLiveryId = (vehicleId) => (LIVERIES_BY_ID[vehicleLiveries[vehicleId]] ? vehicleLiveries[vehicleId] : DEFAULT_LIVERY_ID);
const getVehicleLivery = (vehicleId) => LIVERIES_BY_ID[getLiveryId(vehicleId)] || LIVERIES_BY_ID[DEFAULT_LIVERY_ID];
const liveryColors = (cfg, livery) => (livery && !livery.factory
  ? { color: livery.paint, stripe: livery.stripe, accent: livery.accent }
  : { color: cfg.color, stripe: cfg.stripe, accent: cfg.accent });
const garageState = { open: false, pausedGame: false, returnToResults: false };

// Camera
const cam = {
  mode: 0,
  yaw: 0,
  pos: new THREE.Vector3(),
  look: new THREE.Vector3(),
  shake: 0,
  orbit: 0.9,
  lookOrbit: 0,
  zoom: 1,
  fov: 58,
  snap: true,
};

// Anti-aliasing: 4x supersampling (2x linear resolution) on hardware plus the
// MSAA scene target and a final FXAA pass. Software rasterisers keep their
// adaptive low resolution and rely on FXAA for edge smoothing.
const AA_SUPERSAMPLE = 2;
const MAX_SUPERSAMPLED_RATIO = 2;
const withAASupersample = (ratio, software) => (
  software ? ratio : Math.min(MAX_SUPERSAMPLED_RATIO, ratio * AA_SUPERSAMPLE)
);

const settings = {
  quality: 'medium',
  music: true,
  hdr: false,
  motion: false,
};
try {
  const saved = JSON.parse(localStorage.getItem('horizons-settings') || '{}');
  if (saved && typeof saved === 'object') Object.assign(settings, saved);
} catch (_) {}
const camModes = [
  { name: 'Chase', dist: 7.4, height: 2.75, ahead: 2.4, fov: 58, side: 0 },
  { name: 'Close', dist: 5.3, height: 2.05, ahead: 1.8, fov: 64, side: 0 },
  { name: 'Hood', dist: 0, height: 0, ahead: 0, fov: 72, side: 0 },
  { name: 'Interior', dist: 0, height: 0, ahead: 4.8, fov: 68, side: 0 },
  { name: 'Cinematic', dist: 7.8, height: 1.35, ahead: 0, fov: 46, side: 0 },
];

// ---------------------------------------------------------------------------
// Player profile: credits, owned vehicles and selection persist locally
// ---------------------------------------------------------------------------
function loadProfile() {
  try {
    const saved = JSON.parse(localStorage.getItem(PROFILE_KEY) || 'null');
    if (!saved || typeof saved !== 'object') return;
    if (Number.isFinite(saved.credits)) game.credits = Math.max(0, Math.round(saved.credits));
    ownedVehicles = new Set([DEFAULT_VEHICLE_ID]);
    if (Array.isArray(saved.ownedVehicles)) {
      for (const id of saved.ownedVehicles) {
        if (VEHICLES[id]) ownedVehicles.add(id);
      }
    }
    if (typeof saved.selectedVehicle === 'string' && VEHICLES[saved.selectedVehicle] && ownedVehicles.has(saved.selectedVehicle)) {
      selectedVehicleId = saved.selectedVehicle;
    }
    const savedLiveries = saved.liveries && typeof saved.liveries === 'object' ? saved.liveries : {};
    vehicleLiveries = {};
    for (const id of Object.keys(VEHICLES)) {
      const wanted = savedLiveries[id];
      vehicleLiveries[id] = typeof wanted === 'string' && LIVERIES_BY_ID[wanted] ? wanted : DEFAULT_LIVERY_ID;
    }
  } catch (_) {}
}

function saveProfile() {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify({
      credits: Math.round(game.credits),
      ownedVehicles: [...ownedVehicles],
      selectedVehicle: selectedVehicleId,
      liveries: { ...vehicleLiveries },
    }));
  } catch (_) {}
}

function updateCarMeta() {
  const cfg = VEHICLES[selectedVehicleId] || VEHICLES[DEFAULT_VEHICLE_ID];
  if (dom.carMeta) dom.carMeta.textContent = cfg.metaLabel || cfg.spec || cfg.name;
  if (dom.menuGarageCar) dom.menuGarageCar.textContent = cfg.shortName || cfg.name;
}

function createPlayerVehicle(id = selectedVehicleId) {
  const cfg = VEHICLES[id] || VEHICLES[DEFAULT_VEHICLE_ID];
  const livery = getVehicleLivery(cfg.id);
  const colors = liveryColors(cfg, livery);
  const v = new Vehicle(scene, {
    color: colors.color, stripe: colors.stripe, accent: colors.accent, plate: cfg.plate,
    model: cfg.model, livery: livery.id, isPlayer: true,
  });
  v.yOffset = 0.02;
  v.vehicleId = cfg.id;
  return v;
}

function applyPlayerVehicle(id, { persist = true, notify = false, force = false } = {}) {
  const cfg = VEHICLES[id];
  if (!cfg || !ownedVehicles.has(id) || !scene) return false;
  if (player && player.vehicleId === id && !force) {
    selectedVehicleId = id;
    updateCarMeta();
    if (persist) saveProfile();
    return true;
  }
  const old = player;
  const physics = old?.physics || null;
  const oldBodyY = old?.bodyY ?? 0;
  const oldLight = old?.lightBoost ?? 0;
  if (old) {
    scene.remove(old.root);
    old.model?.dispose?.();
  }
  const next = createPlayerVehicle(id);
  if (physics) { next.physics = physics; physics.setVehicle?.(cfg.id); }
  next.bodyY = oldBodyY;
  next.lightBoost = oldLight;
  player = next;
  selectedVehicleId = id;
  player.sync(0, true);
  updateCarMeta();
  if (persist) saveProfile();
  renderGarage();
  renderEventList();
  if (mapState.open) renderEventDetail();
  if (notify) toast(`Now driving · ${cfg.name}`, cfg.spec, '#4ad9ff', 1900);
  return true;
}

function setVehicleLivery(vehicleId, liveryId, opts = {}) {
  const cfg = VEHICLES[vehicleId];
  const livery = LIVERIES_BY_ID[liveryId];
  if (!cfg || !livery) return false;
  if (getLiveryId(vehicleId) === liveryId) return true;
  vehicleLiveries[vehicleId] = liveryId;
  const active = !!(player && player.vehicleId === cfg.id && selectedVehicleId === cfg.id);
  if (active) applyPlayerVehicle(cfg.id, { persist: false, force: true, notify: false });
  if (opts.persist !== false) saveProfile();
  renderGarage();
  return true;
}

function selectVehicle(id, opts = {}) {
  const cfg = VEHICLES[id];
  if (!cfg) return false;
  if (!ownedVehicles.has(id)) {
    toast(`${cfg.name} locked`, `${fmtInt(cfg.price)} CR · purchase it in the garage`, '#ff8b4a', 2600);
    return false;
  }
  if (race && race.phase !== 'finished') {
    const reqId = race.vehicleId || eventVehicleId(race.ev);
    if (id !== reqId) {
      const eligible = eventEligibleIds(race.ev);
      const detail = eligible.length > 1
        ? `${race.ev.name} is running the ${VEHICLES[reqId].name}`
        : `${race.ev.name} runs the ${VEHICLES[reqId].name}`;
      toast('Vehicle locked for this event', detail, '#ff8b4a', 2600);
      return false;
    }
  }
  return applyPlayerVehicle(id, { notify: !opts.silent });
}

function buyVehicle(id, opts = {}) {
  const cfg = VEHICLES[id];
  if (!cfg) return false;
  if (ownedVehicles.has(id)) {
    if (!opts.noSelect) selectVehicle(id, { silent: true });
    return true;
  }
  if (game.credits < cfg.price) {
    toast(`${cfg.name} · ${fmtInt(cfg.price)} CR`, `You need ${fmtInt(cfg.price - game.credits)} more CR`, '#ff8b4a', 2600);
    return false;
  }
  game.credits -= cfg.price;
  ownedVehicles.add(id);
  const activeEvent = race && race.phase !== 'finished';
  saveProfile();
  updateCredits();
  if (!activeEvent && !opts.noSelect) applyPlayerVehicle(id);
  renderGarage();
  renderEventList();
  if (mapState.open) renderEventDetail();
  if (!opts.silent) {
    toast(`${cfg.name} purchased`, `− ${fmtInt(cfg.price)} CR · added to your garage`, '#ffd24a', 3400);
  }
  return true;
}

function renderGarage() {
  if (!dom.garageList) return;
  const ids = Object.keys(VEHICLES);
  dom.garageList.innerHTML = ids.map((id) => {
    const cfg = VEHICLES[id];
    const owned = ownedVehicles.has(id);
    const selected = selectedVehicleId === id;
    const affordable = game.credits >= (cfg.price || 0);
    const priceLabel = cfg.price > 0 ? `${fmtInt(cfg.price)} CR` : 'Included';
    const deficit = Math.max(0, (cfg.price || 0) - game.credits);
    const livery = getVehicleLivery(id);
    const cardColors = liveryColors(cfg, livery);
    const swatch = hexCss(cardColors.color);
    const stats = (cfg.stats || []).map(([k, v]) => `<div><small>${k}</small><b>${v}</b></div>`).join('');
    const liveryButtons = LIVERIES.map((item) => {
      const lc = item.factory ? { paint: cfg.color, stripe: cfg.stripe } : { paint: item.paint, stripe: item.stripe };
      const active = livery.id === item.id;
      return `<button type="button" class="livery-chip${active ? ' active' : ''}" data-vehicle-id="${id}" data-livery-id="${item.id}" title="${item.name}" aria-label="${cfg.shortName || cfg.name}: ${item.name}" aria-pressed="${active ? 'true' : 'false'}" style="--sw-paint:${hexCss(lc.paint)};--sw-stripe:${hexCss(lc.stripe)}"><i></i></button>`;
    }).join('');
    let action;
    if (!owned) {
      action = `<button class="btn-primary garage-action" data-vehicle-action="buy" data-vehicle-id="${id}" ${affordable ? '' : 'disabled'}>
        <span>${affordable ? `Buy · ${priceLabel}` : `Need ${fmtInt(deficit)} more CR`}</span>
      </button>`;
    } else if (selected) {
      action = `<button class="btn-ghost garage-action is-selected" disabled><span>Selected · Active</span></button>`;
    } else {
      action = `<button class="btn-primary garage-action" data-vehicle-action="select" data-vehicle-id="${id}"><span>Select & Drive</span></button>`;
    }
    return `<article class="garage-car${owned ? ' owned' : ' locked'}${selected ? ' selected' : ''}" style="--car-color:${swatch}">
      <div class="garage-car-head">
        <div class="garage-car-swatch"><i></i></div>
        <div class="garage-car-title">
          <span class="garage-role">${cfg.role || ''}</span>
          <h3>${cfg.name}</h3>
          <p>${cfg.roleNote || ''}</p>
        </div>
        <span class="garage-status">${selected ? 'ACTIVE' : owned ? 'OWNED' : cfg.price > 0 ? `${priceLabel}` : 'OWNED'}</span>
      </div>
      <p class="garage-desc">${cfg.desc || ''}</p>
      <div class="garage-stats">${stats}</div>
      <div class="garage-livery">
        <div class="garage-livery-head"><small>LIVERY</small><b>${livery.name}</b></div>
        <div class="garage-livery-row" role="group" aria-label="Livery options">${liveryButtons}</div>
      </div>
      <div class="garage-car-foot">
        <span class="garage-price">${owned ? (selected ? 'In your active slot' : 'In your garage') : `Price · ${priceLabel}`}</span>
        ${action}
      </div>
    </article>`;
  }).join('');
  if (dom.garageCredits) dom.garageCredits.textContent = fmtInt(game.credits);
}

function openGarage() {
  if (garageState.open || !dom.garageOverlay) return;
  armGhostGuard(clearTouch());
  if (mapState.open) closeMap(true, true);
  garageState.open = true;
  if (game.mode === 'results') {
    garageState.returnToResults = true;
    show(dom.resultsOverlay, false);
  } else {
    garageState.returnToResults = false;
  }
  if (game.mode === 'event' || game.mode === 'free') {
    garageState.pausedGame = true;
    game.paused = true;
  }
  show(dom.garageOverlay, true);
  renderGarage();
}

function closeGarage(silent = false) {
  if (!garageState.open) return;
  garageState.open = false;
  show(dom.garageOverlay, false);
  if (garageState.pausedGame) {
    garageState.pausedGame = false;
    if ((game.mode === 'event' || game.mode === 'free') && !mapState.open && !document.querySelector('#pause-overlay:not(.hidden)')) {
      game.paused = false;
    }
  }
  if (garageState.returnToResults && game.mode === 'results') show(dom.resultsOverlay, true);
  garageState.returnToResults = false;
  if (!silent) audio.click();
}

function renderEventList() {
  if (!dom.eventList) return;
  for (const el of dom.eventList.children) {
    const id = el.dataset.id;
    const ev = EVENTS.find((e) => e.id === id);
    el.classList.toggle('selected', id === mapState.selected);
    el.classList.toggle('locked', !!ev && !eventOwnedVehicleId(ev));
  }
}

// ---------------------------------------------------------------------------
// Small UI helpers
// ---------------------------------------------------------------------------
function setCountdown(text, go = false) {
  const el = dom.countdown;
  el.textContent = text;
  el.classList.remove('hidden', 'go', 'pop');
  if (go) el.classList.add('go');
  void el.offsetWidth;
  el.classList.add('pop');
}
function hideCountdown() { dom.countdown.classList.add('hidden'); dom.countdown.classList.remove('pop'); }

function toast(title, sub = '', accent = '#ffd24a', dur = 2600) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.style.setProperty('--accent', accent);
  el.innerHTML = `<i></i><div><b>${title}</b>${sub ? `<span>${sub}</span>` : ''}</div>`;
  dom.toasts.appendChild(el);
  while (dom.toasts.children.length > 4) dom.toasts.firstChild.remove();
  setTimeout(() => {
    el.classList.add('out');
    setTimeout(() => el.remove(), 380);
  }, dur);
}

function unlockAudio() {
  if (!audio.ready) audio.init();
  audio.resume();
}

// ---------------------------------------------------------------------------
// Loading
// ---------------------------------------------------------------------------
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => r()));

function detectSoftwareGL() {
  try {
    const probe = document.createElement('canvas');
    const ctx = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!ctx) return false;
    const dbg = ctx.getExtension('WEBGL_debug_renderer_info');
    const name = (dbg ? ctx.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : ctx.getParameter(ctx.RENDERER)) || '';
    const lose = ctx.getExtension('WEBGL_lose_context');
    if (lose) lose.loseContext();
    return /SwiftShader|llvmpipe|Software/i.test(name);
  } catch (_) { return false; }
}

async function boot() {
  try {
    const progress = document.querySelector('#loader .loader-bar i');
    if (progress) progress.style.width = '22%';
    await nextFrame(); await nextFrame();

    const canvas = $('game-canvas');
    // Probe before creating the renderer so software rasterisers can skip
    // costly MSAA and start at a responsive internal resolution.
    const probedSoftware = detectSoftwareGL();
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: !probedSoftware, powerPreference: 'high-performance', stencil: false });
    const gl = renderer.getContext();
    const dbgInfo = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererName = (dbgInfo ? gl.getParameter(dbgInfo.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)) || '';
    const softwareGL = probedSoftware || /SwiftShader|llvmpipe|Software/i.test(rendererName);
    // Let CSS flatten translucent panels (no backdrop blurs / infinite
    // animations) when both WebGL and page compositing run on the CPU.
    document.documentElement.classList.toggle('software-gl', softwareGL);
    const initialQuality = ['low', 'medium', 'high', 'ultra'].includes(settings.quality) ? settings.quality : 'medium';
    // SwiftShader is vertex/draw-bound at these scene sizes: lowering the
    // render scale below ~0.5 buys almost no frame time while visibly
    // softening the image, so keep software resolutions in the 0.42-0.62 band.
    const basePixelRatio = softwareGL
      ? (initialQuality === 'ultra' ? 0.62 : initialQuality === 'high' ? 0.56 : initialQuality === 'medium' ? 0.5 : 0.42)
      : initialQuality === 'ultra' ? 1.15
      : initialQuality === 'high' ? 1
      : initialQuality === 'medium' ? Math.min(window.devicePixelRatio || 1, 0.9)
      : 0.72;
    const initialPixelRatio = withAASupersample(basePixelRatio, softwareGL);
    renderer.setPixelRatio(initialPixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = !softwareGL && initialQuality !== 'low';
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(52, window.innerWidth / window.innerHeight, 0.1, 6000);

    if (progress) progress.style.width = '45%';
    await nextFrame();

    world = new World(scene, renderer, initialQuality);
    setLowSpecCars(!!world.isSoftware);
    game.eventData = prepareEvents(world);

    // Automatic dynamic weather (golden hour → breeze → overcast → rain → mist)
    weather = new WeatherSystem(world, scene, renderer, {
      onChange: (s) => {
        if (game.mode === 'free' || game.mode === 'event' || game.mode === 'results') {
          toast(`Weather · ${s.label}`, s.blurb, s.accent, 3000);
          if (audio.ready && !audio.muted) audio.beep(740, 0.18, 0.06, 'sine');
        }
      },
      onLightning: () => { audio.thunder(); },
    });

    if (progress) progress.style.width = '78%';
    await nextFrame();

    // High-detail hero + traffic car assets
    await preloadCarModels();

    // Persistent profile: credits, owned vehicles, active selection and liveries
    loadProfile();
    saveProfile();

    // Player vehicle
    player = createPlayerVehicle(selectedVehicleId);
    player.yOffset = 0.02;
    updateCarMeta();
    ambientRacers = new AmbientRacers(scene, world);
    traffic = new TrafficCars(scene, world);

    // Start position: on the Route de la Vallée, heading toward the festival
    const sp = festivalStart();
    placePlayer(sp.x, sp.z, sp.heading, 0, true);

    softwareRenderer = !!world.isSoftware;
    setupComposer(renderer, scene, camera, softwareRenderer ? 0 : (initialQuality === 'low' ? 2 : 4));
    composer.setPixelRatio(renderer.getPixelRatio());
    setupParticles();
    setupRpmTicks();
    buildEventListStatic();
    bindUI(renderer, camera);

    if (progress) progress.style.width = '100%';

    // Menu framing
    cam.orbit = 0.9;
    updateMenuCamera(0, true);
    game.mode = 'menu';
    game.ready = true;
    show(dom.menu, true);
    show(dom.hud, false);

    // hide loader
    dom.loader.classList.add('done');
    setTimeout(() => { dom.loader.style.display = 'none'; }, 700);

    startLoops(renderer, scene, camera);
    // Small debug / automation surface (used by the headless test harness).
    window.__DH = {
      game, world, cam, renderer, scene, camera, startGame, startEvent, openMap, closeMap, togglePause,
      vehicles: VEHICLES, liveries: LIVERIES, eventVehicleId, eventEligibleIds, openGarage, closeGarage,
      selectVehicle, buyVehicle, setVehicleLivery, renderGarage, applyPlayerVehicle, saveProfile,
      goTo: (x, z, yaw = 0) => placePlayer(x, z, yaw, 0, true),
      tick: (dt = 1 / 60, n = 1) => { for (let i = 0; i < n; i++) updateFrame(dt); updateHud(0); drawMinimap(); },
      setWeather: (id, dur = 0) => weather.force(id, dur),
      weather, ambientRacers, traffic, toast, continueDriving, exitToFestival,
      get player() { return player; },
      get ownedVehicles() { return ownedVehicles; },
      get selectedVehicleId() { return selectedVehicleId; },
      get vehicleLiveries() { return { ...vehicleLiveries }; },
      get currentLivery() { return player ? getLiveryId(player.vehicleId) : null; },
      get race() { return race; },
      get input() { return input; },
      get skill() { return skill; },
      get software() { return softwareRenderer; },
      get fps() { return fpsState.value; },
      get composer() { return composer; },
      get composerActive() { return composerActive; },
      get audio() { return audio; },
    };
  } catch (err) {
    console.error(err);
    dom.fatal.textContent = 'Unable to start Driving Horizons: ' + (err && err.message ? err.message : err);
    dom.fatal.classList.remove('hidden');
    dom.loader.classList.add('done');
    setTimeout(() => { dom.loader.style.display = 'none'; }, 300);
  }
}

// ---------------------------------------------------------------------------
// Post-processing (permanent HDR pipeline)
// ---------------------------------------------------------------------------
let composer = null;
let bloomPass = null;
let afterimagePass = null;
let fxaaPass = null;
let composerActive = false;
function setupComposer(renderer, scn, camera, samples = 4) {
  const w = window.innerWidth, h = window.innerHeight;
  const pr = renderer.getPixelRatio();
  const rt = new THREE.WebGLRenderTarget(Math.round(w * pr), Math.round(h * pr), {
    type: THREE.HalfFloatType,
    samples,
  });
  rt.texture.name = 'EffectComposer.rt1';
  composer = new EffectComposer(renderer, rt);
  composer.setPixelRatio(pr);
  composer.setSize(w, h);
  composer.addPass(new RenderPass(scn, camera));
  bloomPass = new UnrealBloomPass(new THREE.Vector2(w, h), 0.34, 0.55, 0.92);
  bloomPass.enabled = false;
  composer.addPass(bloomPass);
  afterimagePass = new AfterimagePass(0.72);
  afterimagePass.enabled = false;
  composer.addPass(afterimagePass);
  composer.addPass(new OutputPass());
  // FXAA runs after tone mapping and sRGB conversion so edge detection sees
  // display-referred colour. It complements the MSAA scene target and
  // keeps edges clean on software rasterisers where MSAA is too expensive.
  fxaaPass = new FXAAPass();
  composer.addPass(fxaaPass);
}

// ---------------------------------------------------------------------------
// Tyre smoke / dust particles
// ---------------------------------------------------------------------------
const particles = [];
let smokePool = [];
function setupParticles() {
  const tex = world.textures.smoke;
  for (let i = 0; i < 42; i++) {
    const mat = new THREE.SpriteMaterial({ map: tex, color: 0xf2ebdc, transparent: true, opacity: 0, depthWrite: false, fog: true });
    const sp = new THREE.Sprite(mat);
    sp.visible = false;
    sp.frustumCulled = false;
    scene.add(sp);
    smokePool.push({ sp, mat, life: 0, max: 1, vel: new THREE.Vector3(), active: false, grow: 1 });
  }
}
let smokeAcc = 0;
function emitSmoke(x, y, z, vx, vz, color, strength) {
  const p = smokePool.find((s) => !s.active);
  if (!p) return;
  p.active = true;
  p.life = 0;
  p.max = 0.75 + Math.random() * 0.5;
  p.sp.position.set(x + (Math.random() - 0.5) * 0.4, y, z + (Math.random() - 0.5) * 0.4);
  p.vel.set(vx * 0.35 + (Math.random() - 0.5) * 1.4, 0.7 + Math.random() * 0.9, vz * 0.35 + (Math.random() - 0.5) * 1.4);
  p.mat.color.setHex(color);
  p.mat.opacity = 0.34 * strength;
  p.sp.scale.setScalar(0.7 + Math.random() * 0.4);
  p.grow = 2.4 + Math.random() * 1.6;
  p.sp.visible = true;
}
function updateParticles(dt) {
  for (const p of smokePool) {
    if (!p.active) continue;
    p.life += dt;
    const k = p.life / p.max;
    if (k >= 1) { p.active = false; p.sp.visible = false; continue; }
    p.sp.position.addScaledVector(p.vel, dt);
    p.vel.multiplyScalar(1 - 1.2 * dt);
    p.sp.scale.setScalar((0.7 + k * p.grow));
    p.mat.opacity = Math.max(0, 0.34 * (1 - k) * (1 - k * 0.4));
  }
}

// ---------------------------------------------------------------------------
// Physics helpers
// ---------------------------------------------------------------------------
function placePlayer(x, z, heading, speed = 0, snapCam = true) {
  player.physics.reset(x, z, heading);
  if (speed > 0) {
    const p = player.physics;
    p.vx = Math.sin(heading) * speed;
    p.vz = Math.cos(heading) * speed;
    p.speed = speed; p.vLong = speed;
  }
  player.wheelSpin = 0;
  player.sync(0, true);
  if (snapCam) {
    cam.yaw = heading;
    cam.snap = true;
  }
}

function festivalStart() {
  const info = world.nearestOnRoute('grand', -120, 185);
  return sampleRoute(world.routes.grand, info.cum, -2.4);
}

function nearestRoadPoint(x, z, routeId = null) {
  let best = null;
  for (const r of ROADS) {
    if (routeId && r.id !== routeId) continue;
    const info = world.nearestOnRoute(r.id, x, z);
    if (!best || info.dist < best.dist) best = { ...info, routeId: r.id };
  }
  return best;
}

function resetToRoad() {
  const routeId = race && game.mode === 'event' ? race.ev.route : null;
  const info = nearestRoadPoint(player.physics.x, player.physics.z, routeId);
  if (!info) return;
  const s = sampleRoute(world.routes[info.routeId], info.cum, 0);
  const keepSpeed = game.mode === 'free' ? 0 : Math.min(18, Math.abs(player.physics.vLong) * 0.25);
  placePlayer(s.x, s.z, s.heading, keepSpeed, true);
  toast('Back on the road', info.routeId === 'hill' ? 'Route du Mont' : info.routeId === 'drive' ? 'Allée du Château' : info.routeId === 'circuit' ? 'Route des Lavandes' : 'Route de la Vallée', '#4ad9ff', 1600);
}

function stepPlayer(h, inputState) {
  const p = player.physics;
  const surface = world.surfaceAtCar(p.x, p.z);
  // Rain and mist reduce mechanical grip across every surface.
  if (weather) surface.grip = (surface.grip ?? 1) * weather.grip;
  const n = terrainNormal(p.x, p.z, 1.5);
  const slope = { gx: n.x / n.y, gz: n.z / n.y };
  p.step(h, inputState, surface, slope);
  // World boundary (soft circular fence around the valley)
  const dx = p.x - WORLD.hub.x, dz = p.z - WORLD.hub.z;
  const d = Math.hypot(dx, dz);
  if (d > WORLD.driveRadius) {
    const nx = dx / d, nz = dz / d;
    p.x = WORLD.hub.x + nx * WORLD.driveRadius;
    p.z = WORLD.hub.z + nz * WORLD.driveRadius;
    const vn = p.vx * nx + p.vz * nz;
    if (vn > 0) { p.vx -= nx * vn; p.vz -= nz * vn; }
  }
  // Lake shore: soft push back when deep in the water
  const ld = Math.hypot(p.x - WORLD.lake.x, p.z - WORLD.lake.z);
  if (ld < WORLD.lake.radius - 4) {
    const k = clamp((WORLD.lake.radius - 4 - ld) / 6, 0, 1);
    p.vx = lerp(p.vx, 0, k * 0.06);
    p.vz = lerp(p.vz, 0, k * 0.06);
  }
  // Civilian and ambient traffic: solid cars the player can bump into.
  if (traffic) traffic.collidePlayer(p);
  if (ambientRacers) ambientRacers.collidePlayer(p);
  return surface;
}

function readPlayerInput() {
  const k = input.keys, t = input.touch;
  const throttle = (k.has('KeyW') || k.has('ArrowUp') || t.throttle) ? 1 : 0;
  const brake = (k.has('KeyS') || k.has('ArrowDown') || t.brake) ? 1 : 0;
  const left = (k.has('KeyA') || k.has('ArrowLeft') || t.left) ? 1 : 0;
  const right = (k.has('KeyD') || k.has('ArrowRight') || t.right) ? 1 : 0;
  const handbrake = (k.has('Space') || t.handbrake) ? 1 : 0;
  return { throttle, brake, steer: left - right, handbrake };
}

const _inp = { throttle: 0, brake: 0, steer: 0, handbrake: 0 };
function updatePlayerPhysics(dt) {
  const raw = readPlayerInput();
  _inp.throttle = raw.throttle;
  _inp.brake = raw.brake;
  _inp.steer = damp(_inp.steer, raw.steer, raw.steer === 0 ? 12 : 9, dt);
  _inp.handbrake = raw.handbrake;
  const steps = Math.max(1, Math.ceil(dt / (1 / 120)));
  const h = dt / steps;
  let surface = null;
  for (let i = 0; i < steps; i++) surface = stepPlayer(h, _inp);
  player.sync(dt);
  return surface || player.physics.surface;
}

// ---------------------------------------------------------------------------
// Camera
// ---------------------------------------------------------------------------
const _tmpV = new THREE.Vector3();
const _tmpV2 = new THREE.Vector3();
function updateMenuCamera(dt, instant = false) {
  const p = player.physics;
  cam.orbit += dt * 0.1;
  const a = 0.82 + Math.sin(cam.orbit * 0.7) * 0.22;
  const radius = 7.9;
  const carY = terrainHeight(p.x, p.z) + 0.7;
  const cx = p.x + Math.cos(a) * radius;
  const cz = p.z + Math.sin(a) * radius;
  let cy = carY + 1.08 + Math.sin(cam.orbit * 0.5) * 0.12;
  cy = Math.max(cy, terrainHeight(cx, cz) + 0.9);
  cam.pos.set(cx, cy, cz);
  // frame the car on the right third of the screen
  const fwdX = p.x - cx, fwdZ = p.z - cz;
  const fl = Math.hypot(fwdX, fwdZ) || 1;
  const rightX = -fwdZ / fl, rightZ = fwdX / fl;
  cam.look.set(p.x - rightX * 2.1, carY + 0.12, p.z - rightZ * 2.1);
  applyCamera(dt, 46, instant);
}

// On software rasterisers the player car's cabin is only drawn for the
// cockpit camera; chase/menu views hide it (and the Kestrel cabin light).
let carCabinState = { cabin: null, group: null, show: null };
function syncSoftwareCarDetail() {
  if (!softwareRenderer || !player) return;
  const show = game.mode !== 'menu' && camModes[cam.mode]?.name === 'Interior';
  const cabin = player.model?.cabinMeshes || null;
  const group = player.model?.interior?.group || null;
  if (carCabinState.cabin === cabin && carCabinState.group === group && carCabinState.show === show) return;
  if (cabin) for (const m of cabin) m.visible = show;
  if (group) group.visible = show;
  carCabinState = { cabin, group, show };
}

function updateChaseCamera(dt, active) {
  const p = player.physics;
  const m = camModes[cam.mode];
  const profile = player.model.camProfile;
  const carY = terrainHeight(p.x, p.z) + 0.14;
  const speed = p.speed;
  const speedK = clamp(speed / 64, 0, 1);
  const fx = Math.sin(p.yaw), fz = Math.cos(p.yaw);
  const lx = Math.cos(p.yaw), lz = -Math.sin(p.yaw);

  if (m.name === 'Hood') {
    const h = profile?.hood;
    const hz = h?.z ?? 0.55, hy = h?.y ?? 1.26;
    cam.pos.set(p.x + fx * hz * cam.zoom, carY + hy, p.z + fz * hz * cam.zoom);
  } else if (m.name === 'Interior') {
    const c = profile?.interior;
    const ox = c?.x ?? 0.38, oz = c?.z ?? 0.18, oy = c?.y ?? 1.42;
    cam.pos.set(p.x + fx * oz - lx * ox, carY + oy, p.z + fz * oz - lz * ox);
  } else if (m.name === 'Cinematic') {
    // Slow front-quarter orbit around the car for a showroom/replay framing.
    const cin = profile?.cinematic;
    const dist = (cin?.dist ?? m.dist) * cam.zoom;
    const height = cin?.height ?? m.height;
    const a = p.yaw + 1.08 + Math.sin(game.time * 0.16) * 0.46;
    const tx = p.x + Math.sin(a) * dist;
    const tz = p.z + Math.cos(a) * dist;
    let ty = carY + height + Math.sin(game.time * 0.23) * 0.08;
    const groundY = terrainHeight(tx, tz);
    if (ty < groundY + 0.55) ty = groundY + 0.55;
    if (cam.snap) cam.pos.set(tx, ty, tz);
    else {
      const k = 1 - Math.exp(-dt * 5.5);
      cam.pos.x = lerp(cam.pos.x, tx, k);
      cam.pos.y = lerp(cam.pos.y, ty, 1 - Math.exp(-dt * 4.5));
      cam.pos.z = lerp(cam.pos.z, tz, k);
    }
    const ly = carY + (cin?.lookY ?? 0.48);
    const lk = 1 - Math.exp(-dt * 8);
    if (cam.snap) cam.look.set(p.x, ly, p.z);
    else {
      cam.look.x = lerp(cam.look.x, p.x, lk);
      cam.look.y = lerp(cam.look.y, ly, lk);
      cam.look.z = lerp(cam.look.z, p.z, lk);
    }
    cam.snap = false;
    applyCamera(dt, m.fov / cam.zoom + speedK * 3.5, false);
    return;
  } else {
    let targetYaw = p.yaw;
    if (active && speed > 3.5) {
      const velYaw = Math.atan2(p.vx, p.vz);
      targetYaw = p.yaw + angleDiff(p.yaw, velYaw) * 0.42;
    }
    cam.yaw += angleDiff(cam.yaw, targetYaw) * (1 - Math.exp(-dt * (active ? 4.6 : 2.6)));
    const cy = cam.yaw + cam.lookOrbit * 0.18;
    const cfx = Math.sin(cy), cfz = Math.cos(cy);
    const dist = (m.dist + speedK * 1.35) * cam.zoom;
    const height = m.height + speedK * 0.25;
    let tx = p.x - cfx * dist + lx * m.side;
    let tz = p.z - cfz * dist + lz * m.side;
    let ty = carY + height;
    const groundY = terrainHeight(tx, tz);
    if (ty < groundY + 0.95) ty = groundY + 0.95;
    if (cam.snap) cam.pos.set(tx, ty, tz);
    else {
      const k = 1 - Math.exp(-dt * 7.5);
      cam.pos.x = lerp(cam.pos.x, tx, k);
      cam.pos.y = lerp(cam.pos.y, ty, 1 - Math.exp(-dt * 5.5));
      cam.pos.z = lerp(cam.pos.z, tz, k);
    }
  }

  const lookYaw = p.yaw + cam.lookOrbit;
  const lookFx = Math.sin(lookYaw), lookFz = Math.cos(lookYaw);
  const lookAhead = m.name === 'Hood' ? 24 : m.name === 'Interior' ? 30 : m.ahead;
  const lk = 1 - Math.exp(-dt * 9);
  const tx = p.x + lookFx * lookAhead;
  const ty = carY + 1.0;
  const tz = p.z + lookFz * lookAhead;
  if (cam.snap) cam.look.set(tx, ty, tz);
  else {
    cam.look.x = lerp(cam.look.x, tx, lk);
    cam.look.y = lerp(cam.look.y, ty, lk);
    cam.look.z = lerp(cam.look.z, tz, lk);
  }
  cam.snap = false;
  applyCamera(dt, m.fov / cam.zoom + speedK * (m.name === 'Hood' ? 9 : 9.5), m.name === 'Hood');
}

function updateCameraModeUi() {
  const name = camModes[cam.mode]?.name || 'Chase';
  if (dom.cameraLabel) dom.cameraLabel.textContent = name;
  if (dom.cameraHint) dom.cameraHint.textContent = name;
  if (dom.cameraBtn) dom.cameraBtn.setAttribute('aria-label', `Camera view: ${name}. Change camera view`);
}

function cycleCamera(dir = 1) {
  cam.mode = (cam.mode + dir + camModes.length) % camModes.length;
  cam.snap = true;
  updateCameraModeUi();
  const name = camModes[cam.mode].name;
  if (name === 'Hood' || name === 'Interior' || name === 'Cinematic') {
    const sub = name === 'Interior' ? 'Cockpit view · drag to look around' : name === 'Hood' ? 'Bonnet view' : 'Orbiting cinematic view';
    toast(`Camera · ${name}`, sub, '#4ad9ff', 1400);
  } else {
    toast(`Camera · ${name}`, '', '#4ad9ff', 1200);
  }
}

function applyCamera(dt, targetFov, instant = false) {
  const camera = activeCamera;
  if (!camera) return;
  cam.fov = instant ? targetFov : damp(cam.fov, targetFov, 4.5, dt);
  if (Math.abs(camera.fov - cam.fov) > 0.01) {
    camera.fov = cam.fov;
    camera.updateProjectionMatrix();
  }
  const p = player.physics;
  let sx = 0, sy = 0;
  if (!instant && game.mode !== 'menu') {
    const off = player.physics.surface && !player.physics.surface.onRoad ? clamp(p.speed / 40, 0, 1) : 0;
    const amt = 0.006 + off * 0.035 + clamp(p.speed / 64, 0, 1) * 0.008;
    sx = Math.sin(game.time * 47.3) * amt;
    sy = Math.cos(game.time * 39.1) * amt * 0.8;
  }
  camera.position.set(cam.pos.x + sx, cam.pos.y + sy, cam.pos.z);
  camera.lookAt(cam.look);
}
let activeCamera = null;

// ---------------------------------------------------------------------------
// Rival AI
// ---------------------------------------------------------------------------
function createRivals(ev, ed) {
  const rivals = [];
  const closed = ed.aiPath.closed;
  const lowTier = !!world.isSoftware || world.quality === 'low';
  const shadowMats = new Set(['Paint', 'BodyOpaque', 'KestrelPaint', 'KestrelCarbon']);
  for (let i = 0; i < ev.rivals; i++) {
    const def = RIVAL_DEFS[i % RIVAL_DEFS.length];
    const model = lowTier ? 'nocturne-street' : (def.model || 'nocturne-street');
    const v = new Vehicle(scene, {
      color: def.color, stripe: def.stripe, accent: def.accent, plate: `DH ${200 + i * 37} · FR`,
      model, simple: true, isPlayer: false,
    });
    // Only let the body shell cast a cheap grounding shadow instead of every
    // wheel or lamp mesh.
    v.root.traverse((o) => { if (o.isMesh) o.castShadow = shadowMats.has(o.material?.name); });
    let startDist = 0, lateral;
    if (closed) {
      lateral = i % 2 === 0 ? 1.8 : -1.8;
      startDist = -(7 + i * 7);
    } else {
      lateral = [0.4, 2.4, 4.0, -0.8][i] ?? 0.4;
      startDist = 0;
    }
    const r = {
      name: def.name, color: def.color, vehicle: v, dist: startDist, lateral, baseLateral: lateral,
      speed: 0, finished: false, finishTime: 0, phase: i * 1.7 + 0.6, skill: 0.97 + i * 0.012,
      steer: 0, braking: false,
    };
    rivals.push(r);
    placeRival(r, ed, 0, true);
  }
  return rivals;
}

function placeRival(r, ed, dt, instant = false) {
  const wob = ed.aiPath.closed ? Math.sin(game.time * 0.7 + r.phase) * 0.55 : 0;
  const lat = r.lateral + wob;
  const s = samplePath(ed.aiPath, Math.max(0, r.dist), lat);
  if (instant && r.dist < 0) {
    // negative dist wraps on closed paths automatically inside samplePath
    const s2 = samplePath(ed.aiPath, r.dist, lat);
    s.x = s2.x; s.z = s2.z; s.heading = s2.heading;
  }
  const ahead = samplePath(ed.aiPath, Math.max(0, r.dist + 5), lat);
  const dh = angleDiff(s.heading, ahead.heading);
  const v = r.vehicle;
  v.root.position.set(s.x, terrainHeight(s.x, s.z) + 0.03, s.z);
  v.root.rotation.y = s.heading;
  // body lean + steering angle in corners
  const b = v.model.body;
  b.rotation.z = damp(b.rotation.z, clamp(dh * 0.9, -0.055, 0.055), 5, dt || 1);
  r.steer = damp(r.steer || 0, clamp(dh * 2.4, -0.55, 0.55), 8, dt || 1);
  // spin wheels
  v.wheelSpin += (r.speed / 0.35) * (dt || 0);
  for (const w of v.model.wheels) {
    w.spin.rotation.x = v.wheelSpin;
    if (w.front) w.pivot.rotation.y = r.steer;
  }
  const boost = weather ? weather.headlights : 0;
  const mm = v.model.mats;
  mm.tailMat.emissiveIntensity = r.braking ? 9.0 + boost * 2 : 3.2 + boost * 1.4;
  mm.headMat.emissiveIntensity = 5.2 + boost * 3.8;
  mm.drlMat.emissiveIntensity = 6.5 + boost * 2.0;
}

function updateRivals(dt) {
  if (!race || !race.rivals) return;
  const ed = race.ed;
  const total = ed.totalLen;
  for (const r of race.rivals) {
    if (r.finished) {
      // ease to a stop just past the finish
      r.speed = damp(r.speed, 0, 1.5, dt);
      r.dist += r.speed * dt * 0.25;
      r.braking = true;
      placeRival(r, ed, dt);
      continue;
    }
    // Rubber-band pacing keeps the pack close without being unfair
    const diff = race.playerDist - r.dist;
    let pace = clamp(1 + diff * 0.0021, 0.9, 1.055) * r.skill;
    // Rivals also respect wet-weather grip a little
    if (weather) pace *= 0.92 + 0.08 * weather.grip;
    // Slow down slightly when the player has finished
    if (race.phase === 'finished') pace = 0.96;
    const target = aiSpeedAt(ed, Math.max(0, r.dist)) * pace;
    r.braking = target < r.speed - 0.25;
    const rate = target > r.speed ? 6.0 : 12.5;
    r.speed += clamp(target - r.speed, -rate * dt, rate * dt);
    r.dist += r.speed * dt;
    // nudge around the player if alongside
    const p = player.physics;
    const s = samplePath(ed.aiPath, Math.max(0, r.dist), r.lateral);
    const dx = s.x - p.x, dz = s.z - p.z;
    if (dx * dx + dz * dz < 36 && Math.abs(r.lateral) < 3.6) {
      const side = (-dz * Math.cos(s.heading) + dx * Math.sin(s.heading)); // lateral of player relative to rival
      const away = side >= 0 ? 1 : -1;
      r.lateral = clamp(r.lateral - away * dt * 1.8, -3.8, 3.8);
    } else {
      r.lateral = damp(r.lateral, r.baseLateral, 1.2, dt);
    }
    if (r.dist >= total) {
      r.finished = true;
      r.finishTime = race.raceTime;
      r.dist = total;
    }
    placeRival(r, ed, dt);
  }
}

function removeRivals() {
  if (!race || !race.rivals) return;
  for (const r of race.rivals) {
    scene.remove(r.vehicle.root);
    // Loaded models share template geometries/materials with traffic and the
    // player, so only dispose the per-vehicle cloned materials.
    r.vehicle.model.dispose?.();
  }
  race.rivals = null;
}

// ---------------------------------------------------------------------------
// Events
// ---------------------------------------------------------------------------
function makeTargetsHTML(ev) {
  if (ev.targets) {
    return ['gold', 'silver', 'bronze'].map((t) =>
      `<div class="target-row ${t}" data-tier="${t}"><i></i><span class="tr-name">${t.toUpperCase()}</span><span class="tr-need">${formatTargetValue(ev, ev.targets[t])}</span><span class="tr-cur">—</span></div>`
    ).join('');
  }
  return `
    <div class="target-row gold" data-tier="gold"><i></i><span class="tr-name">WIN</span><span class="tr-need">1st place</span><span class="tr-cur">—</span></div>
    <div class="target-row silver" data-tier="silver"><i></i><span class="tr-name">PODIUM</span><span class="tr-need">Top 3</span><span class="tr-cur">—</span></div>
    <div class="target-row bronze" data-tier="bronze"><i></i><span class="tr-name">FINISH</span><span class="tr-need">${ev.type === 'circuit' ? ev.laps + ' laps' : 'Sprint'}</span><span class="tr-cur">—</span></div>`;
}

function eventStartPlacement(ev, ed) {
  const lap = ev.type === 'circuit';
  const lateral = ev.rivals > 0 ? -2.2 : 0;
  const s = sampleRoute(ed.route, ed.startCum, lateral);
  return s;
}

function startEvent(id) {
  const ev = EVENTS.find((e) => e.id === id);
  if (!ev) return false;
  const ed = game.eventData[ev.id];
  const eligible = eventEligibleIds(ev);
  const chosenId = eventOwnedVehicleId(ev, player.vehicleId);
  if (!chosenId) {
    const eligibleCars = eligible.map((id) => VEHICLES[id]).filter(Boolean);
    const cheapest = eligibleCars.reduce((a, b) => ((b.price || 0) < (a.price || 0) ? b : a));
    unlockAudio();
    const title = eligibleCars.length > 1
      ? `${eligibleCars.map((c) => c.shortName || c.name).join(' or ')} required`
      : `${cheapest.name} required`;
    const sub = eligibleCars.length > 1
      ? `${fmtInt(cheapest.price)} CR · buy an eligible car in the garage to enter`
      : `${fmtInt(cheapest.price)} CR · purchase it in the garage to enter`;
    toast(title, sub, '#ff8b4a', 3200);
    openGarage();
    return false;
  }

  // Leave any existing race cleanly
  if (race) { removeRivals(); }
  leaveResults(true);
  race = null;
  if (player.vehicleId !== chosenId) applyPlayerVehicle(chosenId, { persist: true });
  unlockAudio();
  audio.click();

  game.mode = 'event';
  game.paused = false;
  show(dom.menu, false);
  show(dom.hud, true);
  show(dom.resultsOverlay, false);
  show(dom.pauseOverlay, false);
  show(dom.freePanel, false);
  show(dom.racePanel, true);
  show(dom.eventHud, true);
  dom.prompt.classList.add('hidden');
  closeMap(false, true);

  race = {
    ev, ed, vehicleId: chosenId, phase: 'countdown', countdownT: 3.0, countdownLast: null, goT: 0,
    raceTime: 0, playerDist: 0, lastCum: ed.startCum, lapsDone: 0, bestLap: null, lapStart: 0,
    topSpeed: 0, rivals: null, playerRank: null, playerFinishTime: null,
    finishDelay: 0, resultsShown: false,
    driftScore: 0, driftStreak: 0, driftCombo: 1, driftGrace: 0,
    splitDone: 0, splitTimes: [],
  };

  const start = eventStartPlacement(ev, ed);
  const rolling = ev.type === 'speed' || ev.type === 'drift';
  placePlayer(start.x, start.z, start.heading, rolling ? 23 : 0, true);

  if (ev.rivals > 0) race.rivals = createRivals(ev, ed);

  // HUD event chrome
  dom.raceTag.textContent = ev.tag;
  dom.raceTag.style.setProperty('--accent', ev.accent);
  dom.raceName.textContent = ev.name;
  dom.eventHud.style.setProperty('--accent', ev.accent);
  dom.racePanel.style.setProperty('--accent', ev.accent);
  dom.eventHud.classList.remove('hidden');
  dom.eventHud.style.display = '';
  dom.leaderboard.innerHTML = '';
  dom.leaderboard.classList.toggle('hidden', !(ev.rivals > 0));
  dom.targets.innerHTML = makeTargetsHTML(ev);
  dom.targets.dataset.event = ev.id;
  race.uiAcc = 0;

  race.countdownLast = 3;
  audio.countdown(false);

  skill.active = false; skill.chain = 0; skill.base = 0;
  cam.mode = 0;
  cam.yaw = start.heading;
  cam.snap = true;
  updateCameraModeUi();
  setCountdown('3');
  toast(ev.name, `${ev.tag} · ${ev.carClass}`, ev.accent, 2400);
  return true;
}

function updateRaceCountdown(dt) {
  race.countdownT -= dt;
  if (race.countdownT <= 0) {
    race.phase = 'racing';
    race.raceTime = 0;
    race.goT = 0.95;
    race.lastCum = world.nearestOnRoute(race.ev.route, player.physics.x, player.physics.z).cum;
    setCountdown('GO!', true);
    audio.countdown(true);
    cam.snap = false;
    return;
  }
  const n = Math.max(1, Math.ceil(race.countdownT));
  if (n !== race.countdownLast) {
    race.countdownLast = n;
    setCountdown(String(n));
    audio.countdown(false);
  }
}

function updateRaceProgress() {
  const p = player.physics;
  const ed = race.ed;
  const info = world.nearestOnRoute(race.ev.route, p.x, p.z);
  const L = ed.route.length;
  let d = info.cum - race.lastCum;
  if (ed.route.closed) {
    if (d > L / 2) d -= L;
    else if (d < -L / 2) d += L;
  }
  race.lastCum = info.cum;
  if (Math.abs(d) < 60) race.playerDist += d;
  if (!ed.route.closed) race.playerDist = clamp(race.playerDist, 0, ed.totalLen + 80);
  else race.playerDist = clamp(race.playerDist, 0, ed.totalLen);

  if (isLoopEvent(race.ev)) {
    const completed = Math.floor(race.playerDist / L + 1e-6);
    if (completed > race.lapsDone) {
      const lapTime = race.raceTime - race.lapStart;
      race.lapStart = race.raceTime;
      race.lapsDone = completed;
      race.bestLap = race.bestLap == null ? lapTime : Math.min(race.bestLap, lapTime);
      if (completed < race.ev.laps) {
        toast(`LAP ${completed + 1} / ${race.ev.laps}`, `Lap time ${formatTime(lapTime)}`, race.ev.accent, 2200);
        audio.beep(880, 0.12, 0.1, 'triangle');
      }
    }
  }

  if (race.ev.type === 'rally' && Array.isArray(race.ev.splits)) {
    while (race.splitDone < race.ev.splits.length && race.playerDist >= ed.totalLen * race.ev.splits[race.splitDone]) {
      race.splitTimes.push(race.raceTime);
      race.splitDone++;
      toast(`SPLIT ${race.splitDone} / ${race.ev.splits.length}`, formatTime(race.raceTime), race.ev.accent, 1800);
      audio.beep(820 + race.splitDone * 90, 0.1, 0.08, 'triangle');
    }
  }
}

function finishRace() {
  race.phase = 'finished';
  race.playerFinishTime = race.raceTime;
  race.finishDelay = 1.15;
  if (race.ev.rivals > 0) {
    race.playerRank = 1 + race.rivals.filter((r) => r.finished).length;
  }
  hideCountdown();
  if (race.ev.type === 'drift' || race.ev.type === 'speed' || isTimedEvent(race.ev)) {
    audio.success();
  }
  // hold the car straight-ish
  input.keys.clear();
}

function medalForTargets(ev, value) {
  const t = ev.targets;
  if (!t) return { tier: null };
  if (isTimedEvent(ev)) {
    if (value <= t.gold) return { tier: 'gold' };
    if (value <= t.silver) return { tier: 'silver' };
    if (value <= t.bronze) return { tier: 'bronze' };
    return { tier: null };
  }
  // speed / drift: higher is better
  if (value >= t.gold) return { tier: 'gold' };
  if (value >= t.silver) return { tier: 'silver' };
  if (value >= t.bronze) return { tier: 'bronze' };
  return { tier: null };
}

function currentRaceMetric() {
  if (!race) return 0;
  if (race.ev.type === 'drift') return race.driftScore;
  if (race.ev.type === 'speed') return race.raceTime > 0.25 ? (race.ed.sliceLen / race.raceTime) * 3.6 : 0;
  if (isTimedEvent(race.ev)) return race.raceTime;
  return 0;
}

function showResults() {
  if (!race || race.resultsShown) return;
  race.resultsShown = true;
  armGhostGuard(clearTouch());
  const ev = race.ev;
  game.mode = 'results';
  game.paused = false;
  hideCountdown();

  let tier = null, place = null, headline = '', medalMain = '', medalSmall = '', reward = 0, statRows = [];

  if (ev.rivals > 0) {
    place = clamp(race.playerRank || 4, 1, ev.rivals + 1);
    tier = place === 1 ? 'gold' : place === 2 ? 'silver' : place === 3 ? 'bronze' : null;
    const mult = place === 1 ? 1 : place === 2 ? 0.7 : place === 3 ? 0.5 : 0.3;
    reward = Math.round(ev.reward * mult);
    headline = place === 1 ? 'Victory in the valley.' : place === 2 ? 'So close — second across the line.' : place === 3 ? 'On the podium in Provence.' : 'Points finish — the podium slipped away.';
    medalMain = String(place);
    medalSmall = 'PLACE';
    statRows.push(['FINISH TIME', formatTime(race.playerFinishTime ?? race.raceTime)]);
    if (isLoopEvent(ev) && race.bestLap != null) statRows.push(['BEST LAP', formatTime(race.bestLap)]);
    statRows.push(['TOP SPEED', `${Math.round(race.topSpeed)} km/h`]);
    statRows.push(['GRID', `${place} of ${ev.rivals + 1}`]);
  } else {
    const value = currentRaceMetric();
    tier = medalForTargets(ev, value).tier;
    const mult = tier === 'gold' ? 1 : tier === 'silver' ? 0.7 : tier === 'bronze' ? 0.5 : 0.25;
    reward = Math.round(ev.reward * mult);
    medalMain = tier === 'gold' ? 'I' : tier === 'silver' ? 'II' : tier === 'bronze' ? 'III' : '—';
    medalSmall = tier ? tier.toUpperCase() : 'FINISH';
    if (ev.type === 'hillclimb') {
      headline = tier === 'gold' ? 'The mountain bowed to you.' : tier === 'silver' ? 'A strong climb up Ventoux.' : tier === 'bronze' ? 'Bronze on the slopes.' : 'The mountain wins this time.';
      statRows.push(['CLIMB TIME', formatTime(race.raceTime)]);
      statRows.push(['TOP SPEED', `${Math.round(race.topSpeed)} km/h`]);
      statRows.push(['GOLD TARGET', formatShortTime(ev.targets.gold)]);
    } else if (ev.type === 'rally') {
      headline = tier === 'gold' ? 'A stage worthy of the rally.' : tier === 'silver' ? 'Quick and committed through the stage.' : tier === 'bronze' ? 'Bronze pace across the stage.' : 'The stage clock was too quick this run.';
      statRows.push(['STAGE TIME', formatTime(race.raceTime)]);
      statRows.push(['TOP SPEED', `${Math.round(race.topSpeed)} km/h`]);
      statRows.push(['SPLITS', race.splitTimes.length ? race.splitTimes.map((s) => formatShortTime(s)).join(' · ') : '—']);
      statRows.push(['GOLD TARGET', formatShortTime(ev.targets.gold)]);
    } else if (ev.type === 'timeattack') {
      headline = tier === 'gold' ? 'Dialled in and against the clock.' : tier === 'silver' ? 'A tidy lap, just shy of gold.' : tier === 'bronze' ? 'Bronze time on the board.' : 'More laps needed to beat the clock.';
      if (isLoopEvent(ev)) {
        statRows.push(['TOTAL TIME', formatTime(race.raceTime)]);
        if (race.bestLap != null) statRows.push(['BEST LAP', formatTime(race.bestLap)]);
      } else {
        statRows.push(['FINISH TIME', formatTime(race.raceTime)]);
      }
      statRows.push(['TOP SPEED', `${Math.round(race.topSpeed)} km/h`]);
      statRows.push(['GOLD TARGET', formatShortTime(ev.targets.gold)]);
    } else if (ev.type === 'speed') {
      const avg = currentRaceMetric();
      headline = tier === 'gold' ? 'Flat out and flawless.' : tier === 'silver' ? 'Quick, but there is more pace.' : tier === 'bronze' ? 'Bronze through the speed zone.' : 'Not quick enough this run.';
      statRows.push(['AVERAGE SPEED', `${avg.toFixed(1)} km/h`]);
      statRows.push(['TOP SPEED', `${Math.round(race.topSpeed)} km/h`]);
      statRows.push(['GOLD TARGET', `${ev.targets.gold} km/h`]);
    } else if (ev.type === 'drift') {
      headline = tier === 'gold' ? 'Sideways and spectacular.' : tier === 'silver' ? 'A stylish slide through the lavender.' : tier === 'bronze' ? 'Bronze in the drift zone.' : 'More angle, more points next time.';
      statRows.push(['DRIFT SCORE', formatScore(race.driftScore)]);
      statRows.push(['TOP SPEED', `${Math.round(race.topSpeed)} km/h`]);
      statRows.push(['GOLD TARGET', `${formatScore(ev.targets.gold)} pts`]);
    }
  }

  game.credits += reward;
  updateCredits();

  dom.resultsKicker.innerHTML = `<span class="tricolor"></span> ${tier ? tier.toUpperCase() + ' FINISH' : 'EVENT COMPLETE'} · ${ev.tag}`;
  dom.resultsTitle.textContent = ev.name;
  dom.resultsHeadline.textContent = headline;
  dom.resultsMedal.className = 'medal ' + (tier || 'none');
  dom.resultsMedal.innerHTML = `<span class="medal-ring"></span><b>${medalMain}</b><small>${medalSmall}</small>`;
  dom.resultStats.innerHTML = statRows.map(([k, v]) => `<div class="rstat"><small>${k}</small><b>${v}</b></div>`).join('');
  dom.resultReward.innerHTML = reward > 0 ? `+ ${fmtInt(reward)} <small>CR</small>` : 'No reward this run';
  dom.resultRetry.textContent = 'Retry Event';
  show(dom.resultsOverlay, true);
  show(dom.eventHud, false);
  show(dom.racePanel, false);
  audio.success();
  toast(tier ? `${tier.toUpperCase()} · ${ev.name}` : `${ev.name} complete`, `+ ${fmtInt(reward)} CR`, ev.accent, 3200);
}

function leaveResults(silent = false) {
  show(dom.resultsOverlay, false);
  if (!silent && race) {
    // exiting results without retry: clear race state and return to free roam
  }
}

function continueDriving() {
  if (!race) return;
  removeRivals();
  race = null;
  game.mode = 'free';
  game.paused = false;
  show(dom.resultsOverlay, false);
  show(dom.racePanel, false);
  show(dom.eventHud, false);
  show(dom.freePanel, true);
  show(dom.hud, true);
  hideCountdown();
  // make sure we are not left stranded inside a field / wall
  if (!player.physics.surface || !player.physics.surface.onRoad) {
    const info = nearestRoadPoint(player.physics.x, player.physics.z, 'grand');
    if (info && info.dist > 25) {
      const s = sampleRoute(world.routes[info.routeId], info.cum, 0);
      placePlayer(s.x, s.z, s.heading, 0, true);
    }
  }
  const p = player.physics;
  // gentle stop after event end
  p.vx *= 0.35; p.vz *= 0.35;
  audio.click();
}

function retryEvent() {
  if (!race) return;
  const id = race.ev.id;
  show(dom.resultsOverlay, false);
  startEvent(id);
}

function exitToFestival() {
  game.paused = false;
  show(dom.pauseOverlay, false);
  if (race) { removeRivals(); race = null; }
  hideCountdown();
  game.mode = 'free';
  show(dom.resultsOverlay, false);
  show(dom.eventHud, false);
  show(dom.racePanel, false);
  show(dom.freePanel, true);
  show(dom.hud, true);
  const sp = festivalStart();
  placePlayer(sp.x, sp.z, sp.heading, 0, true);
  skill.active = false;
  audio.click();
}

function startGame() {
  if (game.mode !== 'menu') return;
  unlockAudio();
  audio.click();
  game.mode = 'free';
  show(dom.menu, false);
  show(dom.hud, true);
  show(dom.freePanel, true);
  cam.mode = 0;
  cam.yaw = player.physics.yaw;
  cam.snap = true;
  updateCameraModeUi();
  skill.active = false;
  toast(
    'Bienvenue en Vallée de Lumière',
    COARSE
      ? 'Free roam · drive to a glowing event marker and tap Enter, or open the map to pick a race'
      : 'Free roam · rival racers and local traffic are cruising the valley · drive to a glowing event marker and press E',
    '#ffd24a', 4600,
  );
}

function enterNearestEvent() {
  if (game.mode !== 'free' || game.paused || mapState.open) return;
  if (game.nearestEvent && game.nearestEvent.dist < 19) {
    unlockAudio();
    startEvent(game.nearestEvent.ev.id);
  }
}

// ---------------------------------------------------------------------------
// Free-roam skill chain
// ---------------------------------------------------------------------------
function updateSkillChain(dt, surface) {
  const p = player.physics;
  const drifting = p.drifting && p.speed > 7;
  if (drifting) {
    skill.active = true;
    skill.chain += dt;
    skill.grace = 1.5;
    const combo = Math.min(5, 1 + Math.floor(skill.chain / 3.5) * 0.5);
    skill.mult = combo;
    const grip = surface && surface.type === 'asphalt' ? 1 : 0.55;
    skill.base += dt * 170 * (0.55 + p.driftIntensity * 1.25) * grip;
  } else if (skill.active) {
    skill.grace -= dt;
    if (skill.grace <= 0) {
      const total = Math.round(skill.base * skill.mult);
      if (total > 20) {
        const cr = Math.max(5, Math.round(total * 0.07));
        game.credits += cr;
        skill.lastBanked = cr;
        skill.bankedAt = game.time;
        updateCredits();
        toast(`Skill chain +${fmtInt(total)}`, `+ ${fmtInt(cr)} CR banked`, '#ffd24a', 2400);
        audio.beep(1040, 0.12, 0.1, 'triangle');
        audio.beep(1320, 0.16, 0.08, 'triangle');
      }
      skill.active = false; skill.chain = 0; skill.base = 0; skill.mult = 1;
    }
  }
}

function skillTotal() { return skill.base * skill.mult; }

function updateFreeHud() {
  const p = player.physics;
  if (skill.active) {
    dom.skillMult.textContent = `x${skill.mult.toFixed(1)}`;
    dom.skillScore.textContent = fmtInt(skillTotal());
    dom.skillSub.textContent = 'DRIFTING · HOLD THE ANGLE';
    dom.skillChain.classList.add('active');
  } else if (game.time - skill.bankedAt < 2.4) {
    dom.skillMult.textContent = 'x1.0';
    dom.skillScore.textContent = '0';
    dom.skillSub.textContent = `CHAIN BANKED · +${fmtInt(skill.lastBanked)} CR`;
    dom.skillChain.classList.remove('active');
  } else {
    dom.skillMult.textContent = 'x1.0';
    dom.skillScore.textContent = '0';
    dom.skillSub.textContent = 'DRIFT TO BUILD A CHAIN';
    dom.skillChain.classList.remove('active');
  }

  // next event panel
  const ne = game.nearestEvent;
  if (ne) {
    const ev = ne.ev;
    const d = ne.dist;
    dom.neDist.textContent = d > 950 ? `${(d / 1000).toFixed(2)} km` : `${Math.round(d)} m`;
    dom.neName.textContent = ev.name;
    dom.neTag.textContent = `${ev.tag} · ${eventTagline(ev)}`;
    dom.neIcon.innerHTML = EVENT_ICONS[ev.icon] || '';
    dom.neIcon.style.color = ev.accent;
    dom.neIcon.style.background = ev.accent + '22';
    dom.neIcon.style.borderColor = ev.accent + '66';
    dom.nextEvent.style.setProperty('--accent', ev.accent);
    const bearing = Math.atan2(ne.x - p.x, ne.z - p.z);
    const rel = angleDiff(p.yaw, bearing);
    dom.neArrow.style.transform = `rotate(${rel}rad)`;
    dom.neArrow.style.color = ev.accent;
  }
}

// ---------------------------------------------------------------------------
// HUD (per-frame + throttled)
// ---------------------------------------------------------------------------
const hudCache = {};
const RPM_ARC_LEN = (() => { try { return dom.rpmArc.getTotalLength(); } catch (e) { return 314.16; } })();
function setupRpmTicks() {
  const NS = 'http://www.w3.org/2000/svg';
  const cx = 130, cy = 134, R = 100;
  for (let i = 0; i <= 8; i++) {
    const a = Math.PI - (i / 8) * Math.PI;
    const ca = Math.cos(a), sa = Math.sin(a);
    const major = i % 2 === 0;
    const r1 = R - 3, r2 = R - (major ? 11 : 7);
    const line = document.createElementNS(NS, 'line');
    line.setAttribute('x1', cx + ca * r1); line.setAttribute('y1', cy - sa * r1);
    line.setAttribute('x2', cx + ca * r2); line.setAttribute('y2', cy - sa * r2);
    line.setAttribute('stroke', i >= 7 ? '#ff5c4a' : 'rgba(255,255,255,0.42)');
    line.setAttribute('stroke-width', major ? 1.8 : 1.1);
    dom.rpmTicks.appendChild(line);
    if (major) {
      const t = document.createElementNS(NS, 'text');
      t.setAttribute('x', cx + ca * (R - 21));
      t.setAttribute('y', cy - sa * (R - 21) + 3);
      t.setAttribute('text-anchor', 'middle');
      t.setAttribute('font-size', '9');
      t.setAttribute('font-weight', '700');
      t.setAttribute('fill', i >= 7 ? '#ff8b7a' : 'rgba(255,255,255,0.5)');
      t.textContent = String(i);
      dom.rpmTicks.appendChild(t);
    }
  }
  dom.rpmArc.style.strokeDasharray = `${RPM_ARC_LEN}`;
  dom.rpmArc.style.strokeDashoffset = `${RPM_ARC_LEN}`;
}

function setText(el, key, val) {
  if (hudCache[key] !== val) { hudCache[key] = val; el.textContent = val; }
}

let weatherHudAcc = 0;
function updateWeatherChip(dt = 0) {
  if (!weather || !dom.weatherChip) return;
  weatherHudAcc += dt;
  const info = weather.getHud();
  const key = info.id + info.phase;
  if (hudCache.weatherKey !== key) {
    hudCache.weatherKey = key;
    dom.weatherName.textContent = info.label;
    dom.weatherIcon.textContent = info.icon;
    dom.weatherChip.dataset.state = info.id;
    dom.weatherChip.classList.toggle('changing', info.phase === 'transition');
    dom.weatherChip.title = info.blurb;
  }
  if (weatherHudAcc >= 0.2 || !hudCache.weatherNextText) {
    weatherHudAcc = 0;
    const secs = Math.max(0, Math.ceil(info.timer));
    const text = info.phase === 'transition' ? 'CHANGING…' : (info.auto ? `AUTO · 0:${String(secs).padStart(2, '0')}` : 'MANUAL');
    if (hudCache.weatherNextText !== text) {
      hudCache.weatherNextText = text;
      dom.weatherNext.textContent = text;
    }
  }
}

function updateCredits() {
  const text = fmtInt(game.credits);
  dom.credits.textContent = text;
  if (dom.menuCredits) dom.menuCredits.textContent = text;
  if (dom.garageCredits) dom.garageCredits.textContent = text;
  saveProfile();
}

function updateHud(dt) {
  updateWeatherChip(dt);
  if (dom.hud.dataset.mode !== game.mode) dom.hud.dataset.mode = game.mode;
  const p = player.physics;
  const kmh = Math.max(0, Math.round(Math.abs(p.vLong) * 3.6));
  setText(dom.speed, 'speed', String(kmh));
  setText(dom.gear, 'gear', p.reverse ? 'R' : String(p.gear));
  setText(dom.rpm, 'rpm', String(Math.round(p.rpm)));
  const rpmFrac = clamp((p.rpm - 800) / 7100, 0, 1);
  dom.rpmArc.style.strokeDashoffset = `${RPM_ARC_LEN * (1 - rpmFrac)}`;

  const surf = world.surfaceAtCar(p.x, p.z);
  setText(dom.surface, 'surface', SURFACE_LABELS[surf.type] || surf.type.toUpperCase());

  const region = regionAt(p.x, p.z);
  if (region !== game.regionName) {
    game.regionName = region;
    dom.region.textContent = region;
  }

  // nearest event (free roam)
  if (game.mode === 'free') {
    let best = null;
    for (const ev of EVENTS) {
      const info = world.eventStartInfo[ev.id];
      const d = Math.hypot(info.x - p.x, info.z - p.z);
      if (!best || d < best.dist) best = { ev, dist: d, x: info.x, z: info.z };
    }
    game.nearestEvent = best;
    const near = best && best.dist < 19 && p.speed < 9;
    if (near) {
      show(dom.prompt, true);
      setText(dom.promptEvent, 'promptEvent', best.ev.name);
      dom.prompt.style.setProperty('--accent', best.ev.accent);
    } else {
      show(dom.prompt, false);
    }
    updateFreeHud();
  } else if (game.mode === 'event' && race) {
    const ev = race.ev;
    const displayLap = Math.min(ev.laps || 1, race.lapsDone + 1);
    if (isLoopEvent(ev)) {
      const lapPrefix = ev.type === 'circuit' ? 'LAP' : 'TIME ATTACK · LAP';
      setText(dom.raceLap, 'raceLap', `${lapPrefix} ${displayLap}/${ev.laps}`);
    } else if (ev.type === 'drift') {
      setText(dom.raceLap, 'raceLap', `DRIFT · ${Math.max(0, Math.ceil(ev.duration - race.raceTime))}s`);
    } else if (ev.type === 'rally') {
      const pct = clamp(Math.round((race.playerDist / Math.max(1, race.ed.totalLen)) * 100), 0, 100);
      setText(dom.raceLap, 'raceLap', `RALLY · ${pct}%`);
    } else if (ev.type === 'hillclimb' || ev.type === 'timeattack') setText(dom.raceLap, 'raceLap', 'TIME ATTACK');
    else if (ev.type === 'speed') setText(dom.raceLap, 'raceLap', 'SPEED ZONE');
    else setText(dom.raceLap, 'raceLap', 'SPRINT');
    setText(dom.raceTime, 'raceTime', formatTime(race.phase === 'countdown' ? 0 : race.raceTime));

    race.uiAcc += dt;
    if (race.uiAcc > 0.12) {
      race.uiAcc = 0;
      updateRacePanels();
    }
  }
}

function updateRacePanels() {
  if (!race) return;
  const ev = race.ev, p = player.physics;
  // Targets
  if (dom.targets.dataset.event === ev.id) {
    if (ev.targets) {
      const metric = currentRaceMetric();
      const rows = dom.targets.querySelectorAll('.target-row');
      rows.forEach((row) => {
        const t = row.dataset.tier;
        const need = ev.targets[t];
        let reached, curText;
        if (isTimedEvent(ev)) {
          reached = metric > 0 && metric <= need;
          curText = metric > 0 ? formatShortTime(metric) : '—';
        } else if (ev.type === 'speed') {
          reached = metric >= need;
          curText = metric > 0 ? `${metric.toFixed(0)}` : '—';
        } else {
          reached = metric >= need;
          curText = fmtInt(metric);
        }
        row.classList.toggle('reached', reached);
        const cur = row.querySelector('.tr-cur');
        if (cur.textContent !== curText) cur.textContent = curText;
      });
    } else {
      const rows = dom.targets.querySelectorAll('.target-row');
      const place = race.phase === 'finished' ? (race.playerRank || 4) : livePlayerRank();
      const txt = place ? `P${place}` : '—';
      rows.forEach((row) => {
        const t = row.dataset.tier;
        const reached = t === 'gold' ? place === 1 : t === 'silver' ? place <= 3 : true;
        row.classList.toggle('reached', reached && (race.phase === 'finished' || t === 'bronze'));
        const cur = row.querySelector('.tr-cur');
        if (cur.textContent !== txt) cur.textContent = txt;
      });
    }
  }

  // Leaderboard
  if (race.rivals) {
    const racers = [{ name: 'YOU', isPlayer: true, color: 0x4ad9ff, dist: race.playerDist, finished: race.phase === 'finished', finishTime: race.playerFinishTime }];
    for (const r of race.rivals) racers.push({ name: r.name, isPlayer: false, color: r.color, dist: r.dist, finished: r.finished, finishTime: r.finishTime });
    const prog = (x) => x.finished ? race.ed.totalLen + 100000 - x.finishTime : x.dist;
    racers.sort((a, b) => prog(b) - prog(a));
    const leaderProg = prog(racers[0]);
    dom.leaderboard.innerHTML = racers.map((x, i) => {
      let right;
      if (x.finished) right = formatTime(x.finishTime);
      else if (i === 0) right = 'LEADER';
      else right = `+${Math.max(1, Math.round(leaderProg - prog(x)))}m`;
      const hex = '#' + x.color.toString(16).padStart(6, '0');
      return `<div class="lb-row${x.isPlayer ? ' me' : ''}"><span class="lb-pos">${i + 1}</span><i class="lb-dot" style="background:${hex}"></i><span class="lb-name">${x.name}</span><span class="lb-gap">${right}</span></div>`;
    }).join('');
  }
}

function livePlayerRank() {
  if (!race || !race.rivals) return race && race.playerRank ? race.playerRank : 1;
  let ahead = 0;
  for (const r of race.rivals) {
    if (r.finished) ahead++;
    else if (r.dist > race.playerDist) ahead++;
  }
  return 1 + ahead;
}

// ---------------------------------------------------------------------------
// Minimap (HUD)
// ---------------------------------------------------------------------------
const miniCtx = dom.minimap.getContext('2d');
const MINI = { size: 300, radius: 142, scale: 0.42 };
dom.minimap.width = MINI.size;
dom.minimap.height = MINI.size;
let miniAcc = 0;
function drawMinimap() {
  const ctx = miniCtx, S = MINI.size, cx = S / 2, cy = S / 2, R = MINI.radius, sc = MINI.scale;
  const p = player.physics;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, S, S);
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, TAU);
  ctx.clip();

  // backdrop
  ctx.fillStyle = 'rgba(11, 21, 40, 0.96)';
  ctx.fillRect(0, 0, S, S);
  ctx.beginPath();
  ctx.arc(cx, cy, R * 0.82, 0, TAU);
  ctx.fillStyle = 'rgba(26, 42, 70, 0.45)';
  ctx.fill();

  ctx.translate(cx, cy);
  ctx.scale(sc, sc);
  ctx.translate(-p.x, -p.z);
  const viewR = R / sc + 20;

  // fields
  for (const f of FIELDS) {
    if (Math.abs(f.x - p.x) > viewR + f.w || Math.abs(f.z - p.z) > viewR + f.d) continue;
    ctx.save();
    ctx.translate(f.x, f.z);
    ctx.rotate(-f.rot);
    ctx.fillStyle = f.type === 'lavender' ? 'rgba(150,110,235,0.24)' : f.type === 'vineyard' ? 'rgba(130,170,80,0.22)' : 'rgba(240,200,70,0.22)';
    ctx.fillRect(-f.w / 2, -f.d / 2, f.w, f.d);
    ctx.restore();
  }
  // lake
  ctx.beginPath();
  ctx.arc(WORLD.lake.x, WORLD.lake.z, WORLD.lake.radius, 0, TAU);
  ctx.fillStyle = 'rgba(70,150,200,0.35)';
  ctx.fill();

  // roads
  const routes = ROADS;
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  for (const def of routes) {
    const r = world.routes[def.id];
    // cull quickly
    const closeEnough = Math.hypot(def.closed ? 0 : 0, 0) === 0;
    ctx.beginPath();
    const n = r.count;
    for (let i = 0; i <= n; i += 3) {
      const idx = i % n;
      const pt = r.points[idx];
      if (i === 0) ctx.moveTo(pt.x, pt.z); else ctx.lineTo(pt.x, pt.z);
    }
    if (def.closed) ctx.closePath();
    ctx.strokeStyle = 'rgba(6,10,18,0.95)';
    ctx.lineWidth = (def.width + 3) / sc * 0.95;
    ctx.stroke();
    ctx.strokeStyle = def.surface === 'gravel' ? '#b49d78' : '#e2d3b3';
    ctx.lineWidth = def.width / sc * 0.62;
    ctx.stroke();
  }

  // active event route highlight
  if (race) {
    const ev = race.ev, ed = race.ed;
    ctx.beginPath();
    const pts = ed.aiPath.pts;
    for (let i = 0; i < pts.length; i += 2) {
      if (i === 0) ctx.moveTo(pts[i].x, pts[i].z); else ctx.lineTo(pts[i].x, pts[i].z);
    }
    if (ed.aiPath.closed) ctx.closePath();
    ctx.strokeStyle = ev.accent;
    ctx.lineWidth = 5 / sc;
    ctx.globalAlpha = 0.85;
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // event pins
  for (const ev of EVENTS) {
    const info = world.eventStartInfo[ev.id];
    const dx = info.x - p.x, dz = info.z - p.z;
    const dist = Math.hypot(dx, dz);
    if (dist > viewR) {
      // clamp to ring
      const k = (viewR * 0.86) / dist;
      const px = p.x + dx * k, pz = p.z + dz * k;
      ctx.beginPath();
      ctx.arc(px, pz, 9 / sc, 0, TAU);
      ctx.fillStyle = ev.accent + '88';
      ctx.fill();
      continue;
    }
    if (race && race.ev.id === ev.id) continue;
    const rad = 13 / sc;
    ctx.beginPath();
    ctx.arc(info.x, info.z, rad, 0, TAU);
    ctx.fillStyle = ev.accent;
    ctx.fill();
    ctx.strokeStyle = 'rgba(8,12,22,0.9)';
    ctx.lineWidth = 2.5 / sc;
    ctx.stroke();
    ctx.fillStyle = '#0a1020';
    ctx.font = `800 ${13 / sc}px Manrope, sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(eventMapGlyph(ev), info.x, info.z + 1 / sc);
  }

  // rivals
  if (race && race.rivals) {
    for (const r of race.rivals) {
      const s = samplePath(race.ed.aiPath, Math.max(0, r.dist), r.lateral);
      if (Math.hypot(s.x - p.x, s.z - p.z) > viewR) continue;
      ctx.beginPath();
      ctx.arc(s.x, s.z, 11 / sc, 0, TAU);
      ctx.fillStyle = '#' + r.color.toString(16).padStart(6, '0');
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.7)';
      ctx.lineWidth = 2 / sc;
      ctx.stroke();
    }
  }
  // ambient AI racers cruising the valley
  if (ambientRacers && ambientRacers.visible) {
    for (const a of ambientRacers.items) {
      if (Math.hypot(a.x - p.x, a.z - p.z) > viewR) continue;
      ctx.beginPath();
      ctx.arc(a.x, a.z, 8 / sc, 0, TAU);
      ctx.fillStyle = '#' + a.color.toString(16).padStart(6, '0');
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.65)';
      ctx.lineWidth = 1.6 / sc;
      ctx.stroke();
    }
  }
  // civilian traffic
  if (traffic && traffic.visible) {
    for (const a of traffic.items) {
      if (Math.hypot(a.x - p.x, a.z - p.z) > viewR) continue;
      ctx.beginPath();
      ctx.arc(a.x, a.z, 6 / sc, 0, TAU);
      ctx.fillStyle = '#' + a.color.toString(16).padStart(6, '0');
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.8)';
      ctx.lineWidth = 1.4 / sc;
      ctx.stroke();
    }
  }
  ctx.restore();

  // player arrow (centered, rotated to heading)
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(Math.PI - p.yaw);
  ctx.beginPath();
  ctx.moveTo(0, -14); ctx.lineTo(9, 10); ctx.lineTo(0, 5); ctx.lineTo(-9, 10); ctx.closePath();
  ctx.fillStyle = '#4ad9ff';
  ctx.fill();
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();

  // subtle inner ring
  ctx.beginPath();
  ctx.arc(cx, cy, R - 3, 0, TAU);
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 2;
  ctx.stroke();
}

// ---------------------------------------------------------------------------
// Full-screen event map
// ---------------------------------------------------------------------------
const mapState = { open: false, selected: EVENTS[0].id, pins: [], transform: null, dpr: 1, w: 0, h: 0, pausedGame: false, returnToResults: false, lastDraw: 0 };
const mapCtx = dom.mapCanvas.getContext('2d');

function buildEventListStatic() {
  dom.eventList.innerHTML = EVENTS.map((ev) => {
    const sub = eventListSub(ev);
    return `<button class="ev-card" data-id="${ev.id}" style="--accent:${ev.accent}">
      <span class="ev-ico">${EVENT_ICONS[ev.icon] || ''}</span>
      <span class="ev-body"><span class="ev-tag">${ev.tag}</span><b>${ev.name}</b><small>${sub}</small></span>
      <span class="ev-arrow"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
    </button>`;
  }).join('');
}

function eventTargetsLabel(ev) {
  if (!ev.targets) return '';
  return ['gold', 'silver', 'bronze'].map((t) =>
    `<div class="ed-target ${t}"><i></i><span>${t.toUpperCase()}</span><b>${formatTargetValue(ev, ev.targets[t])}</b></div>`
  ).join('');
}

function renderEventDetail() {
  const ev = EVENTS.find((e) => e.id === mapState.selected) || EVENTS[0];
  const ed = game.eventData[ev.id];
  const distKm = (ed.totalLen / 1000).toFixed(1);
  const eligible = eventEligibleIds(ev);
  const eligibleCars = eligible.map((id) => VEHICLES[id]).filter(Boolean);
  const ownedEligible = eligible.filter((id) => ownedVehicles.has(id));
  const reqOwned = ownedEligible.length > 0;
  const cheapest = eligibleCars.reduce((a, b) => ((b.price || 0) < (a.price || 0) ? b : a));
  const vehicleLabel = eligibleCars.length > 1 ? 'ELIGIBLE VEHICLES' : 'REQUIRED VEHICLE';
  const vehicleNames = eligibleCars.map((c) => c.name).join(' / ');
  const ownershipLabel = reqOwned
    ? (ownedEligible.length > 1 ? `${ownedEligible.length} OWNED` : 'OWNED')
    : (eligibleCars.length > 1 ? `FROM ${fmtInt(cheapest.price)} CR · LOCKED` : `${fmtInt(cheapest.price)} CR · LOCKED`);
  dom.eventDetail.style.setProperty('--accent', ev.accent);
  dom.eventDetail.innerHTML = `
    <div class="ed-top">
      <span class="ed-icon">${EVENT_ICONS[ev.icon] || ''}</span>
      <div><div class="ed-tag">${ev.tag}</div><h3>${ev.name}</h3></div>
    </div>
    <p class="ed-desc">${ev.desc}</p>
    <div class="ed-meta">
      <div><small>CLASS</small><b>${ev.carClass}</b></div>
      <div><small>ROUTE</small><b>${distKm} km</b></div>
      <div><small>REWARD</small><b>${fmtInt(ev.reward)} CR</b></div>
    </div>
    <div class="ed-vehicle${reqOwned ? '' : ' locked'}">
      <span><small>${vehicleLabel}</small><b>${vehicleNames}</b></span>
      <i>${ownershipLabel}</i>
    </div>
    ${ev.targets ? `<div class="ed-targets-head">MEDAL TARGETS</div><div class="ed-targets">${eventTargetsLabel(ev)}</div>` : `<div class="ed-targets-head">GRID</div><div class="ed-grid-note">${ev.rivals} rivals · ${isLoopEvent(ev) ? ev.laps + ' laps' : 'point to point'} · finish on the podium for the full reward</div>`}
    <div class="ed-route-name"><i></i>${ed.route.name}</div>
    <button class="btn-primary ed-enter${reqOwned ? '' : ' locked'}" id="ed-enter"><span>${reqOwned ? 'Enter Event' : `Unlock in Garage`}</span><svg viewBox="0 0 24 24" width="18" height="18"><path d="M5 12h12m-5-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
  `;
  const btn = document.getElementById('ed-enter');
  if (btn) btn.addEventListener('click', () => {
    unlockAudio(); audio.click();
    if (reqOwned) enterEventFromMap(ev.id); else openGarage();
  });
}

function selectMapEvent(id) {
  mapState.selected = id;
  renderEventList();
  renderEventDetail();
  drawFullMap();
}

function openMap() {
  if (mapState.open || garageState.open) return;
  armGhostGuard(clearTouch());
  mapState.open = true;
  if (game.mode === 'results') {
    mapState.returnToResults = true;
    show(dom.resultsOverlay, false);
  } else {
    mapState.returnToResults = false;
  }
  mapState.pausedGame = false;
  if (game.mode === 'event' || game.mode === 'free') {
    if (!game.paused) {
      mapState.pausedGame = true;
      game.paused = true;
    }
  }
  // default to the nearest event when roaming
  if (game.mode === 'free' && game.nearestEvent) mapState.selected = game.nearestEvent.ev.id;
  show(dom.mapOverlay, true);
  renderEventList();
  renderEventDetail();
  requestAnimationFrame(() => { sizeMapCanvas(); drawFullMap(); });
}

function closeMap(restoreResults = true, silent = false) {
  if (!mapState.open) return;
  mapState.open = false;
  show(dom.mapOverlay, false);
  if (mapState.pausedGame) {
    mapState.pausedGame = false;
    if ((game.mode === 'event' || game.mode === 'free') && !document.querySelector('#pause-overlay:not(.hidden)')) {
      game.paused = false;
    }
  }
  if (restoreResults && mapState.returnToResults && game.mode === 'results') {
    show(dom.resultsOverlay, true);
  }
  mapState.returnToResults = false;
  if (!silent) audio.click();
}

function enterEventFromMap(id) {
  mapState.returnToResults = false;
  closeMap(false, true);
  show(dom.resultsOverlay, false);
  if (game.mode === 'menu') startGame();
  if (game.mode === 'results' || (race && race.phase === 'finished')) {
    // clean current race before retrying a new one
    continueDriving();
  }
  if (game.paused) { game.paused = false; show(dom.pauseOverlay, false); }
  startEvent(id);
}

function sizeMapCanvas() {
  const wrap = dom.mapWrap;
  const rect = wrap.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  mapState.dpr = dpr;
  mapState.w = Math.max(200, rect.width);
  mapState.h = Math.max(200, rect.height);
  dom.mapCanvas.width = Math.round(mapState.w * dpr);
  dom.mapCanvas.height = Math.round(mapState.h * dpr);
  dom.mapCanvas.style.width = mapState.w + 'px';
  dom.mapCanvas.style.height = mapState.h + 'px';
}

const MAP_BOUNDS = { minX: -600, maxX: 700, minZ: -900, maxZ: 380 };
const MAP_LABEL_OFFSETS = {
  'lavender-circuit': [-84, 36],
  'village-sprint': [66, 48],
  'vineyard-rush': [14, 66],
  'mont-ventoux': [74, -32],
  'lavender-drift': [-76, -14],
  'vallee-speed': [84, 6],
  'garrigue-rally': [34, -38],
  'village-rally': [-46, -34],
  'lavender-time-attack': [38, 32],
  'vallee-time-attack': [-28, 38],
};
function mapTransform() {
  const W = mapState.w, H = mapState.h;
  const pad = 34;
  const bw = MAP_BOUNDS.maxX - MAP_BOUNDS.minX, bh = MAP_BOUNDS.maxZ - MAP_BOUNDS.minZ;
  const sx = (W - pad * 2) / bw, sy = (H - pad * 2) / bh;
  const sc = Math.min(sx, sy);
  const ox = (W - bw * sc) / 2 - MAP_BOUNDS.minX * sc;
  const oy = (H - bh * sc) / 2 - MAP_BOUNDS.minZ * sc;
  return { sc, ox, oy };
}

function drawFullMap() {
  if (!mapState.open || !mapState.w) return;
  const ctx = mapCtx, dpr = mapState.dpr, W = mapState.w, H = mapState.h;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);
  const { sc, ox, oy } = mapTransform();
  mapState.transform = { sc, ox, oy };
  const X = (x) => ox + x * sc, Z = (z) => oy + z * sc;

  // background
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#0a1324'); bg.addColorStop(0.55, '#0e1c31'); bg.addColorStop(1, '#0a1426');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

  // subtle grid
  ctx.strokeStyle = 'rgba(120,160,220,0.055)'; ctx.lineWidth = 1;
  for (let x = -600; x <= 800; x += 200) { ctx.beginPath(); ctx.moveTo(X(x), Z(MAP_BOUNDS.minZ)); ctx.lineTo(X(x), Z(MAP_BOUNDS.maxZ)); ctx.stroke(); }
  for (let z = -800; z <= 600; z += 200) { ctx.beginPath(); ctx.moveTo(X(MAP_BOUNDS.minX), Z(z)); ctx.lineTo(X(MAP_BOUNDS.maxX), Z(z)); ctx.stroke(); }

  // terrain blobs
  const blob = (x, z, r, color) => {
    const g = ctx.createRadialGradient(X(x), Z(z), 0, X(x), Z(z), r * sc);
    g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(X(x), Z(z), r * sc, 0, TAU); ctx.fill();
  };
  blob(-15, 28, 330, 'rgba(70,120,100,0.18)');
  blob(-350, 62, 260, 'rgba(140,100,230,0.2)');
  blob(306, 48, 240, 'rgba(120,160,60,0.16)');
  blob(30, -760, 330, 'rgba(120,130,150,0.2)');
  blob(-312, -352, 160, 'rgba(200,160,90,0.16)');
  // contour rings for the mountain
  ctx.strokeStyle = 'rgba(160,180,210,0.12)'; ctx.lineWidth = 1.2;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.ellipse(X(30), Z(-760), (110 + i * 70) * sc, (80 + i * 48) * sc, -0.12, 0, TAU);
    ctx.stroke();
  }

  // lake
  ctx.beginPath(); ctx.arc(X(WORLD.lake.x), Z(WORLD.lake.z), WORLD.lake.radius * sc, 0, TAU);
  ctx.fillStyle = 'rgba(50,130,180,0.5)'; ctx.fill();
  ctx.strokeStyle = 'rgba(130,210,255,0.55)'; ctx.lineWidth = 1.5; ctx.stroke();

  // fields
  for (const f of FIELDS) {
    ctx.save();
    ctx.translate(X(f.x), Z(f.z));
    ctx.rotate(-f.rot);
    ctx.fillStyle = f.type === 'lavender' ? 'rgba(150,110,235,0.34)' : f.type === 'vineyard' ? 'rgba(130,175,75,0.3)' : 'rgba(240,200,70,0.3)';
    ctx.strokeStyle = f.type === 'lavender' ? 'rgba(180,140,255,0.65)' : f.type === 'vineyard' ? 'rgba(160,210,100,0.6)' : 'rgba(255,220,100,0.65)';
    ctx.lineWidth = 1.2;
    const w = f.w * sc, d = f.d * sc;
    ctx.beginPath(); ctx.roundRect(-w / 2, -d / 2, w, d, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.font = '700 10px Manrope, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(f.type === 'lavender' ? 'LAVENDER' : f.type === 'vineyard' ? 'VINEYARD' : 'SUNFLOWERS', 0, 0);
    ctx.restore();
  }

  // village block hint
  {
    const v = WORLD.village;
    ctx.beginPath(); ctx.arc(X(v.x), Z(v.z), v.radius * sc, 0, TAU);
    ctx.fillStyle = 'rgba(240,190,130,0.12)'; ctx.fill();
    ctx.setLineDash([4, 4]); ctx.strokeStyle = 'rgba(240,200,150,0.4)'; ctx.lineWidth = 1.2; ctx.stroke(); ctx.setLineDash([]);
  }

  // roads
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  for (const def of ROADS) {
    const r = world.routes[def.id];
    ctx.beginPath();
    for (let i = 0; i < r.count; i++) {
      const pt = r.points[i];
      if (i === 0) ctx.moveTo(X(pt.x), Z(pt.z)); else ctx.lineTo(X(pt.x), Z(pt.z));
    }
    if (def.closed) ctx.closePath();
    ctx.strokeStyle = 'rgba(5,9,17,0.95)';
    ctx.lineWidth = Math.max(8, def.width * sc * 1.3);
    ctx.stroke();
    ctx.strokeStyle = def.surface === 'gravel' ? '#c2a982' : '#eddcc0';
    ctx.lineWidth = Math.max(4.5, def.width * sc * 0.78);
    ctx.stroke();
  }
  // selected event route highlight
  const selEv = EVENTS.find((e) => e.id === mapState.selected);
  if (selEv) {
    const ed = game.eventData[selEv.id];
    const pts = ed.aiPath.pts;
    ctx.beginPath();
    for (let i = 0; i < pts.length; i++) {
      if (i === 0) ctx.moveTo(X(pts[i].x), Z(pts[i].z)); else ctx.lineTo(X(pts[i].x), Z(pts[i].z));
    }
    if (ed.aiPath.closed) ctx.closePath();
    ctx.strokeStyle = selEv.accent;
    ctx.lineWidth = 3.2; ctx.globalAlpha = 0.92;
    ctx.setLineDash([10, 7]);
    ctx.shadowColor = selEv.accent; ctx.shadowBlur = 10;
    ctx.stroke();
    ctx.setLineDash([]); ctx.shadowBlur = 0; ctx.globalAlpha = 1;
  }

  // region labels
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const label = (text, x, z, col = 'rgba(255,255,255,0.42)', size = 10.5, weight = 800, dy = 0) => {
    ctx.font = `${weight} ${size}px Manrope, sans-serif`;
    ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(6,11,20,0.75)';
    ctx.strokeText(text, X(x), Z(z) + dy);
    ctx.fillStyle = col;
    ctx.fillText(text, X(x), Z(z) + dy);
  };
  for (const r of REGION_NAMES) {
    const at = {
      'Festival de la Lumière': [0, 26],
      'Plateau de Lavande': [-20, 0],
      'Clos des Lumières': [24, -4],
      'Lumière-sur-Vallée': [30, 6],
      'Château d’Aurore': [-6, -20],
      'Lac des Reflets': [4, 22],
      'Mont Ventoux': [0, -28],
    }[r.name] || [0, 0];
    label(r.name.toUpperCase(), r.x + at[0] / sc, r.z + at[1] / sc, 'rgba(255,255,255,0.34)', 9.5, 800, 0);
  }

  // civilian traffic (shown when roaming; the map pauses the simulation)
  if (traffic && game.mode === 'free') {
    for (const a of traffic.items) {
      ctx.beginPath(); ctx.arc(X(a.x), Z(a.z), 4, 0, TAU);
      ctx.fillStyle = '#' + a.color.toString(16).padStart(6, '0');
      ctx.fill();
      ctx.strokeStyle = 'rgba(8,12,22,0.85)'; ctx.lineWidth = 1.4; ctx.stroke();
    }
  }

  // event pins
  mapState.pins = [];
  for (const ev of EVENTS) {
    const info = world.eventStartInfo[ev.id];
    const px = X(info.x), pz = Z(info.z);
    mapState.pins.push({ id: ev.id, x: px, y: pz });
    const selected = mapState.selected === ev.id;
    const offs = MAP_LABEL_OFFSETS[ev.id] || [0, 32];
    const lx = clamp(px + offs[0], 72, W - 72);
    const ly = clamp(pz + offs[1], 20, H - 20);
    // leader line
    ctx.beginPath(); ctx.moveTo(px, pz); ctx.lineTo(lx, ly);
    ctx.strokeStyle = selected ? ev.accent : 'rgba(255,255,255,0.22)';
    ctx.lineWidth = selected ? 1.6 : 1;
    ctx.stroke();
    if (selected) {
      ctx.beginPath(); ctx.arc(px, pz, 22, 0, TAU);
      ctx.strokeStyle = ev.accent; ctx.lineWidth = 2; ctx.globalAlpha = 0.75; ctx.stroke(); ctx.globalAlpha = 1;
    }
    ctx.beginPath(); ctx.arc(px, pz, selected ? 15 : 12, 0, TAU);
    ctx.fillStyle = ev.accent;
    if (selected) { ctx.shadowColor = ev.accent; ctx.shadowBlur = 18; }
    ctx.fill(); ctx.shadowBlur = 0;
    ctx.strokeStyle = '#0a1020'; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = '#0a1020';
    ctx.font = '800 12.5px Manrope, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(eventMapGlyph(ev), px, pz + 1);
  }
  // event labels (drawn after all pins so they stay legible)
  for (const ev of EVENTS) {
    const info = world.eventStartInfo[ev.id];
    const px = X(info.x), pz = Z(info.z);
    const selected = mapState.selected === ev.id;
    const offs = MAP_LABEL_OFFSETS[ev.id] || [0, 32];
    const lx = clamp(px + offs[0], 72, W - 72);
    const ly = clamp(pz + offs[1], 20, H - 20);
    ctx.font = `800 ${selected ? 10.5 : 9.5}px Manrope, sans-serif`;
    const lw = ctx.measureText(ev.name.toUpperCase()).width + 14;
    ctx.fillStyle = selected ? 'rgba(8,14,28,0.95)' : 'rgba(8,14,28,0.82)';
    ctx.beginPath(); ctx.roundRect(lx - lw / 2, ly - 9.5, lw, 19, 6); ctx.fill();
    ctx.strokeStyle = selected ? ev.accent : 'rgba(255,255,255,0.16)'; ctx.lineWidth = selected ? 1.4 : 1; ctx.stroke();
    ctx.fillStyle = selected ? '#fff' : 'rgba(255,255,255,0.84)';
    ctx.fillText(ev.name.toUpperCase(), lx, ly + 0.5);
  }

  // player marker
  {
    const p = player.physics;
    const px = X(p.x), pz = Z(p.z);
    ctx.save();
    ctx.translate(px, pz);
    ctx.rotate(Math.PI - p.yaw);
    ctx.beginPath();
    ctx.moveTo(0, -12); ctx.lineTo(8, 8); ctx.lineTo(0, 4); ctx.lineTo(-8, 8); ctx.closePath();
    ctx.fillStyle = '#ffffff'; ctx.shadowColor = '#4ad9ff'; ctx.shadowBlur = 14; ctx.fill(); ctx.shadowBlur = 0;
    ctx.strokeStyle = '#0a1020'; ctx.lineWidth = 2; ctx.stroke();
    ctx.restore();
  }
}

function onMapClick(e) {
  const rect = dom.mapCanvas.getBoundingClientRect();
  const x = e.clientX - rect.left, y = e.clientY - rect.top;
  let best = null;
  for (const pin of mapState.pins) {
    const d = Math.hypot(pin.x - x, pin.y - y);
    if (d < 26 && (!best || d < best.d)) best = { id: pin.id, d };
  }
  if (best) {
    selectMapEvent(best.id);
    audio.click();
  }
}

// ---------------------------------------------------------------------------
// Pause
// ---------------------------------------------------------------------------
function openPause() {
  if (game.paused || game.mode === 'menu' || game.mode === 'results' || mapState.open) return;
  armGhostGuard(clearTouch());
  game.paused = true;
  const inEvent = game.mode === 'event' && race && race.phase !== 'finished';
  dom.restartBtn.disabled = !inEvent;
  dom.restartBtn.style.display = inEvent ? '' : 'none';
  dom.quitBtn.style.display = inEvent ? '' : 'none';
  show(dom.pauseOverlay, true);
  audio.beep(440, 0.08, 0.06, 'triangle');
}
function closePause() {
  if (!game.paused) return;
  game.paused = false;
  show(dom.pauseOverlay, false);
}
function togglePause() {
  if (game.paused) closePause(); else openPause();
}
function restartFromPause() {
  if (!race) return;
  const id = race.ev.id;
  game.paused = false;
  show(dom.pauseOverlay, false);
  startEvent(id);
}
function quitFromPause() {
  game.paused = false;
  show(dom.pauseOverlay, false);
  exitToFestival();
}

// ---------------------------------------------------------------------------
// Input bindings
// ---------------------------------------------------------------------------
function bindUI(renderer, camera) {
  activeCamera = camera;

  // global gesture unlock
  const unlock = () => { unlockAudio(); window.removeEventListener('pointerdown', unlock); window.removeEventListener('keydown', unlock); };
  window.addEventListener('pointerdown', unlock);
  window.addEventListener('keydown', unlock);

  window.addEventListener('keydown', (e) => {
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
    if (e.repeat) return;
    input.keys.add(e.code);

    // Global toggles
    if (e.code === 'KeyV') { toggleMute(); return; }
    if (e.code === 'KeyM') {
      if (garageState.open) return;
      if (mapState.open) closeMap(); else if (!game.paused) openMap();
      return;
    }
    if (e.code === 'Escape') {
      if (garageState.open) { closeGarage(); return; }
      if (mapState.open) { closeMap(); return; }
      if (game.mode === 'menu') return;
      if (game.mode === 'results') { continueDriving(); return; }
      togglePause();
      return;
    }
    if (game.paused || mapState.open || garageState.open) return;

    if (game.mode === 'menu') {
      if (e.code === 'Enter' || e.code === 'NumpadEnter') startGame();
      return;
    }
    if (e.code === 'KeyC') {
      e.preventDefault();
      cycleCamera(1);
      audio.click();
      return;
    }
    if (e.code === 'KeyR') { resetToRoad(); return; }
    if (e.code === 'KeyE') { enterNearestEvent(); return; }
  });

  window.addEventListener('keyup', (e) => input.keys.delete(e.code));

  // 540-degree camera orbit (mouse wheel zoom + drag/touch look) and key orbit.
  window.addEventListener('wheel', (e) => {
    if (game.paused || mapState.open) return;
    cam.zoom = clamp(cam.zoom + e.deltaY * 0.0006, 0.72, 1.55);
  }, { passive: true });

  let lookPointer = null;
  let lookX = 0;
  window.addEventListener('pointerdown', (e) => {
    if (game.paused || mapState.open || e.pointerType === 'mouse' && e.buttons !== 1) return;
    if (e.target && e.target.closest && e.target.closest('#touch-controls, .overlay, button')) return;
    lookPointer = e.pointerId;
    lookX = e.clientX;
  });
  window.addEventListener('pointermove', (e) => {
    if (lookPointer !== e.pointerId) return;
    cam.lookOrbit = clamp(cam.lookOrbit + (e.clientX - lookX) * 0.012, -Math.PI * 1.5, Math.PI * 1.5);
    lookX = e.clientX;
  });
  window.addEventListener('pointerup', (e) => { if (lookPointer === e.pointerId) lookPointer = null; });
  window.addEventListener('pointercancel', () => { lookPointer = null; });

  const applySettings = () => {
    localStorage.setItem('horizons-settings', JSON.stringify(settings));
    if (audio.setMuted) audio.setMuted(!settings.music);

    if (settings.quality !== 'low' && settings.quality !== 'medium' && settings.quality !== 'high' && settings.quality !== 'ultra') {
      settings.quality = 'medium';
    }
    if (world) world.applyQuality(settings.quality);
    const hdrAllowed = settings.hdr && !softwareRenderer && settings.quality !== 'low';
    const motionAllowed = settings.motion && !softwareRenderer;
    if (bloomPass) bloomPass.enabled = hdrAllowed;
    if (afterimagePass) afterimagePass.enabled = motionAllowed;
    if (fxaaPass) fxaaPass.enabled = true;
    composerActive = !!composer;
    if (composer) composer.enabled = composerActive;

    if (rendererRef) {
      const q = settings.quality;
      const sw = softwareRenderer;
      let pr = sw ? 0.5 : 0.9;
      if (q === 'ultra') pr = sw ? 0.62 : 1.15;
      if (q === 'high') pr = sw ? 0.56 : 1;
      if (q === 'medium') pr = sw ? 0.5 : Math.min(window.devicePixelRatio || 1, 0.9);
      if (q === 'low') pr = sw ? 0.42 : 0.72;
      pr = withAASupersample(pr, sw);

      rendererRef.setPixelRatio(pr);
      rendererRef.setSize(window.innerWidth, window.innerHeight);
      rendererRef.shadowMap.enabled = !sw && q !== 'low';
      if (world && world.sun) world.sun.castShadow = !sw && q !== 'low';
      if (composer) { composer.setPixelRatio(pr); composer.setSize(window.innerWidth, window.innerHeight); }
      // Let the adaptive resolution ladder re-evaluate the new target.
      perf.frames = 0; perf.time = 0; perf.low = false; perf.lower = false; perf.lowest = false;
    }
  };
  window.addEventListener('blur', () => { input.keys.clear(); clearTouch(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { input.keys.clear(); clearTouch(); } });

  // Touch controls
  const bindHold = (el, key) => {
    if (!el) return;
    const down = (e) => { e.preventDefault(); input.touch[key] = true; el.classList.add('pressed'); unlockAudio(); try { el.setPointerCapture(e.pointerId); } catch (err) {} };
    const up = (e) => { input.touch[key] = false; el.classList.remove('pressed'); };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('lostpointercapture', up);
    el.addEventListener('contextmenu', (e) => e.preventDefault());
  };
  bindHold(dom.touchLeft, 'left');
  bindHold(dom.touchRight, 'right');
  bindHold(dom.touchThrottle, 'throttle');
  bindHold(dom.touchBrake, 'brake');
  bindHold(dom.touchHandbrake, 'handbrake');

  // Swallow ghost interactions right after an overlay opens over a held touch.
  for (const ov of [dom.mapOverlay, dom.pauseOverlay, dom.resultsOverlay, dom.garageOverlay].filter(Boolean)) {
    for (const type of ['pointerdown', 'pointerup', 'click']) {
      ov.addEventListener(type, (e) => {
        if (performance.now() < ghostGuardUntil) { e.stopPropagation(); e.preventDefault(); }
      }, true);
    }
  }

  // Buttons
  if (COARSE && dom.promptKey) dom.promptKey.textContent = 'GO';
  dom.prompt.addEventListener('click', enterNearestEvent);
  dom.startBtn.addEventListener('click', () => { startGame(); });
  dom.cameraBtn?.addEventListener('click', () => { cycleCamera(1); audio.click(); });
  updateCameraModeUi();
  dom.menuMapBtn.addEventListener('click', () => { unlockAudio(); audio.click(); openMap(); });
  dom.menuGarageBtn?.addEventListener('click', () => { unlockAudio(); audio.click(); openGarage(); });
  dom.pauseGarageBtn?.addEventListener('click', () => { audio.click(); show(dom.pauseOverlay, false); openGarage(); });
  dom.garageClose?.addEventListener('click', () => closeGarage());
  dom.garageOverlay?.addEventListener('pointerdown', (e) => { if (e.target === dom.garageOverlay) closeGarage(); });
  dom.garageList?.addEventListener('click', (e) => {
    const liveryBtn = e.target.closest('[data-livery-id]');
    if (liveryBtn) {
      audio.click();
      setVehicleLivery(liveryBtn.dataset.vehicleId, liveryBtn.dataset.liveryId);
      return;
    }
    const btn = e.target.closest('[data-vehicle-action]');
    if (!btn) return;
    const id = btn.dataset.vehicleId;
    audio.click();
    if (btn.dataset.vehicleAction === 'buy') buyVehicle(id);
    else if (btn.dataset.vehicleAction === 'select') selectVehicle(id);
  });
  dom.mapBtn.addEventListener('click', () => { if (mapState.open) closeMap(); else openMap(); });
  dom.audioBtn.addEventListener('click', toggleMute);
  dom.mapClose.addEventListener('click', () => closeMap());
  dom.mapOverlay.addEventListener('pointerdown', (e) => { if (e.target === dom.mapOverlay) closeMap(); });
  dom.mapCanvas.addEventListener('click', onMapClick);
  dom.eventList.addEventListener('click', (e) => {
    const card = e.target.closest('.ev-card');
    if (!card) return;
    unlockAudio(); audio.click();
    selectMapEvent(card.dataset.id);
  });
  dom.eventList.addEventListener('dblclick', (e) => {
    const card = e.target.closest('.ev-card');
    if (card) enterEventFromMap(card.dataset.id);
  });
  dom.nextEvent.addEventListener('click', () => {
    if (game.mode !== 'free' || game.paused) return;
    openMap();
    if (game.nearestEvent) selectMapEvent(game.nearestEvent.ev.id);
    audio.click();
  });

  dom.resumeBtn.addEventListener('click', closePause);
  dom.restartBtn.addEventListener('click', restartFromPause);
  dom.pauseMapBtn.addEventListener('click', () => {
    show(dom.pauseOverlay, false);
    game.paused = false;
    openMap();
  });
  dom.quitBtn.addEventListener('click', quitFromPause);

  if (dom.qualitySetting) {
    dom.qualitySetting.value = settings.quality;
    dom.musicSetting.checked = settings.music;
    dom.hdrSetting.checked = settings.hdr;
    dom.motionSetting.checked = settings.motion;
    dom.qualitySetting.addEventListener('change', () => { settings.quality = dom.qualitySetting.value; applySettings(); });
    dom.musicSetting.addEventListener('change', () => { settings.music = dom.musicSetting.checked; applySettings(); });
    dom.hdrSetting.addEventListener('change', () => { settings.hdr = dom.hdrSetting.checked; applySettings(); });
    dom.motionSetting.addEventListener('change', () => { settings.motion = dom.motionSetting.checked; applySettings(); });
    applySettings();
  }

  dom.resultContinue.addEventListener('click', () => { continueDriving(); audio.click(); });
  dom.resultRetry.addEventListener('click', () => { retryEvent(); });
  dom.resultMap.addEventListener('click', () => { audio.click(); openMap(); });

  window.addEventListener('resize', onResize);
  window.addEventListener('orientationchange', () => {
    onResize();
    setTimeout(onResize, 120);
    setTimeout(onResize, 450);
  });
  if (window.visualViewport) window.visualViewport.addEventListener('resize', onResize);
}

function clearTouch() {
  let wasHeld = false;
  for (const k of Object.keys(input.touch)) {
    if (input.touch[k]) wasHeld = true;
    input.touch[k] = false;
  }
  for (const el of [dom.touchLeft, dom.touchRight, dom.touchThrottle, dom.touchBrake, dom.touchHandbrake]) el && el.classList.remove('pressed');
  return wasHeld;
}

// A finger held on a touch control when an overlay opens can otherwise fire a
// ghost click on the freshly revealed screen when it lifts. If a control was
// actually held, swallow pointer/click events on the overlays for a moment.
let ghostGuardUntil = 0;
function armGhostGuard(wasHeld) {
  if (!wasHeld) return;
  ghostGuardUntil = performance.now() + 450;
  const release = () => {
    ghostGuardUntil = Math.max(ghostGuardUntil, performance.now() + 220);
    window.removeEventListener('pointerup', release, true);
    window.removeEventListener('pointercancel', release, true);
    window.removeEventListener('touchend', release, true);
  };
  window.addEventListener('pointerup', release, true);
  window.addEventListener('pointercancel', release, true);
  window.addEventListener('touchend', release, true);
}

function toggleMute() {
  unlockAudio();
  audio.setMuted(!audio.muted);
  dom.audioBtn.classList.toggle('muted', audio.muted);
  dom.audioBtn.setAttribute('aria-pressed', String(audio.muted));
  if (!audio.muted) audio.click();
}

let resizeRaf = 0;
function applyViewportSize() {
  if (!activeCamera) return;
  const w = Math.max(1, window.innerWidth), h = Math.max(1, window.innerHeight);
  activeCamera.aspect = w / h;
  activeCamera.updateProjectionMatrix();
  // Resize the drawing buffer and the canvas CSS box too: the composer alone
  // would leave the canvas at its boot-time size after a rotation.
  if (rendererRef) rendererRef.setSize(w, h);
  if (composer) composer.setSize(w, h);
  if (mapState.open) { sizeMapCanvas(); drawFullMap(); }
}
function onResize() {
  if (!activeCamera) return;
  if (resizeRaf) cancelAnimationFrame(resizeRaf);
  resizeRaf = requestAnimationFrame(() => { resizeRaf = 0; applyViewportSize(); });
}

// ---------------------------------------------------------------------------
// Main update + render loop
// ---------------------------------------------------------------------------
let lastFrame = performance.now();
let mapRedrawAcc = 0;
let hudAcc = 0;
const perf = { frames: 0, time: 0, low: false, lower: false, lowest: false };
const fpsState = { frames: 0, time: 0, value: 0, text: '', level: '' };
function updateFpsCounter(rawDt) {
  fpsState.frames++;
  fpsState.time += rawDt;
  if (fpsState.time < 0.5) return;
  const fps = fpsState.frames / Math.max(0.001, fpsState.time);
  fpsState.frames = 0;
  fpsState.time = 0;
  fpsState.value = fps;
  const text = String(Math.max(0, Math.round(fps)));
  if (text !== fpsState.text) {
    fpsState.text = text;
    if (dom.fpsVal) dom.fpsVal.textContent = text;
    if (dom.menuFpsVal) dom.menuFpsVal.textContent = text;
  }
  const level = fps < 24 ? 'low' : fps < 45 ? 'mid' : '';
  if (level !== fpsState.level) {
    fpsState.level = level;
    for (const el of [dom.fpsChip, dom.menuFpsChip]) {
      if (!el) continue;
      if (level) el.dataset.level = level; else delete el.dataset.level;
    }
  }
}

function updateFrame(dt) {
  const t = game.time;
  game.time += dt;
  // world ambience
  world.update(dt, t, activeCamera, _tmpV.set(player.physics.x, terrainHeight(player.physics.x, player.physics.z) + 0.8, player.physics.z));
  // automatic weather + ambient AI racers
  weather.update(game.paused ? 0 : dt, activeCamera);
  audio.setRain(weather.rain, game.mode !== 'menu' && game.mode !== 'loading');
  player.lightBoost = weather.headlights;
  if (ambientRacers) {
    const freeRoam = game.mode === 'free';
    ambientRacers.setVisible(freeRoam);
    if (freeRoam && !game.paused) ambientRacers.update(dt, t, player.physics, weather.headlights, traffic);
  }
  if (traffic) {
    const freeRoam = game.mode === 'free';
    traffic.setVisible(freeRoam);
    if (freeRoam && !game.paused) traffic.update(dt, t, player.physics, weather.headlights, ambientRacers);
  }

  // event marker animation + distance culling
  let mi = 0;
  const mpx = player.physics.x, mpz = player.physics.z;
  const fxR2 = (softwareRenderer ? 135 : 190) ** 2;
  const labelR2 = (softwareRenderer ? 300 : 460) ** 2;
  for (const ev of EVENTS) {
    const m = world.eventMarkers[ev.id];
    if (!m) continue;
    const active = race && race.ev.id === ev.id;
    const dx = m.group.position.x - mpx, dz = m.group.position.z - mpz;
    const d2 = dx * dx + dz * dz;
    const showLabel = active || d2 <= labelR2;
    const showFx = active || d2 <= fxR2;
    m.group.visible = showLabel;
    m.beam.visible = showFx;
    m.halo.visible = showFx;
    m.ring.visible = showFx;
    if (showLabel) {
      const pulse = 0.5 + 0.5 * Math.sin(t * 2.2 + mi * 1.3);
      m.beam.material.opacity = active ? 0.1 : 0.45 + pulse * 0.25;
      m.ring.material.opacity = active ? 0.25 : 0.55 + pulse * 0.35;
      m.ring.scale.setScalar(1 + pulse * 0.06);
      m.ring.rotation.z = t * 0.25 + mi;
      m.label.position.y = 7.6 + Math.sin(t * 1.4 + mi) * 0.15;
      m.label.material.opacity = active ? 0.15 : 0.96;
    }
    mi++;
  }

  if (game.paused) { updateCameraWhilePaused(dt); return; }

  if (game.mode === 'menu') {
    updateMenuCamera(dt);
    player.sync(dt, true);
    updateParticles(dt);
    return;
  }

  if (game.mode === 'free') {
    const surface = updatePlayerPhysics(dt);
    updateSkillChain(dt, surface);
    updateChaseCamera(dt, true);
    spawnPlayerSmoke(dt, surface);
    updateParticles(dt);
    return;
  }

  if (game.mode === 'event' && race) {
    if (race.phase === 'countdown') {
      updateRaceCountdown(dt);
      // engine revs on the grid without moving
      const p = player.physics;
      p.throttle = damp(p.throttle, _inp.throttle, 10, dt);
      p.rpm = damp(p.rpm, 950 + _inp.throttle * 3200, 6, dt);
      updateChaseCamera(dt, false);
      updateParticles(dt);
      return;
    }
    if (race.phase === 'racing') {
      race.raceTime += dt;
      if (race.goT > 0) { race.goT -= dt; if (race.goT <= 0) hideCountdown(); }
      const surface = updatePlayerPhysics(dt);
      race.topSpeed = Math.max(race.topSpeed, player.physics.speed * 3.6);
      updateRaceProgress();
      updateDriftEvent(dt);
      updateRivals(dt);
      spawnPlayerSmoke(dt, surface);
      updateParticles(dt);
      updateChaseCamera(dt, true);

      // finish checks
      if (race.ev.type === 'drift') {
        if (race.raceTime >= race.ev.duration) finishRace();
      } else if (race.playerDist >= race.ed.totalLen - 0.5) {
        finishRace();
      }
      return;
    }
    if (race.phase === 'finished') {
      if (race.goT > 0) { race.goT -= dt; if (race.goT <= 0) hideCountdown(); }
      updateFinishCoast(dt);
      updateRivals(dt);
      updateParticles(dt);
      updateChaseCamera(dt, false);
      race.finishDelay -= dt;
      if (race.finishDelay <= 0 && !race.resultsShown) showResults();
      return;
    }
  }

  if (game.mode === 'results') {
    updateFinishCoast(dt);
    updateParticles(dt);
    updateChaseCamera(dt, false);
    return;
  }
}

function updateCameraWhilePaused(dt) {
  // keep the scene alive but static; only apply camera transform
  if (activeCamera) {
    activeCamera.position.copy(cam.pos);
    activeCamera.lookAt(cam.look);
  }
}

const _coastInp = { throttle: 0, brake: 0, steer: 0, handbrake: 0 };
function updateFinishCoast(dt) {
  // let the car roll to a gentle stop while the result card appears
  _coastInp.brake = clamp(player.physics.vLong / 14, 0, 0.55);
  _coastInp.steer = 0;
  const steps = Math.max(1, Math.ceil(dt / (1 / 120)));
  const h = dt / steps;
  for (let i = 0; i < steps; i++) stepPlayer(h, _coastInp);
  player.sync(dt);
}

function updateDriftEvent(dt) {
  if (!race || race.ev.type !== 'drift' || race.phase !== 'racing') return;
  const p = player.physics;
  const drifting = p.drifting && p.speed > 6.5;
  if (drifting) {
    race.driftStreak += dt;
    race.driftGrace = 1.1;
    race.driftCombo = Math.min(4, 1 + Math.floor(race.driftStreak / 2.4) * 0.5);
    race.driftScore += dt * 200 * (0.55 + p.driftIntensity * 1.3) * race.driftCombo;
  } else if (race.driftGrace > 0) {
    race.driftGrace -= dt;
    if (race.driftGrace <= 0) { race.driftStreak = 0; race.driftCombo = 1; }
  }
}

let smokeTimeAcc = 0;
function spawnPlayerSmoke(dt, surface) {
  const p = player.physics;
  // Only deliberate drifts / handbrake slides produce a tyre plume. Normal
  // grass driving stays clean instead of trailing smoke/dust clouds.
  const drift = (p.drifting || p.handbrake > 0.25) ? p.tireSmoke : 0;
  const strength = clamp(drift * 1.1, 0, 1.2);
  if (strength < 0.12) { smokeTimeAcc = 0; return; }
  smokeTimeAcc += dt;
  const interval = drift > 0.3 ? 0.028 : 0.045;
  const fx = Math.sin(p.yaw), fz = Math.cos(p.yaw);
  const lx = Math.cos(p.yaw), lz = -Math.sin(p.yaw);
  const groundY = terrainHeight(p.x, p.z);
  const offRoad = !!(surface && !surface.onRoad);
  const looseColor = surface && surface.type === 'lavender' ? 0xb9a3e0 : 0xc8ad7e;
  const color = drift > 0.3 ? (offRoad ? looseColor : 0xefe9dd) : looseColor;
  while (smokeTimeAcc > interval) {
    smokeTimeAcc -= interval;
    const side = Math.random() < 0.5 ? -1 : 1;
    const bx = p.x - fx * 1.45 + lx * side * 0.86;
    const bz = p.z - fz * 1.45 + lz * side * 0.86;
    emitSmoke(bx, groundY + 0.22, bz, p.vx - fx * 4 + (Math.random() - 0.5) * 2, p.vz - fz * 4 + (Math.random() - 0.5) * 2, color, Math.min(1, strength));
  }
}

function updateAudio() {
  if (!audio.ready) return;
  const p = player.physics;
  const active = !game.paused && !mapState.open && (game.mode === 'free' || (game.mode === 'event' && race && race.phase !== 'countdown'));
  const offroad = p.surface && p.surface.onRoad === false ? clamp(p.speed / 16, 0, 1) : 0;
  audio.update({
    rpm: p.rpm, throttle: p.throttle, speed: p.speed, screech: p.screech || 0, offroad,
    active, gear: p.gear,
  });
}

function frame(now) {
  requestAnimationFrame(frame);
  if (!game.ready) return;
  let rawDt = (now - lastFrame) / 1000;
  lastFrame = now;
  if (!(rawDt > 0)) rawDt = 1 / 60;
  let dt = Math.min(rawDt, 0.05);
  updateFpsCounter(rawDt);

  updateFrame(dt);
  syncSoftwareCarDetail();
  if (game.mode !== 'menu' && game.mode !== 'loading') {
    if (softwareRenderer) {
      // Each DOM/SVG/canvas HUD repaint competes with the software rasteriser
      // for the same CPU cores; 12 Hz keeps speed/gear/RPM readable while
      // cutting HUD layout+paint work by ~5x.
      hudAcc += dt;
      if (hudAcc >= 1 / 12) { updateHud(hudAcc); hudAcc = 0; }
      miniAcc += dt;
      if (miniAcc >= 0.24) { miniAcc = 0; drawMinimap(); }
    } else {
      updateHud(dt);
      miniAcc += dt;
      if (miniAcc >= 0.09) { miniAcc = 0; drawMinimap(); }
    }
  }
  updateAudio();

  if (mapState.open) {
    mapRedrawAcc += dt;
    if (mapRedrawAcc > 0.45) {
      mapRedrawAcc = 0;
      const p = player.physics;
      const moved = !mapState.lastPx || Math.hypot(p.x - mapState.lastPx, p.z - mapState.lastPz) > 1.5;
      if (moved) { mapState.lastPx = p.x; mapState.lastPz = p.z; drawFullMap(); }
    }
  }

  // Adaptive quality: if the frame rate drops, trade resolution, bloom and
  // shadow detail for responsiveness. Software rasterisers react quickly;
  // GPU hardware only steps down after a sustained slow window.
  if (!game.paused && !document.hidden) {
    perf.frames++; perf.time += rawDt;
    if (softwareRenderer) {
      if (perf.frames >= 4 && perf.time >= 0.6) {
        const fps = perf.frames / Math.max(0.001, perf.time);
        perf.frames = 0; perf.time = 0;
        if (fps < 25 && !perf.low) {
          perf.low = true;
          rendererRef.setPixelRatio(Math.min(rendererRef.getPixelRatio(), 0.44));
          rendererRef.setSize(window.innerWidth, window.innerHeight);
          if (composer) { composer.setPixelRatio(rendererRef.getPixelRatio()); composer.setSize(window.innerWidth, window.innerHeight); }
          rendererRef.shadowMap.enabled = false;
          if (world.sun) world.sun.castShadow = false;
        } else if (fps < 19 && !perf.lower) {
          perf.lower = true;
          rendererRef.setPixelRatio(Math.min(rendererRef.getPixelRatio(), 0.4));
          rendererRef.setSize(window.innerWidth, window.innerHeight);
          if (composer) { composer.setPixelRatio(rendererRef.getPixelRatio()); composer.setSize(window.innerWidth, window.innerHeight); }
        } else if (fps < 13 && !perf.lowest) {
          perf.lowest = true;
          rendererRef.setPixelRatio(Math.min(rendererRef.getPixelRatio(), 0.36));
          rendererRef.setSize(window.innerWidth, window.innerHeight);
          if (composer) { composer.setPixelRatio(rendererRef.getPixelRatio()); composer.setSize(window.innerWidth, window.innerHeight); }
        }
      }
    } else if (perf.frames >= 100) {
      const fps = perf.frames / Math.max(0.001, perf.time);
      perf.frames = 0; perf.time = 0;
      if (fps < 38 && !perf.low) {
        perf.low = true;
        const pr = Math.max(0.8, rendererRef.getPixelRatio() * 0.8);
        rendererRef.setPixelRatio(pr);
        rendererRef.setSize(window.innerWidth, window.innerHeight);
        if (composer) {
          composer.setPixelRatio(pr);
          composer.setSize(window.innerWidth, window.innerHeight);
        }
      } else if (fps < 26 && perf.low && !perf.lower) {
        perf.lower = true;
        if (bloomPass) bloomPass.enabled = false;
        rendererRef.setPixelRatio(Math.max(0.68, rendererRef.getPixelRatio() * 0.85));
        rendererRef.setSize(window.innerWidth, window.innerHeight);
        if (composer) {
          composer.setPixelRatio(rendererRef.getPixelRatio());
          composer.setSize(window.innerWidth, window.innerHeight);
        }
      }
    }
  }

  // Optional post-processing (HDR bloom / motion blur) only runs when one of
  // those effects is actually enabled. With both off we render straight to the
  // canvas, saving two full-screen passes and a HalfFloat render target copy.
  if (afterimagePass && afterimagePass.enabled) {
    const speed = player ? Math.abs(player.physics.speed || 0) : 0;
    afterimagePass.uniforms.damp.value = 0.22 + clamp((speed - 2) / 36, 0, 1) * 0.33;
  }
  if (composerActive && composer && activeCamera && scene) composer.render();
  else if (activeCamera && scene) rendererRef.render(scene, activeCamera);
}
let softwareRenderer = false;
let rendererRef = null;

function startLoops(renderer, scn, camera) {
  rendererRef = renderer;
  activeCamera = camera;
  lastFrame = performance.now();
  // prime HUD values
  updateCarMeta();
  renderGarage();
  updateCredits();
  dom.region.textContent = regionAt(player.physics.x, player.physics.z);
  requestAnimationFrame(frame);

  // First render immediately so the menu shot is warm
  syncSoftwareCarDetail();
  if (composerActive && composer) composer.render();
  else renderer.render(scn, camera);
}

// Kick everything off
boot();
