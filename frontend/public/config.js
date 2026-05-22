// Runtime config — injected by Docker at container start via envsubst
// This overrides Vite build-time env vars with actual deployed addresses
window.__RUNTIME_CONFIG__ = {
  TOKEN_ADDRESS:  "VITE_TOKEN_ADDRESS_PLACEHOLDER",
  FAUCET_ADDRESS: "VITE_FAUCET_ADDRESS_PLACEHOLDER",
  RPC_URL:        "VITE_RPC_URL_PLACEHOLDER"
};
