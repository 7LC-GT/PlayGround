#!/usr/bin/env bash
# Driving Horizons: France — preview capture script.
#
# Opens $CAPTURE_URL in Playwright Chromium, waits for the game to finish
# rendering its main menu, and writes final-desktop.png and final-mobile.png
# into $CAPTURE_DIR. The project's server is left untouched.
#
# Exit codes:
#   0  both screenshots captured
#   75 temporary navigation / browser infrastructure failure (safe to retry)
#   1  script defect or rendering defect (bad env, 4xx, app errors, bad PNG)
set -euo pipefail

# ---- per-command timing -----------------------------------------------------
_elapsed_ms() {
  local s="${1//[!0-9]/}" e="${2//[!0-9]/}"
  echo $(( (10#$e - 10#$s) / 1000 ))
}
timed() {
  local label="$1"; shift
  local start end rc=0
  start="$EPOCHREALTIME"
  "$@" || rc=$?
  end="$EPOCHREALTIME"
  printf '[timing] %s: %s ms (exit %d)\n' "$label" "$(_elapsed_ms "$start" "$end")" "$rc" >&2
  return "$rc"
}

if [[ -z "${CAPTURE_URL:-}" ]]; then
  echo "capture.sh: CAPTURE_URL is required" >&2
  exit 1
fi
if [[ -z "${CAPTURE_DIR:-}" ]]; then
  echo "capture.sh: CAPTURE_DIR is required" >&2
  exit 1
fi
export CAPTURE_URL CAPTURE_DIR

echo "[capture] $(date -u +%FT%TZ) url=$CAPTURE_URL dir=$CAPTURE_DIR"
timed "mkdir capture dir" mkdir -p "$CAPTURE_DIR"

CAPTURE_CODE=$(cat <<'NODE'
'use strict';
const { createRequire } = require('node:module');
const { readFileSync, mkdirSync, statSync } = require('node:fs');
const { join } = require('node:path');

const TRANSIENT = 75;
const startedAt = Date.now();
const stamp = (label) => console.log(`[timing] ${label}: ${Date.now() - startedAt} ms`);

function defect(message) {
  const error = new Error(message);
  error.exitCode = 1;
  return error;
}
function transient(message) {
  const error = new Error(message);
  error.exitCode = TRANSIENT;
  return error;
}
function looksTransient(error) {
  const message = String((error && error.message) || error || '');
  return /crash|disconnected|Target (page, context or browser )?(has been )?closed|browser has been closed|Protocol error|socket hang up/i.test(message);
}

const url = process.env.CAPTURE_URL;
const outDir = process.env.CAPTURE_DIR;

const TARGETS = [
  { name: 'desktop', options: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 } },
  { name: 'mobile', options: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } },
];

async function captureTarget({ browser, context, target, parsedUrl, mark }) {
  const name = target.name;
  let page;
  try {
    page = await context.newPage();
  } catch (error) {
    throw transient(`Cannot open ${name} page: ${error.message}`);
  }
  page.setDefaultTimeout(30000);

  const problems = [];
  page.on('pageerror', (error) => problems.push(`pageerror: ${error.message}`));
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(`console: ${message.text()}`);
  });
  page.on('requestfailed', (request) => {
    let sameOrigin = false;
    try { sameOrigin = new URL(request.url()).origin === parsedUrl.origin; } catch {}
    if (sameOrigin) {
      const reason = request.failure() ? request.failure().errorText : 'unknown';
      problems.push(`request failed: ${request.url()} (${reason})`);
    }
  });
  page.on('response', (response) => {
    let sameOrigin = false;
    try { sameOrigin = new URL(response.url()).origin === parsedUrl.origin; } catch {}
    if (sameOrigin && response.status() >= 400) problems.push(`HTTP ${response.status()}: ${response.url()}`);
  });

  // ---- navigate to the exact URL -------------------------------------------
  let response;
  try {
    response = await page.goto(url, { waitUntil: 'load', timeout: 45000 });
  } catch (error) {
    throw transient(`Navigation to ${url} failed (${name}): ${error.message}`);
  }
  mark('navigation');
  if (!response) throw transient(`No HTTP response for ${url} (${name})`);
  const status = response.status();
  if (status < 200 || status >= 300) {
    const retryable = [408, 425, 429, 500, 502, 503, 504].includes(status);
    const message = `HTTP ${status} loading ${url} (${name})`;
    throw retryable ? transient(message) : defect(message);
  }

  // ---- wait for the app to finish rendering its world ----------------------
  try {
    await page.waitForFunction(() => {
      const dh = window.__DH;
      return !!(dh && dh.game && dh.game.ready === true);
    }, null, { timeout: 60000 });
  } catch (error) {
    if (!browser.isConnected() || looksTransient(error)) {
      throw transient(`Browser became unavailable while loading ${name}: ${error.message}`);
    }
    const diag = await page.evaluate(() => {
      const fatal = document.getElementById('fatal');
      return {
        fatal: fatal ? fatal.textContent.trim().slice(0, 240) : '',
        visible: document.body ? document.body.innerText.replace(/\s+/g, ' ').trim().slice(0, 200) : '',
      };
    }).catch(() => ({}));
    throw defect(`${name} page did not finish rendering within 60s; fatal="${diag.fatal || ''}" visible="${diag.visible || ''}"`);
  }
  mark('app-ready');

  // ---- wait for fonts, loader dismissal and the main menu ------------------
  try {
    await page.waitForFunction(() => document.fonts.status === 'loaded', null, { timeout: 15000 });
    await page.waitForFunction(() => {
      const menu = document.getElementById('menu');
      const loader = document.getElementById('loader');
      const fatal = document.getElementById('fatal');
      const menuShown = !!menu && !menu.classList.contains('hidden') && menu.getBoundingClientRect().width > 0;
      const loaderHidden = !loader || loader.classList.contains('done') || getComputedStyle(loader).display === 'none';
      const fatalShown = !!fatal && !fatal.classList.contains('hidden') && fatal.textContent.trim().length > 0;
      return menuShown && loaderHidden && !fatalShown;
    }, null, { timeout: 15000 });
  } catch (error) {
    if (!browser.isConnected() || looksTransient(error)) {
      throw transient(`Browser became unavailable while ${name} was settling: ${error.message}`);
    }
    const state = await page.evaluate(() => {
      const el = (id) => document.getElementById(id);
      const menu = el('menu');
      const loader = el('loader');
      const fatal = el('fatal');
      const canvas = el('game-canvas');
      return {
        mode: window.__DH && window.__DH.game ? window.__DH.game.mode : 'unknown',
        menuHidden: !menu || menu.classList.contains('hidden'),
        loaderDisplay: loader ? getComputedStyle(loader).display : 'missing',
        fatal: fatal ? fatal.textContent.trim().slice(0, 240) : '',
        canvas: canvas ? `${canvas.width}x${canvas.height}` : 'missing',
      };
    }).catch(() => ({}));
    throw defect(`${name} page rendered an unusable state: ${JSON.stringify(state)}`);
  }
  mark('menu-ready');

  // Let the HDR menu camera, bloom and ambient animation settle on a frame.
  await page.waitForTimeout(1200);

  // ---- screenshot -----------------------------------------------------------
  const file = join(outDir, `final-${name}.png`);
  try {
    await page.screenshot({ path: file, type: 'png', timeout: 30000 });
  } catch (error) {
    if (error.name === 'TimeoutError' || !browser.isConnected() || looksTransient(error)) {
      throw transient(`Screenshot failed for ${name}: ${error.message}`);
    }
    throw defect(`Screenshot failed for ${name}: ${error.message}`);
  }
  mark('screenshot');

  try {
    const size = statSync(file).size;
    const magic = readFileSync(file).subarray(0, 8).toString('hex');
    if (size < 24 || magic !== '89504e470d0a1a0a') throw new Error(`invalid PNG (${size} bytes, magic ${magic})`);
  } catch (error) {
    throw defect(`Screenshot ${file} is invalid: ${error.message}`);
  }

  if (problems.length) {
    throw defect(`${name} page reported errors: ${problems.slice(0, 6).join('; ')}`);
  }
  console.log(`[capture] ${name} -> ${file} (${statSync(file).size} bytes)`);
}

