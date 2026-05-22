/**
 * Evaluator-facing global API.
 * Exposes window.EVAL with the exact functions the automated evaluator calls.
 */
import * as wallet from './wallet';
import {
  getBalance,
  canClaim,
  getRemainingAllowance,
  requestTokens,
} from './contracts';

// Expose on window.EVAL (the exact name the evaluator checks)
window.EVAL = {
  getBalance,
  canClaim,
  getRemainingAllowance,
  requestTokens,
  connectWallet: wallet.connectWallet,
  getContractAddresses: async () => ({
    token: import.meta.env.VITE_TOKEN_ADDRESS,
    faucet: import.meta.env.VITE_FAUCET_ADDRESS,
  }),
};

// Keep legacy __EVAL__ for backward compatibility
window.__EVAL__ = window.EVAL;

export default window.EVAL;
