import { REGIONS, clamp, smoothstep, fbm, heightAt } from './terrain.js';
import { ordinal } from './race.js';

const $ = (id) => document.getElementById(id);
const fmtTime = (t) => {
  if (t == null || !isFinite(t)) return '--:--.-';
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  const d = Math.floor((t * 10) % 10);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${d}`;
};
const fmtInt = (n) => Math.round(n).toLocaleString('en-US');
const wrapAngle = (a) => {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
};

// World-map projection: 4000m world square → 820px square inside a 1300×900 canvas
const MAP_W = 1300, MAP_H = 900, MAP_SCALE = 820 / 4000, MAP_OX = 240, MAP_OY = 40;
const mapX = (x) => MAP_OX + (x + 2000) * MAP_SCALE;
const mapY = (z) => MAP_OY + (z + 2000) * MAP_SCALE;

const COMPASS_FOV = (72 * Math.PI) / 180;

export class GameUI {
  constructor({ roads, events, traps, progress, callbacks = {} }) {
    this.roads = roads;
    this.events = events;
    this.traps = traps;
    this.progress = progress;
    this.cb = callbacks;
    this._cache = {};
    this._regionId = null;
    this._interactKey = '';
    this._countTimer = 0;
    this._hintTimer = 0;
    this.mapModel = null;
    this.selectedId = null;
    this._bind();
    this._buildStatic();
    this.setSaveHint();
    this.syncProfile();
  }

  _bind() {
    const click = (id, fn) => {
      const el = $(id);
      if (!el) return;
      el.addEventListener('click', (e) => {
        this.cb.onClick?.();
        fn(e);
      });
    };
    click('btn-start', () => this.cb.onStart?.());
    click('btn-audio', () => this.cb.onToggleAudio?.());
    click('btn-resume', () => this.cb.onResume?.());
    click('btn-pause-map', () => this.cb.onOpenMap?.());
    click('btn-pause-restart', () => this.cb.onRestartEvent?.());
    click('btn-quit-menu', () => this.cb.onQuit?.());
    click('btn-map-close', () => this.cb.onCloseMap?.());
    click('btn-res-continue', () => this.cb.onResultsContinue?.());
    click('btn-res-retry', () => this.cb.onResultsRetry?.());
    click('btn-res-map', () => this.cb.onResultsMap?.());
    click('btn-minimap-map', () => this.cb.onOpenMap?.());
    click('toggle-music', () => this.cb.onToggleMusic?.());
    click('toggle-sound', () => this.cb.onToggleSound?.());

    document.querySelectorAll('button').forEach((b) => {
      b.addEventListener('pointerenter', () => this.cb.onHover?.());
    });

    const mc = $('worldmap');
    mc.addEventListener('click', (e) => {
      const id = this._mapHit(e);
      if (id) {
        this.cb.onClick?.();
        this.selectMapItem(id);
      }
    });
    mc.addEventListener('mousemove', (e) => {
      mc.style.cursor = this._mapHit(e) ? 'pointer' : 'default';
    });

    // Map list & detail use delegation
    $('map-events-list').addEventListener('click', (e) => {
      const btn = e.target.closest('.map-item');
      if (!btn) return;
      this.cb.onClick?.();
      this.selectMapItem(btn.dataset.id);
    });
    $('map-detail').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn || btn.disabled) return;
      this.cb.onClick?.();
      const item = this._mapItem(this.selectedId);
      this.cb.onMapAction?.(btn.dataset.action, item);
    });
  }

  _buildStatic() {
    // RPM strip
    const strip = $('rpm-strip');
    strip.innerHTML = '';
    for (let i = 0; i < 24; i++) strip.appendChild(document.createElement('i'));
    this.rpmBars = Array.from(strip.children);

    // Speedometer ticks (0 → 330 km/h along a 270° arc)
    const ticks = $('speedo-ticks');
    const NS = 'http://www.w3.org/2000/svg';
    for (let kmh = 0; kmh <= 330; kmh += 10) {
      const deg = -135 + (kmh / 330) * 270;
      const rad = ((deg - 90) * Math.PI) / 180;
      const major = kmh % 30 === 0;
      const r1 = 103, r2 = major ? 114 : 110;
      const line = document.createElementNS(NS, 'line');
      line.setAttribute('x1', (120 + Math.cos(rad) * r1).toFixed(2));
      line.setAttribute('y1', (120 + Math.sin(rad) * r1).toFixed(2));
      line.setAttribute('x2', (120 + Math.cos(rad) * r2).toFixed(2));
      line.setAttribute('y2', (120 + Math.sin(rad) * r2).toFixed(2));
      line.setAttribute('class', kmh >= 300 ? 'red' : major ? 'major' : '');
      ticks.appendChild(line);
    }
    this._rpmOn = -1;
    this._rpmHot = -1;
  }

  // -------------------------------------------------------------------------
  // Boot & profile
  // -------------------------------------------------------------------------
  setBootText(text) {
    const el = $('boot-text');
    if (el) el.textContent = text;
  }

  setSaveHint() {
    const el = $('menu-save-hint');
    if (!el) return;
    const p = this.progress;
    const lvl = this.levelInfo().level;
    if (p.credits !== 12500 || p.xp > 0 || Object.keys(p.events).length) {
      el.textContent = `Festival save · Lv ${lvl} · ${fmtInt(p.credits)} CR`;
    } else {
      el.textContent = 'New festival save';
    }
  }

  levelInfo() {
    const xp = this.progress.xp || 0;
    return { level: 1 + Math.floor(xp / 1000), into: Math.floor(xp % 1000), span: 1000 };
  }

  completedCount() {
    return this.events.filter((ev) => this.progress.events[ev.id]).length;
  }

  isUnlocked(ev) {
    return this.completedCount() >= (ev.unlock || 0);
  }

  syncProfile() {
    const p = this.progress;
    const li = this.levelInfo();
    const set = (id, val) => { const el = $(id); if (el && el.textContent !== val) el.textContent = val; };
    set('credits', fmtInt(p.credits));
    set('map-credits', fmtInt(p.credits));
    set('level', String(li.level));
    set('xp-text', `${fmtInt(li.into)} / ${fmtInt(li.span)} XP`);
    const fill = $('xp-fill');
    if (fill) fill.style.width = `${clamp((li.into / li.span) * 100, 0, 100)}%`;
    const done = this.completedCount();
    set('fp-count', `${done} / ${this.events.length} EVENTS`);
    const fp = $('fp-fill');
    if (fp) fp.style.width = `${(done / this.events.length) * 100}%`;
    const mh = $('menu-save-hint');
    if (mh) {
      mh.textContent = (p.credits !== 12500 || p.xp > 0 || done)
        ? `Festival save · Lv ${li.level} · ${fmtInt(p.credits)} CR`
        : 'New festival save';
    }
  }

  setToggles(music, sound) {
    $('toggle-music')?.classList.toggle('on', !!music);
    $('toggle-sound')?.classList.toggle('on', !!sound);
    const waves = $('audio-waves');
    if (waves) waves.style.opacity = sound ? '1' : '0.12';
    const btn = $('btn-audio');
    if (btn) btn.title = sound ? 'Mute sound' : 'Unmute sound';
  }

  // -------------------------------------------------------------------------
  // HUD visibility & banners
  // -------------------------------------------------------------------------
  showHUD() {
    $('hud')?.classList.remove('hidden');
    $('touch-controls')?.classList.remove('hidden');
    const hint = $('controls-hint');
    if (hint) hint.classList.remove('dim');
    clearTimeout(this._hintTimer);
    this._hintTimer = setTimeout(() => hint?.classList.add('dim'), 14000);
  }

  hideHUD() {
    $('hud')?.classList.add('hidden');
    $('touch-controls')?.classList.add('hidden');
    this.setInteract(null);
    this.hideCountdown();
    $('event-card')?.classList.add('hidden');
    $('drift-meter')?.classList.remove('show');
    clearTimeout(this._hintTimer);
  }

  showIntro(region) {
    const el = $('intro-banner');
    if (!el) return;
    $('intro-region').textContent = region.name;
    $('intro-sub').textContent = region.sub;
    el.classList.add('hidden');
    void el.offsetWidth;
    el.classList.remove('hidden');
    clearTimeout(this._introTimer);
    this._introTimer = setTimeout(() => el.classList.add('hidden'), 3700);
  }

  showCountdown(label, isGo = false) {
    const el = $('countdown');
    if (!el) return;
    clearTimeout(this._countTimer);
    el.classList.add('hidden');
    el.textContent = label;
    el.classList.toggle('go', isGo);
    void el.offsetWidth;
    el.style.animation = 'none';
    void el.offsetWidth;
    el.style.animation = '';
    el.classList.remove('hidden');
    this._countTimer = setTimeout(() => el.classList.add('hidden'), isGo ? 1200 : 950);
  }

  hideCountdown() {
    clearTimeout(this._countTimer);
    $('countdown')?.classList.add('hidden');
  }

  showCheckpoint(html) {
    const el = $('checkpoint-banner');
    if (!el) return;
    el.classList.add('hidden');
    el.innerHTML = html;
    void el.offsetWidth;
    el.style.animation = 'none';
    void el.offsetWidth;
    el.style.animation = '';
    el.classList.remove('hidden');
    clearTimeout(this._cpTimer);
    this._cpTimer = setTimeout(() => el.classList.add('hidden'), 2100);
  }

  showRespawn(text = 'Returning to the road…') {
    const el = $('respawn-hint');
    if (!el) return;
    el.textContent = text;
    el.classList.remove('hidden');
    clearTimeout(this._respawnTimer);
    this._respawnTimer = setTimeout(() => el.classList.add('hidden'), 1500);
  }

  setInteract(kind, label = '') {
    const el = $('interact-prompt');
    if (!el) return;
    const key = kind ? `${kind}|${label}` : '';
    if (key === this._interactKey) return;
    this._interactKey = key;
    if (!kind) { el.classList.add('hidden'); return; }
    $('prompt-kind').textContent = kind;
    $('prompt-label').textContent = label;
    el.classList.add('hidden');
    void el.offsetWidth;
    el.classList.remove('hidden');
  }

  setEventCardVisible(visible) {
    $('event-card')?.classList.toggle('hidden', !visible);
  }

  // -------------------------------------------------------------------------
  // Toasts & skill feed
  // -------------------------------------------------------------------------
  toast(html, opts = {}) {
    const root = $('toasts');
    if (!root) return;
    const el = document.createElement('div');
    el.className = `toast ${opts.cls || ''}`;
    el.innerHTML = `<span class="t-ico">${opts.icon || '★'}</span><div>${html}</div>`;
    root.appendChild(el);
    while (root.children.length > 3) root.firstElementChild.remove();
    setTimeout(() => {
      el.classList.add('leaving');
      setTimeout(() => el.remove(), 420);
    }, opts.duration || 3200);
  }

  skill(label, sub) {
    const root = $('skills-feed');
    if (!root) return;
    const el = document.createElement('div');
    el.className = 'skill-chip';
    el.innerHTML = `<small>${sub}</small>${label}`;
    root.appendChild(el);
    while (root.children.length > 4) root.firstElementChild.remove();
    setTimeout(() => {
      el.classList.add('leaving');
      setTimeout(() => el.remove(), 420);
    }, 2400);
  }

  // -------------------------------------------------------------------------
  // Per-frame HUD: speedometer, RPM, location, drift, event card
  // -------------------------------------------------------------------------
  updateHUD(car, race, region) {
    const c = this._cache;
    const kmh = Math.max(0, car.speedKmh);
    const speed = String(Math.round(kmh));
    if (c.speed !== speed) { c.speed = speed; $('speed-num').textContent = speed; }
    const pct = clamp(kmh / 330, 0, 1);
    const arc = $('speed-arc');
    arc.setAttribute('stroke-dasharray', `${(pct * 100).toFixed(1)} 100`);
    const needle = $('speed-needle');
    needle.setAttribute('transform', `rotate(${(-135 + pct * 270).toFixed(1)} 120 120)`);
    const gear = String(car.gear || 1);
    if (c.gear !== gear) { c.gear = gear; $('gear-num').textContent = gear; }

    // RPM strip
    const rpmOn = Math.round(clamp(car.rpm, 0, 1) * this.rpmBars.length);
    if (rpmOn !== this._rpmOn || car.rpm !== c.rpm) {
      c.rpm = car.rpm;
      this._rpmOn = rpmOn;
      const hot = Math.max(0, rpmOn - 20);
      for (let i = 0; i < this.rpmBars.length; i++) {
        const b = this.rpmBars[i];
        b.className = i < rpmOn ? (i >= hot ? 'on hot' : 'on') : '';
      }
    }

    // Location card
    if (region && region.id !== this._regionId) {
      this._regionId = region.id;
      $('loc-region').textContent = `${region.name} · FRANCE`;
      $('loc-name').textContent = region.sub;
    }

    // Event card
    if (race && race.active) {
      const ev = race.event;
      this.setEventCardVisible(true);
      const card = $('event-card');
      card.style.setProperty('--event-color', ev.color);
      if (c.eventId !== ev.id) {
        c.eventId = ev.id;
        $('event-type').textContent = ev.typeLabel;
        $('event-name').textContent = ev.name;
      }
      const pos = `P${race.position} / ${race.rivals.length + 1}`;
      if (c.eventPos !== pos) { c.eventPos = pos; $('event-pos').textContent = pos; }
      const totalCp = ev.checkpoints.length;
      const cpNow = Math.min(totalCp, race.nextCp + 1);
      const cpText = `${String(cpNow).padStart(2, '0')} / ${String(totalCp).padStart(2, '0')}`;
      if (c.eventCp !== cpText) { c.eventCp = cpText; $('event-cp').textContent = cpText; }
      const tText = fmtTime(race.time);
      if (c.eventTime !== tText) { c.eventTime = tText; $('event-time').textContent = tText; }
      const best = this.progress.events[ev.id]?.best;
      const bText = best != null ? fmtTime(best) : '--:--.-';
      if (c.eventBest !== bText) { c.eventBest = bText; $('event-best').textContent = bText; }
      const prog = clamp(race.playerProgress / ev.length, 0, 1);
      $('event-progress-fill').style.width = `${(prog * 100).toFixed(1)}%`;
    } else if (c.eventId) {
      c.eventId = null;
      this.setEventCardVisible(false);
    }
    this._updateDrift(car, race);
  }

  _updateDrift(car, race) {
    const meter = $('drift-meter');
    if (!meter) return;
    const active = car.speedKmh > 32 && (car.drift > 0.2 || (car.handbrake && Math.abs(car.forwardSpeed) > 6));
    meter.classList.toggle('show', !!active);
    if (active) {
      const score = Math.round(car.driftChain || 0);
      const s = fmtInt(score);
      if (this._cache.driftScore !== s) { this._cache.driftScore = s; $('drift-score').textContent = s; }
      const mult = `x${(car.driftMult || 1).toFixed(1)}`;
      if (this._cache.driftMult !== mult) { this._cache.driftMult = mult; $('drift-mult').textContent = mult; }
      const angle = `${Math.round(Math.abs(car.slipAngle || Math.atan2(car.lateralSpeed || 0, Math.max(2, Math.abs(car.forwardSpeed || 0)))) * 57.3)}°`;
      if (this._cache.driftAngle !== angle) { this._cache.driftAngle = angle; $('drift-angle').textContent = angle; }
      $('drift-fill').style.width = `${clamp((car.driftChain || 0) / 12, 0, 100)}%`;
    }
  }

  // -------------------------------------------------------------------------
  // Compass
  // -------------------------------------------------------------------------
  drawCompass(car, targets = []) {
    const cv = $('compass');
    if (!cv) return;
    const ctx = cv.getContext('2d');
    const W = cv.width, H = cv.height, cx = W / 2;
    ctx.clearRect(0, 0, W, H);
    const heading = wrapAngle(Math.PI - car.yaw);

    // glass bar
    const grad = ctx.createLinearGradient(0, 0, W, 0);
    grad.addColorStop(0, 'rgba(7,11,22,0)');
    grad.addColorStop(0.18, 'rgba(7,11,22,0.42)');
    grad.addColorStop(0.5, 'rgba(7,11,22,0.66)');
    grad.addColorStop(0.82, 'rgba(7,11,22,0.42)');
    grad.addColorStop(1, 'rgba(7,11,22,0)');
    ctx.fillStyle = grad;
    roundRect(ctx, 10, 18, W - 20, 40, 20);
    ctx.fill();

    const cardinal = { 0: 'N', 90: 'E', 180: 'S', 270: 'W' };
    const inter = { 45: 'NE', 135: 'SE', 225: 'SO', 315: 'NO' };
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let deg = 0; deg < 360; deg += 15) {
      const delta = wrapAngle((deg * Math.PI) / 180 - heading);
      if (Math.abs(delta) > COMPASS_FOV) continue;
      const x = cx + (delta / COMPASS_FOV) * 250;
      const fade = 1 - Math.pow(Math.abs(delta) / COMPASS_FOV, 2.2);
      const isCardinal = deg % 90 === 0;
      const isInter = deg % 45 === 0;
      ctx.globalAlpha = fade;
      if (isCardinal) {
        ctx.strokeStyle = deg === 0 ? '#ffd166' : 'rgba(255,255,255,0.9)';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(x, 22); ctx.lineTo(x, 33); ctx.stroke();
        ctx.fillStyle = deg === 0 ? '#ffd166' : '#ffffff';
        ctx.font = '700 22px "Barlow Condensed", sans-serif';
        ctx.fillText(cardinal[deg], x, 47);
      } else if (isInter) {
        ctx.strokeStyle = 'rgba(255,255,255,0.65)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x, 23); ctx.lineTo(x, 31); ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.82)';
        ctx.font = '600 13px "Manrope", sans-serif';
        ctx.fillText(inter[deg], x, 46);
      } else {
        ctx.strokeStyle = 'rgba(255,255,255,0.42)';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(x, 23); ctx.lineTo(x, 29); ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.46)';
        ctx.font = '600 10px "Manrope", sans-serif';
        ctx.fillText(String(deg), x, 47);
      }
    }
    ctx.globalAlpha = 1;

    // Targets on the ribbon
    for (const t of targets) {
      const dx = t.x - car.x, dz = t.z - car.z;
      const bearing = Math.atan2(dx, -dz);
      let delta = wrapAngle(bearing - heading);
      const clamped = Math.abs(delta) > COMPASS_FOV;
      if (clamped && !t.always) continue;
      if (clamped) delta = Math.sign(delta) * COMPASS_FOV;
      const x = cx + (delta / COMPASS_FOV) * 250;
      ctx.save();
      ctx.translate(x, 63);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = t.color || '#ffd166';
      ctx.shadowColor = t.color || '#ffd166';
      ctx.shadowBlur = 10;
      const s = t.primary ? 6 : 4;
      ctx.fillRect(-s, -s, s * 2, s * 2);
      ctx.restore();
      if (t.label && t.primary) {
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        ctx.font = '700 11px "Manrope", sans-serif';
        ctx.textAlign = 'center';
        const dist = Math.hypot(dx, dz);
        const txt = dist > 950 ? `${(dist / 1000).toFixed(1)}km` : `${Math.round(dist)}m`;
        const lx = clamp(x, 50, W - 50);
        ctx.fillText(txt, lx, 70);
      }
    }

    // Centre pointer
    ctx.fillStyle = '#ffd166';
    ctx.beginPath();
    ctx.moveTo(cx, 12); ctx.lineTo(cx + 7, 0); ctx.lineTo(cx - 7, 0); ctx.closePath();
    ctx.fill();
  }

  // -------------------------------------------------------------------------
  // Minimap (north-up, rotating player arrow)
  // -------------------------------------------------------------------------
  drawMinimap(car, { race = null, event = null } = {}) {
    const cv = $('minimap');
    if (!cv) return;
    const ctx = cv.getContext('2d');
    const S = 1.25, cx = 230, cy = 230, R = 222, wpx = 230;
    ctx.clearRect(0, 0, 460, 460);
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
    const bg = ctx.createRadialGradient(cx, cy - 60, 20, cx, cy, R);
    bg.addColorStop(0, '#152a47'); bg.addColorStop(1, '#081120');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, 460, 460);

    // range rings
    ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1.5;
    for (const r of [70, 140, 205]) { ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke(); }

    const toX = (x) => cx + (x - car.x) * S;
    const toY = (z) => cy + (z - car.z) * S;

    // Roads
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const road of this.roads.list) {
      const samples = road.samples;
      const step = samples.length > 1000 ? 5 : 3;
      ctx.beginPath();
      let drawing = false;
      for (let i = 0; i < samples.length; i += step) {
        const p = samples[i];
        if (Math.abs(p.x - car.x) > 420 || Math.abs(p.z - car.z) > 420) { drawing = false; continue; }
        if (!drawing) { ctx.moveTo(toX(p.x), toY(p.z)); drawing = true; }
        else ctx.lineTo(toX(p.x), toY(p.z));
      }
      if (road.closed) ctx.closePath();
      ctx.strokeStyle = 'rgba(125,155,215,0.30)'; ctx.lineWidth = 11; ctx.stroke();
      ctx.strokeStyle = 'rgba(236,242,252,0.78)'; ctx.lineWidth = 5.5; ctx.stroke();
      ctx.strokeStyle = 'rgba(18,26,44,0.85)'; ctx.lineWidth = 1; ctx.stroke();
    }

    // Active race route
    if (race && race.active && race.event) {
      const ev = race.event;
      ctx.save();
      ctx.strokeStyle = ev.color; ctx.globalAlpha = 0.85; ctx.lineWidth = 3; ctx.setLineDash([8, 7]);
      ctx.beginPath();
      const total = ev.route.length - 1;
      const startIdx = Math.floor(clamp(race.playerProgress / ev.length, 0, 1) * total);
      for (let i = startIdx; i <= total; i++) {
        const [x, z] = ev.route[i];
        if (i === startIdx) ctx.moveTo(toX(x), toY(z)); else ctx.lineTo(toX(x), toY(z));
      }
      ctx.stroke();
      ctx.restore();
    }

    // Event & trap markers
    for (const ev of this.events) {
      const active = event && event.id === ev.id;
      if (active) continue;
      const mx = toX(ev.markerPos.x), my = toY(ev.markerPos.z);
      const dx = mx - cx, dy = my - cy;
      if (dx * dx + dy * dy > (R - 16) * (R - 16)) continue;
      const done = !!this.progress.events[ev.id];
      const locked = !this.isUnlocked(ev);
      ctx.save();
      ctx.translate(mx, my); ctx.rotate(Math.PI / 4);
      ctx.fillStyle = locked ? 'rgba(150,160,180,0.6)' : ev.color;
      ctx.strokeStyle = 'rgba(8,12,22,0.9)'; ctx.lineWidth = 2.5;
      ctx.fillRect(-6.5, -6.5, 13, 13); ctx.strokeRect(-6.5, -6.5, 13, 13);
      if (done) { ctx.fillStyle = '#0b1220'; ctx.fillRect(-2.5, -2.5, 5, 5); }
      ctx.restore();
    }
    for (const trap of this.traps) {
      const mx = toX(trap.markerPos.x), my = toY(trap.markerPos.z);
      const dx = mx - cx, dy = my - cy;
      if (dx * dx + dy * dy > (R - 14) * (R - 14)) continue;
      const done = !!this.progress.traps[trap.id];
      ctx.fillStyle = done ? 'rgba(99,230,176,0.55)' : '#63e6b0';
      ctx.strokeStyle = 'rgba(8,12,22,0.9)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(mx, my, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    // Next checkpoint & guide line
    const cp = race && race.active && race.phase !== 'finished' ? race.currentCheckpoint() : null;
    if (cp) {
      let dx = (cp.x - car.x) * S, dy = (cp.z - car.z) * S;
      const d = Math.hypot(dx, dy);
      const maxR = R - 26;
      ctx.save();
      ctx.setLineDash([7, 6]);
      ctx.strokeStyle = cp.isFinish ? 'rgba(124,240,192,0.8)' : 'rgba(255,209,102,0.8)';
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx, cy);
      const t = d > maxR ? maxR / d : 1;
      ctx.lineTo(cx + dx * t, cy + dy * t); ctx.stroke();
      ctx.restore();
      const gx = cx + dx * t, gy = cy + dy * t;
      ctx.save();
      ctx.translate(gx, gy); ctx.rotate(Math.PI / 4);
      ctx.fillStyle = cp.isFinish ? '#7cf0c0' : '#ffd166';
      ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 12;
      ctx.fillRect(-7, -7, 14, 14);
      ctx.restore();
    }

    // Rivals
    if (race && race.active) {
      for (const r of race.rivals) {
        const rx = toX(r.x), ry = toY(r.z);
        if (Math.hypot(rx - cx, ry - cy) > R - 6) continue;
        ctx.fillStyle = r.color; ctx.strokeStyle = '#08101d'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(rx, ry, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
    }

    // Player arrow
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(Math.PI - car.yaw);
    ctx.shadowColor = 'rgba(60,130,255,0.85)'; ctx.shadowBlur = 14;
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#1b4fd6'; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, -14); ctx.lineTo(9, 10); ctx.lineTo(0, 5); ctx.lineTo(-9, 10); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();

    // Edge fade
    const edge = ctx.createRadialGradient(cx, cy, R - 48, cx, cy, R);
    edge.addColorStop(0, 'rgba(5,9,18,0)'); edge.addColorStop(1, 'rgba(5,9,18,0.72)');
    ctx.fillStyle = edge; ctx.fillRect(0, 0, 460, 460);
    ctx.restore();
  }

  // -------------------------------------------------------------------------
  // World map overlay
  // -------------------------------------------------------------------------
  openMap(model) {
    this.mapModel = model;
    $('map-screen').classList.remove('hidden');
    // choose default selection
    if (!this.selectedId || !this._mapItem(this.selectedId)) {
      const evs = this.events.filter((e) => !this.progress.events[e.id]);
      this.selectedId = (evs[0] || this.events[0]).id;
    }
    this._renderMapList();
    this._renderMapDetail();
    this._drawWorldMap();
    $('map-credits').textContent = fmtInt(this.progress.credits);
    const r = REGIONS[model.regionId] || REGIONS.provence;
    $('map-coords').textContent = `${r.name} · ${Math.round(model.playerPos.x)} / ${Math.round(model.playerPos.z)}`;
  }

  closeMap() {
    $('map-screen').classList.add('hidden');
    this.mapModel = null;
  }

  _mapItem(id) {
    return this.events.find((e) => e.id === id) || this.traps.find((t) => t.id === id) || null;
  }

  _isTrap(item) { return this.traps.includes(item); }

  selectMapItem(id) {
    if (!this._mapItem(id)) return;
    this.selectedId = id;
    this._renderMapList();
    this._renderMapDetail();
    this._drawWorldMap();
  }

  _renderMapList() {
    const root = $('map-events-list');
    const doneCount = this.completedCount();
    let html = '';
    let n = 0;
    for (const ev of this.events) {
      n++;
      const done = this.progress.events[ev.id];
      const locked = doneCount < (ev.unlock || 0);
      const tag = done ? 'DONE' : locked ? 'LOCKED' : ev.typeLabel;
      html += `<button class="map-item ${this.selectedId === ev.id ? 'active' : ''}" data-id="${ev.id}" style="--accent:${ev.color}">
        <span class="num">${String(n).padStart(2, '0')}</span>
        <span class="mi-body"><strong>${ev.name}</strong><small>${REGIONS[ev.region].name} · ${ev.lengthKm.toFixed(1)} km · ${ev.rivals} rivals</small></span>
        <span class="mi-tag ${done ? 'done' : ''}">${tag}</span>
      </button>`;
    }
    let tn = 0;
    for (const trap of this.traps) {
      tn++;
      const best = this.progress.traps[trap.id]?.best;
      html += `<button class="map-item ${this.selectedId === trap.id ? 'active' : ''}" data-id="${trap.id}" style="--accent:${trap.color}">
        <span class="num">T${tn}</span>
        <span class="mi-body"><strong>${trap.name}</strong><small>SPEED TRAP · ${REGIONS[trap.region].name}</small></span>
        <span class="mi-tag ${best ? 'done' : ''}">${best ? `${best} KM/H` : 'TRAP'}</span>
      </button>`;
    }
    root.innerHTML = html;
  }

  _renderMapDetail() {
    const root = $('map-detail');
    const item = this._mapItem(this.selectedId);
    if (!item) { root.innerHTML = ''; return; }
    const inRace = !!this.mapModel?.activeRace;
    const region = REGIONS[item.region];
    if (this._isTrap(item)) {
      const best = this.progress.traps[item.id]?.best;
      root.innerHTML = `
        <div class="eyebrow">SPEED TRAP · ${region.name}</div>
        <h3>${item.name}</h3>
        <p>Flash past the trap at full throttle. Beat your personal best to earn extra credits and XP.</p>
        <div class="md-stats">
          <div><small>PERSONAL BEST</small><b>${best ? `${best} KM/H` : '--'}</b></div>
          <div><small>REWARD</small><b>${fmtInt(item.rewardCR)} CR</b></div>
        </div>
        <div class="md-actions">
          <button class="btn-primary" data-action="travel" ${inRace ? 'disabled' : ''}>Fast Travel</button>
        </div>`;
    } else {
      const rec = this.progress.events[item.id];
      const locked = this.completedCount() < (item.unlock || 0);
      const need = item.unlock || 0;
      root.innerHTML = `
        <div class="eyebrow">${item.typeLabel} · ${region.name}</div>
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <div class="md-stats">
          <div><small>DISTANCE</small><b>${item.lengthKm.toFixed(1)} KM</b></div>
          <div><small>RIVALS</small><b>${item.rivals}</b></div>
          <div><small>BEST TIME</small><b>${rec ? fmtTime(rec.best) : '--:--.-'}</b></div>
          <div><small>REWARD</small><b>${fmtInt(item.rewardCR)} CR</b></div>
        </div>
        <div class="md-actions">
          <button class="btn-primary" data-action="start" ${locked || inRace ? 'disabled' : ''}>${locked ? `Locked · ${need} events` : 'Start Event'}</button>
          <button class="btn-ghost" data-action="travel" ${inRace ? 'disabled' : ''}>Fast Travel</button>
        </div>`;
    }
  }

  _drawWorldMap() {
    const cv = $('worldmap');
    if (!cv || !this.mapModel) return;
    const ctx = cv.getContext('2d');
    const W = cv.width, H = cv.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#07111f'; ctx.fillRect(0, 0, W, H);

    // ---- Topography raster ----
    const cell = 16;
    for (let py = MAP_OY; py < MAP_OY + 820; py += cell) {
      for (let px = MAP_OX; px < MAP_OX + 820; px += cell) {
        const wx = ((px + cell / 2 - MAP_OX) / MAP_SCALE) - 2000;
        const wz = ((py + cell / 2 - MAP_OY) / MAP_SCALE) - 2000;
        const h = heightAt(wx, wz);
        let col;
        if (h < -0.1) {
          const t = clamp((-h) / 12, 0, 1);
          col = `rgb(${Math.round(26 - t * 14)},${Math.round(74 - t * 34)},${Math.round(112 - t * 38)})`;
        } else if (h < 1.4 && wx > 430) {
          col = '#d2b987';
        } else {
          const n = fbm(wx * 0.003 + 4.1, wz * 0.003 + 8.7, 2);
          const dry = smoothstep(0.45, 0.72, n);
          let r = 78 + dry * 48, g = 104 + dry * 26, b = 66 + dry * 6;
          const rock = smoothstep(38, 105, h);
          r = r * (1 - rock) + 128 * rock; g = g * (1 - rock) + 118 * rock; b = b * (1 - rock) + 108 * rock;
          const snow = smoothstep(105, 155, h);
          r = r * (1 - snow) + 236 * snow; g = g * (1 - snow) + 240 * snow; b = b * (1 - snow) + 246 * snow;
          col = `rgb(${Math.round(r)},${Math.round(g)},${Math.round(b)})`;
        }
        ctx.fillStyle = col;
        ctx.fillRect(px, py, cell + 1, cell + 1);
      }
    }

    // subtle map grid
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.055)'; ctx.lineWidth = 1;
    for (let gx = MAP_OX; gx <= MAP_OX + 820; gx += 82) { ctx.beginPath(); ctx.moveTo(gx, MAP_OY); ctx.lineTo(gx, MAP_OY + 820); ctx.stroke(); }
    for (let gy = MAP_OY; gy <= MAP_OY + 820; gy += 82) { ctx.beginPath(); ctx.moveTo(MAP_OX, gy); ctx.lineTo(MAP_OX + 820, gy); ctx.stroke(); }
    ctx.restore();

    // border frame
    ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 2; ctx.strokeRect(MAP_OX, MAP_OY, 820, 820);

    // ---- Region labels ----
    const labels = [
      ['PROVENCE', 110, 720, '#ffffff'],
      ['ALPES', 1160, -1080, '#d7ebff'],
      ['PARIS', -1000, -700, '#ffe4b0'],
      ['VAL DE LOIRE', -830, 210, '#ffd4ae'],
      ["CÔTE D'AZUR", 1150, 1060, '#c9f6f8'],
    ];
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (const [txt, wx, wz, col] of labels) {
      const x = mapX(wx), y = mapY(wz);
      ctx.save();
      ctx.font = 'italic 800 27px "Barlow Condensed", sans-serif';
      ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(6,12,24,0.62)';
      ctx.strokeText(txt, x, y);
      ctx.fillStyle = col; ctx.globalAlpha = 0.82;
      ctx.fillText(txt, x, y);
      ctx.restore();
    }

    // ---- Roads ----
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const road of this.roads.list) {
      const s = road.samples;
      ctx.beginPath();
      for (let i = 0; i < s.length; i += 3) {
        const x = mapX(s[i].x), y = mapY(s[i].z);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      if (road.closed) ctx.closePath();
      ctx.strokeStyle = 'rgba(10,16,28,0.65)'; ctx.lineWidth = 7; ctx.stroke();
      ctx.strokeStyle = 'rgba(246,238,218,0.9)'; ctx.lineWidth = 3; ctx.stroke();
    }

    // ---- Selected route highlight ----
    const sel = this._mapItem(this.selectedId);
    if (sel && !this._isTrap(sel)) {
      ctx.save();
      ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      ctx.beginPath();
      sel.route.forEach(([x, z], i) => { const px = mapX(x), py = mapY(z); if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); });
      ctx.strokeStyle = 'rgba(6,10,20,0.7)'; ctx.lineWidth = 9; ctx.stroke();
      ctx.strokeStyle = sel.color; ctx.lineWidth = 5; ctx.stroke();
      ctx.setLineDash([10, 9]);
      ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 2; ctx.stroke();
      ctx.restore();
    }

    // ---- Traps ----
    for (const trap of this.traps) {
      const x = mapX(trap.markerPos.x), y = mapY(trap.markerPos.z);
      ctx.save();
      ctx.translate(x, y); ctx.rotate(Math.PI / 4);
      const selected = this.selectedId === trap.id;
      ctx.fillStyle = '#63e6b0'; ctx.strokeStyle = selected ? '#ffffff' : '#07111f'; ctx.lineWidth = selected ? 4 : 3;
      ctx.fillRect(-8, -8, 16, 16); ctx.strokeRect(-8, -8, 16, 16);
      ctx.restore();
    }

    // ---- Events ----
    let n = 0;
    for (const ev of this.events) {
      n++;
      const x = mapX(ev.startPos.x), y = mapY(ev.startPos.z);
      const done = !!this.progress.events[ev.id];
      const locked = this.completedCount() < (ev.unlock || 0);
      const selected = this.selectedId === ev.id;
      const pulse = selected ? 1 + Math.sin(performance.now() / 180) * 0.12 : 1;
      if (selected) {
        ctx.beginPath(); ctx.arc(x, y, 25 * pulse, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fill();
        ctx.strokeStyle = ev.color; ctx.lineWidth = 2.5; ctx.stroke();
      }
      ctx.beginPath(); ctx.arc(x, y, 13, 0, Math.PI * 2);
      ctx.fillStyle = locked ? 'rgba(120,132,150,0.9)' : ev.color;
      ctx.fill();
      ctx.strokeStyle = 'rgba(6,11,22,0.92)'; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = locked ? '#dfe6f2' : '#0b1322';
      ctx.font = '800 15px "Barlow Condensed", sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(done ? '✓' : String(n), x, y + 1);
    }

    // ---- Player marker ----
    const pp = this.mapModel.playerPos;
    const px = mapX(pp.x), py = mapY(pp.z);
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(Math.PI - (this.mapModel.playerYaw || 0));
    ctx.shadowColor = 'rgba(70,140,255,0.9)'; ctx.shadowBlur = 16;
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#1b4fd6'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(0, -15); ctx.lineTo(10, 11); ctx.lineTo(0, 6); ctx.lineTo(-10, 11); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();
    ctx.beginPath(); ctx.arc(px, py, 22, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(110,170,255,0.5)'; ctx.lineWidth = 2; ctx.stroke();

    // ---- Side decoration (left/right gutters) ----
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = 'rgba(236,242,252,0.5)';
    ctx.font = '700 12px "Manrope", sans-serif';
    ctx.fillText('DRIVING HORIZONS', 34, 78);
    ctx.fillStyle = '#ffd166';
    ctx.font = 'italic 800 46px "Barlow Condensed", sans-serif';
    ctx.fillText('FRANCE', 32, 128);
    ctx.fillStyle = 'rgba(236,242,252,0.55)';
    ctx.font = '600 13px "Manrope", sans-serif';
    const done = this.completedCount();
    ctx.fillText(`${done} / ${this.events.length} events complete`, 34, 156);
    ctx.fillText('Fast travel is free.', 34, 178);
    ctx.fillText('Discover stunts and', 34, 200);
    ctx.fillText('races across five regions.', 34, 222);

    ctx.textAlign = 'right';
    ctx.fillText('HAUTES-ALPES', W - 34, 78);
    ctx.fillText('MÉDITERRANÉE', W - 34, 98);
    ctx.fillText('VAL DE LOIRE', W - 34, 118);
    ctx.fillStyle = 'rgba(236,242,252,0.35)';
    ctx.fillText('4000 m × 4000 m', W - 34, H - 44);
    ctx.fillText('N ↑', W - 34, H - 64);
  }

  _mapHit(e) {
    const cv = $('worldmap');
    if (!cv || !this.mapModel) return null;
    const rect = cv.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * cv.width;
    const y = ((e.clientY - rect.top) / rect.height) * cv.height;
    let best = null, bd = 30;
    for (const ev of this.events) {
      const d = Math.hypot(x - mapX(ev.startPos.x), y - mapY(ev.startPos.z));
      if (d < bd) { bd = d; best = ev.id; }
    }
    for (const t of this.traps) {
      const d = Math.hypot(x - mapX(t.markerPos.x), y - mapY(t.markerPos.z));
      if (d < bd) { bd = d; best = t.id; }
    }
    return best;
  }

  // -------------------------------------------------------------------------
  // Pause & results
  // -------------------------------------------------------------------------
  showPause(raceActive) {
    $('pause-screen').classList.remove('hidden');
    $('btn-pause-restart').classList.toggle('hidden', !raceActive);
  }

  hidePause() {
    $('pause-screen').classList.add('hidden');
  }

  showResults(result, prevBest) {
    const ev = result.event;
    const region = REGIONS[ev.region];
    const best = this.progress.events[ev.id]?.best ?? result.time;
    $('res-eyebrow').textContent = `${ev.typeLabel} COMPLETE · ${region.name}${result.isBest ? ' · NEW BEST' : ''}`;
    $('res-title').textContent = ev.name;
    $('res-sub').textContent = `${region.name} · ${ev.lengthKm.toFixed(1)} km · ${ev.rivals} rivals`;
    $('res-place').textContent = ordinal(result.place).toUpperCase();
    $('res-time').textContent = fmtTime(result.time);
    $('res-best').textContent = fmtTime(best);
    $('res-top').innerHTML = `${result.topSpeed} <em>km/h</em>`;
    $('res-podium').textContent = `${result.place} / ${result.totalRacers}`;
    $('res-table').innerHTML = result.rows.map((r, i) => `
      <div class="res-row ${r.me ? 'me' : ''}">
        <span class="pos">${i + 1}</span>
        <span class="who"><i style="background:${r.color}"></i>${r.name}${r.me ? ' <small style="opacity:.55;font-weight:700">· VENTOUX GT</small>' : ''}</span>
        <span class="rt">${fmtTime(r.time)}${r.est ? '+' : ''}</span>
      </div>`).join('');
    $('res-cr').textContent = `+ ${fmtInt(result.credits)} CR`;
    $('res-xp').textContent = `+ ${fmtInt(result.xp)} XP`;
    $('res-stars').textContent = '★'.repeat(result.stars) + '☆'.repeat(3 - result.stars);
    $('results-screen').classList.remove('hidden');
  }

  hideResults() {
    $('results-screen').classList.add('hidden');
  }

  static fmtTime(t) { return fmtTime(t); }
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
