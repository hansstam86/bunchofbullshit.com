#!/usr/bin/env bash
# One-command deploy to Cloudflare. Reads BOB_CF_API_TOKEN + BOB_CF_ACCOUNT_ID from ~/agent-assistant/secrets/.env
#   bash scripts/deploy.sh            -> deploys to https://bunchofbullshit.<subdomain>.workers.dev (no DNS needed)
#   bash scripts/deploy.sh --domain   -> also attaches bunchofbullshit.com + www (zone must be on Cloudflare)
set -euo pipefail
cd "$(dirname "$0")/../worker"
ENVF="${BOB_ENV_FILE:-$HOME/agent-assistant/secrets/.env}"
getv(){ grep -E "^$1=" "$ENVF" | tail -1 | cut -d= -f2- | sed -e 's/^"//' -e 's/"$//'; }
export CLOUDFLARE_API_TOKEN="$(getv BOB_CF_API_TOKEN)"; export CLOUDFLARE_ACCOUNT_ID="$(getv BOB_CF_ACCOUNT_ID)"
[ -n "$CLOUDFLARE_API_TOKEN" ] && [ -n "$CLOUDFLARE_ACCOUNT_ID" ] || { echo "Missing BOB_CF_API_TOKEN / BOB_CF_ACCOUNT_ID in $ENVF"; exit 1; }
npm ci --silent 2>/dev/null || npm i --silent
bash ../scripts/build-assets.sh
# 1. D1 database (create once)
if grep -q '00000000-0000-0000-0000-000000000000' wrangler.toml; then
  OUT=$(npx wrangler d1 create bunchofbullshit 2>&1 || true); echo "$OUT"
  ID=$(echo "$OUT" | grep -Eo '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}' | head -1)
  [ -n "$ID" ] || { echo "Could not get D1 id (already exists? put it in wrangler.toml by hand)"; exit 1; }
  sed -i.bak "s/00000000-0000-0000-0000-000000000000/$ID/" wrangler.toml && rm -f wrangler.toml.bak
fi
# 2. migrations
npx wrangler d1 migrations apply bunchofbullshit --remote
# 3. secrets (generated once; admin token also saved for the assistant scripts)
if ! grep -q '^BOB_ADMIN_TOKEN=' "$ENVF"; then
  AT=$(openssl rand -hex 32); echo "BOB_ADMIN_TOKEN=$AT" >> "$ENVF"
  echo "$AT" | npx wrangler secret put ADMIN_TOKEN
  openssl rand -hex 16 | npx wrangler secret put IP_SALT
fi
# 4. domain routes
if [ "${1:-}" = "--domain" ] && ! grep -q '^routes' wrangler.toml; then
  printf '\nroutes = [{ pattern = "bunchofbullshit.com", custom_domain = true }, { pattern = "www.bunchofbullshit.com", custom_domain = true }]\n' >> wrangler.toml
fi
npx wrangler deploy
echo "Deployed. First admin invite (for Hans):"
BASE="${BOB_BASE_URL:-$(getv BOB_BASE_URL)}"; [ -n "$BASE" ] && python3 ~/agent-assistant/scripts/bob-admin.py invite --role admin --note hans || echo "Set BOB_BASE_URL in $ENVF (the workers.dev URL or https://bunchofbullshit.com), then: python3 ~/agent-assistant/scripts/bob-admin.py invite --role admin --note hans"
