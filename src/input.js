// Keyboard + touch driving input. Action keys (E, M, R, C, Escape…) are handled
// by main.js through the `onAction` callback so this module stays purely analogue.

const DRIVE_KEYS = new Set([
  'KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space',
]);

export class Input {
  constructor({ onAction, touchRoot } = {}) {
    this.keys = new Set();
    this.touch = { left: false, right: false, throttle: false, brake: false, handbrake: false };
    this.onAction = onAction || (() => {});
    this.enabled = true;

    window.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (DRIVE_KEYS.has(e.code)) {
        this.keys.add(e.code);
        if (this.enabled) e.preventDefault();
      }
      if (e.repeat) return;
      if (['Escape', 'KeyE', 'Enter', 'KeyM', 'Tab', 'KeyR', 'KeyC', 'KeyP'].includes(e.code)) {
        if (e.code === 'Tab' || e.code === 'Enter' || e.code === 'Space') e.preventDefault();
        this.onAction(e.code, e);
      }
    });
    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });
    window.addEventListener('blur', () => {
      this.keys.clear();
      for (const k of Object.keys(this.touch)) this.touch[k] = false;
    });

    // Touch controls
    if (touchRoot) {
      touchRoot.querySelectorAll('[data-touch]').forEach((btn) => {
        const name = btn.dataset.touch;
        const down = (e) => {
          e.preventDefault();
          this.touch[name] = true;
          btn.classList.add('active');
          try { btn.setPointerCapture(e.pointerId); } catch {}
        };
        const up = (e) => {
          e.preventDefault();
          this.touch[name] = false;
          btn.classList.remove('active');
        };
        btn.addEventListener('pointerdown', down);
        btn.addEventListener('pointerup', up);
        btn.addEventListener('pointercancel', up);
        btn.addEventListener('lostpointercapture', up);
        btn.addEventListener('contextmenu', (e) => e.preventDefault());
      });
    }
  }

  has(...codes) {
    return codes.some((c) => this.keys.has(c));
  }

  get steer() {
    let v = 0;
    if (this.has('KeyA', 'ArrowLeft') || this.touch.left) v -= 1;
    if (this.has('KeyD', 'ArrowRight') || this.touch.right) v += 1;
    return v;
  }

  get throttle() {
    return this.has('KeyW', 'ArrowUp') || this.touch.throttle ? 1 : 0;
  }

  get brake() {
    return this.has('KeyS', 'ArrowDown') || this.touch.brake ? 1 : 0;
  }

  get handbrake() {
    return this.has('Space') || this.touch.handbrake;
  }

  state() {
    return {
      steer: this.steer,
      throttle: this.throttle,
      brake: this.brake,
      handbrake: this.handbrake,
    };
  }

  clear() {
    this.keys.clear();
    for (const k of Object.keys(this.touch)) this.touch[k] = false;
    if (this.touchRoot) this.touchRoot.querySelectorAll('.touch-btn.active').forEach((b) => b.classList.remove('active'));
  }
}