async function main() {
  if (!url || !outDir) throw defect('CAPTURE_URL and CAPTURE_DIR are required');
  let parsedUrl;
  try { parsedUrl = new URL(url); } catch { throw defect(`CAPTURE_URL is not a valid URL: ${url}`); }
  if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
    throw defect(`CAPTURE_URL must use http or https: ${url}`);
  }
  try { mkdirSync(outDir, { recursive: true }); } catch (error) { throw defect(`Cannot create CAPTURE_DIR: ${error.message}`); }

  const runtime = join(process.env.HOME || '', '.local/share/omgithub-playwright');
  let chromium;
  try {
    const requireFromRuntime = createRequire(join(runtime, 'package.json'));
    chromium = requireFromRuntime('playwright').chromium;
  } catch (error) {
    throw defect(`Playwright runtime is unavailable at ${runtime}: ${error.message}`);
  }

  const configName = process.platform === 'darwin' ? 'metal.json' : 'linux.json';
  let config;
  try {
    config = JSON.parse(readFileSync(join(runtime, configName), 'utf8'));
  } catch (error) {
    throw defect(`Cannot read browser config ${configName}: ${error.message}`);
  }
  if (process.platform === 'linux' && !process.env.DISPLAY) {
    try { process.env.DISPLAY = ':' + readFileSync(join(runtime, 'display'), 'utf8').trim(); } catch {}
  }
  const launchOptions = { ...((config.browser && config.browser.launchOptions) || {}), timeout: 30000 };

  let browser;
  try {
    browser = await chromium.launch(launchOptions);
  } catch (error) {
    throw transient(`Browser launch failed: ${error.message}`);
  }
  stamp('browser-launched');

  let failure = null;
  try {
    for (const target of TARGETS) {
      const targetStart = Date.now();
      const offset = () => Date.now() - targetStart;
      const mark = (label) => console.log(`[timing] ${target.name} ${label}: ${offset()} ms`);
      let context;
      try {
        context = await browser.newContext(target.options);
      } catch (error) {
        throw transient(`Cannot open ${target.name} browser context: ${error.message}`);
      }
      try {
        await captureTarget({ browser, context, target, parsedUrl, mark });
      } catch (error) {
        if (!error.exitCode) error.exitCode = (!browser.isConnected() || looksTransient(error)) ? TRANSIENT : 1;
        throw error;
      } finally {
        await context.close().catch(() => {});
      }
    }
  } catch (error) {
    failure = error;
  } finally {
    try { await browser.close(); } catch (error) {
      if (!failure) failure = transient(`Browser close failed: ${error.message}`);
    }
  }
  if (failure) throw failure;
  stamp('capture-complete');
}

main().catch((error) => {
  console.error(`[capture] ERROR: ${error && error.message ? error.message : error}`);
  process.exitCode = (error && error.exitCode) || 1;
});
NODE
)

timed "playwright capture" node -e "$CAPTURE_CODE"

echo "[capture] $(date -u +%FT%TZ) finished"
