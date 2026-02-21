import * as wallet from "./wallet";
import * as c from "./contracts";

window.__EVAL__ = {
  connectWallet: wallet.connectWallet,
  requestTokens: c.requestTokens,
  getBalance: c.getBalance,
  canClaim: c.canClaim,
  getRemainingAllowance: c.remainingAllowance,
  getContractAddresses: async () => ({
    token: import.meta.env.VITE_TOKEN_ADDRESS,
    faucet: import.meta.env.VITE_FAUCET_ADDRESS
  })
};