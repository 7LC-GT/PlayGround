import * as THREE from 'three';
import { EVENTS } from './config.js';
import { terrainHeight } from './terrain.js';
import * as TX from './textures.js';

function makeBeamTexture() {
  return TX.makeCanvasTexture(32, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, h, 0, 0);
    g.addColorStop(0, 'rgba(255,255,255,0.95)');
    g.addColorStop(0.22, 'rgba(255,255,255,0.5)');
    g.addColorStop(0.65, 'rgba(255,255,255,0.14)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    // soft vertical striations
    for (let i = 0; i < 10; i++) {
      ctx.fillStyle = 'rgba(0,0,0,0.08)';
      ctx.fillRect(i * 4 + 1, 0, 1, h);
    }
  }, { srgb: false });
}

function makeLabelTexture(event) {
  return TX.makeCanvasTexture(1024, 256, (ctx, w, h) => {
    // rounded panel
    const r = 36;
    ctx.beginPath();
    ctx.moveTo(r + 8, 18); ctx.lineTo(w - r - 8, 18);
    ctx.quadraticCurveTo(w - 8, 18, w - 8, 18 + r);
    ctx.lineTo(w - 8, h - 18 - r); ctx.quadraticCurveTo(w - 8, h - 18, w - r - 8, h - 18);
    ctx.lineTo(r + 8, h - 18); ctx.quadraticCurveTo(8, h - 18, 8, h - 18 - r);
    ctx.lineTo(8, 18 + r); ctx.quadraticCurveTo(8, 18, r + 8, 18); ctx.closePath();
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, 'rgba(8,14,28,0.94)'); bg.addColorStop(1, 'rgba(14,22,40,0.88)');
    ctx.fillStyle = bg; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 3; ctx.stroke();
    // accent bar
    ctx.fillStyle = event.accent; ctx.fillRect(30, 36, 16, h - 72);
    // tag
    ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    ctx.font = `800 34px ${TX.FONT_UI}`;
    ctx.fillStyle = event.accent;
    try { ctx.letterSpacing = '5px'; } catch (e) {}
    ctx.fillText(event.tag, 72, 78);
    // name
    ctx.font = `400 100px ${TX.FONT_DISPLAY}`;
    ctx.fillStyle = '#ffffff';
    try { ctx.letterSpacing = '2px'; } catch (e) {}
    ctx.fillText(event.name.toUpperCase(), 68, 152);
    // prompt
    ctx.font = `700 30px ${TX.FONT_UI}`;
    ctx.fillStyle = 'rgba(255,255,255,0.62)';
    try { ctx.letterSpacing = '2px'; } catch (e) {}
    ctx.fillText('DRIVE IN  ·  PRESS  E', 72, 214);
    // keycap E
    ctx.fillStyle = event.accent; ctx.beginPath(); ctx.roundRect(w - 170, 48, 110, 110, 22); ctx.fill();
    ctx.fillStyle = '#0a1020'; ctx.font = `800 78px ${TX.FONT_UI}`; ctx.textAlign = 'center';
    ctx.fillText('E', w - 115, 106);
  });
}

function makeHaloTexture() {
  return TX.makeCanvasTexture(256, 256, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, w / 2);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(0.62, 'rgba(255,255,255,0)');
    g.addColorStop(0.78, 'rgba(255,255,255,0.75)');
    g.addColorStop(0.86, 'rgba(255,255,255,0.2)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  }, { srgb: false });
}

export function buildEventMarkers(world) {
  world.eventMarkers = {};
  const beamTex = makeBeamTexture();
  const haloTex = makeHaloTexture();
  for (const ev of EVENTS) {
    const info = world.nearestOnRoute(ev.route, ev.startAnchor[0], ev.startAnchor[1]);
    const route = world.routes[ev.route];
    const p = route.points[info.idx];
    const heading = Math.atan2(route.tx[info.idx], route.tz[info.idx]);
    const y = terrainHeight(p.x, p.z);
    world.eventStartInfo = world.eventStartInfo || {};
    world.eventStartInfo[ev.id] = { x: p.x, z: p.z, y, heading, idx: info.idx, cum: info.cum };

    const group = new THREE.Group();
    group.userData.dynamic = true;
    group.position.set(p.x, y + 0.08, p.z);
    const color = new THREE.Color(ev.accent);
    // light beam
    const beamMat = new THREE.MeshBasicMaterial({
      map: beamTex, color: color.clone().multiplyScalar(2.2), transparent: true, opacity: 0.62,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false,
    });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 2.1, 26, 20, 1, true), beamMat);
    beam.position.y = 13;
    beam.renderOrder = 5;
    group.add(beam);
    // ground halo
    const halo = new THREE.Mesh(new THREE.PlaneGeometry(11, 11), new THREE.MeshBasicMaterial({
      map: haloTex, color: color.clone().multiplyScalar(2.0), transparent: true, opacity: 0.95,
      blending: THREE.AdditiveBlending, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -6,
    }));
    halo.rotation.x = -Math.PI / 2;
    halo.position.y = 0.05;
    halo.renderOrder = 4;
    group.add(halo);
    // crisp ring
    const ring = new THREE.Mesh(new THREE.TorusGeometry(3.35, 0.075, 8, 56), new THREE.MeshBasicMaterial({
      color: color.clone().multiplyScalar(2.8), transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, fog: false,
    }));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.06;
    group.add(ring);
    // billboard label
    const labelTex = makeLabelTexture(ev);
    const labelMat = new THREE.SpriteMaterial({ map: labelTex, transparent: true, depthWrite: false, depthTest: true, fog: false });
    const label = new THREE.Sprite(labelMat);
    label.scale.set(12.2, 3.05, 1);
    label.position.y = 7.6;
    label.renderOrder = 8;
    group.add(label);
    world.scene.add(group);
    world.eventMarkers[ev.id] = { group, beam, ring, halo, label, color, baseY: y + 0.08 };
  }
}
