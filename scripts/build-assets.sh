#!/usr/bin/env bash
# Copy the static site into worker/public (what the Worker serves as assets)
set -euo pipefail
cd "$(dirname "$0")/.."
node scripts/gen-subs.mjs >/dev/null
rm -rf worker/public && mkdir -p worker/public
cp -R index.html 404.html css js fonts worker/public/
[ -d legal ] && cp -R legal worker/public/ || true
for f in impressum.html privacy.html robots.txt og.png; do [ -f "$f" ] && cp "$f" worker/public/ || true; done
echo "assets built: $(find worker/public -type f | wc -l) files"
