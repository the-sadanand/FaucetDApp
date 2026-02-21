// =========================
// src/config/contracts.js
// =========================
import tokenAbi from "../abi/Token.json";
import faucetAbi from "../abi/TokenFaucet.json";

export const TOKEN_ADDRESS = import.meta.env.VITE_TOKEN_ADDRESS;
export const FAUCET_ADDRESS = import.meta.env.VITE_FAUCET_ADDRESS;

export { tokenAbi, faucetAbi };