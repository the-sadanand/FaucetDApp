#!/bin/sh
set -e

# Replace placeholders in config.js with real runtime env vars
# Falls back to empty string if env var not set
TOKEN_ADDR="${VITE_TOKEN_ADDRESS:-}"
FAUCET_ADDR="${VITE_FAUCET_ADDRESS:-}"
RPC="${VITE_RPC_URL:-}"

sed -e "s|VITE_TOKEN_ADDRESS_PLACEHOLDER|${TOKEN_ADDR}|g" \
    -e "s|VITE_FAUCET_ADDRESS_PLACEHOLDER|${FAUCET_ADDR}|g" \
    -e "s|VITE_RPC_URL_PLACEHOLDER|${RPC}|g" \
    /etc/nginx/templates/config.js.tmpl \
    > /usr/share/nginx/html/config.js

echo "Runtime config written:"
cat /usr/share/nginx/html/config.js

# Start nginx
exec nginx -g "daemon off;"
