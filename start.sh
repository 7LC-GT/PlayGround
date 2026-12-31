#!/usr/bin/env bash
# Driving Horizons: France — project start script.
#
# 1. Installs npm dependencies when they are missing or package files changed.
# 2. Builds the Vite app into PROJECT_DIR/dist (kept inside the project).
# 3. Publishes OPENCODE_WEB_DIR/deployment-output.json for the controller.
# 4. Serves dist/ in the foreground on $PORT (default 3000).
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

# ---- paths ------------------------------------------------------------------
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="${PROJECT_DIR:-$SCRIPT_DIR}"
PROJECT_DIR="$(cd "$PROJECT_DIR" && pwd)"
cd "$PROJECT_DIR"

PORT="${PORT:-3000}"
OPENCODE_WEB_DIR="${OPENCODE_WEB_DIR:-/home/runner/work/_temp/omgithub-web}"
DIST_DIR="$PROJECT_DIR/dist"
DEPLOYMENT_OUTPUT="$OPENCODE_WEB_DIR/deployment-output.json"
DEPS_STAMP="$OPENCODE_WEB_DIR/driving-horizons-deps.sha256"

echo "[start] $(date -u +%FT%TZ) project=$PROJECT_DIR port=$PORT"

timed "mkdir metadata dir" mkdir -p "$OPENCODE_WEB_DIR"

# ---- dependencies -----------------------------------------------------------
PKG_HASH="$(timed "hash package files" node -e 'const fs=require("node:fs"),c=require("node:crypto");const h=c.createHash("sha256").update(fs.readFileSync("package.json"));if(fs.existsSync("package-lock.json"))h.update(fs.readFileSync("package-lock.json"));process.stdout.write(h.digest("hex"));')"

need_install=false
if [[ ! -f "$PROJECT_DIR/node_modules/vite/bin/vite.js" ]]; then
  need_install=true
else
  installed_hash=""
  if [[ -f "$DEPS_STAMP" ]]; then
    installed_hash="$(cat "$DEPS_STAMP" 2>/dev/null || true)"
  fi
  [[ "$installed_hash" == "$PKG_HASH" ]] || need_install=true
fi

if [[ "$need_install" == true ]]; then
  echo "[start] installing dependencies (node_modules missing or package files changed)"
  if [[ -f "$PROJECT_DIR/package-lock.json" ]]; then
    timed "npm ci" npm ci --no-audit --no-fund
  else
    timed "npm install" npm install --no-audit --no-fund
  fi
  printf '%s' "$PKG_HASH" > "$DEPS_STAMP"
  printf '[timing] write dependency stamp: done\n'
else
  echo "[start] dependencies up to date"
fi

# ---- build ------------------------------------------------------------------
timed "vite build" node "$PROJECT_DIR/node_modules/vite/bin/vite.js" build --base ./

if [[ ! -f "$DIST_DIR/index.html" ]]; then
  echo "[start] build did not produce $DIST_DIR/index.html" >&2
  exit 1
fi

# ---- deployment metadata ----------------------------------------------------
timed "write deployment-output.json" node -e '
  const fs = require("node:fs"), path = require("node:path");
  const [file, project, directory] = process.argv.slice(1);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = file + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify({ project, directory }));
  fs.renameSync(tmp, file);
' "$DEPLOYMENT_OUTPUT" "$PROJECT_DIR" "$DIST_DIR"
echo "[start] deployment-output: $(cat "$DEPLOYMENT_OUTPUT")"

# ---- serve in the foreground ------------------------------------------------
SERVER_CODE=$(cat <<'NODE'
'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const root = process.env.DIST_DIR;
const port = Number(process.env.PORT || 3000);
const started = Date.now();
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.wasm': 'application/wasm',
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.wav': 'audio/wav',
};

function notFound(res) {
  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-cache' });
  res.end('Not found');
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD', 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }
  let file;
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    file = path.resolve(root, '.' + pathname);
    if (file !== root && !file.startsWith(root + path.sep)) { res.writeHead(403); res.end('Forbidden'); return; }
    let stat = fs.statSync(file);
    if (stat.isDirectory()) {
      file = path.join(file, 'index.html');
      stat = fs.statSync(file);
    }
    const headers = {
      'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'Content-Length': stat.size,
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff',
    };
    res.writeHead(200, headers);
    if (req.method === 'HEAD') { res.end(); return; }
    const stream = fs.createReadStream(file);
    stream.on('error', () => { res.destroy(); });
    stream.pipe(res);
  } catch {
    notFound(res);
  }
});

server.on('error', (error) => {
  console.error('[start] static server error: ' + error.message);
  process.exit(1);
});

server.listen(port, '0.0.0.0', () => {
  console.log('[start] serving ' + root + ' on http://0.0.0.0:' + port);
  console.log('[timing] static server listen: ' + (Date.now() - started) + ' ms');
});

function shutdown() {
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 1500).unref();
}
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
NODE
)

export DIST_DIR PORT
echo "[start] $(date -u +%FT%TZ) starting foreground static server on port $PORT"
exec node -e "$SERVER_CODE"
