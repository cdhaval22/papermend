#!/usr/bin/env bash
# Builds the editor page into app/www (what the Android app shows).
# Needs Node 22+ and Python 3. Downloads the PDF and OCR engines from npm (pinned in web/package.json).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT/web"
npm ci --no-audit --no-fund
python3 make_assets.py
OUT="$ROOT/app/www"
rm -rf "$OUT" && mkdir -p "$OUT"
python3 build.py "$OUT/index.html"
cp -r lang "$OUT/lang"
# point the in-app "source code" link at this repository (AGPL)
if [ -n "${SOURCE_URL:-}" ]; then sed -i "s#https://github.com/cdhaval22/papermend#${SOURCE_URL}#g" "$OUT/index.html"; fi
echo "Editor page ready in app/www"
