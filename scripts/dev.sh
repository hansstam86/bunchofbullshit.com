#!/usr/bin/env bash
# Local dev: build assets, apply migrations to the local D1, run wrangler dev on :8787
set -euo pipefail
cd "$(dirname "$0")/../worker"
bash ../scripts/build-assets.sh
[ -f .dev.vars ] || printf 'ADMIN_TOKEN=dev-admin-token-change-me\nIP_SALT=dev-salt\n' > .dev.vars
npx wrangler d1 migrations apply bunchofbullshit --local
exec npx wrangler dev --port "${PORT:-8787}" --ip 127.0.0.1
