import { ethers } from 'ethers';
import TokenABI from '../abi/Token.json';
import FaucetABI from '../abi/TokenFaucet.json';

// Runtime config (set by Docker/nginx envsubst) takes priority over build-time env
const RC = window.__RUNTIME_CONFIG__ || {};

export const TOKEN_ADDRESS  = (RC.TOKEN_ADDRESS  && !RC.TOKEN_ADDRESS.includes('PLACEHOLDER'))
  ? RC.TOKEN_ADDRESS  : import.meta.env.VITE_TOKEN_ADDRESS;

export const FAUCET_ADDRESS = (RC.FAUCET_ADDRESS && !RC.FAUCET_ADDRESS.includes('PLACEHOLDER'))
  ? RC.FAUCET_ADDRESS : import.meta.env.VITE_FAUCET_ADDRESS;

const RPC_URL = (RC.RPC_URL && !RC.RPC_URL.includes('PLACEHOLDER'))
  ? RC.RPC_URL : import.meta.env.VITE_RPC_URL;

export const TOKEN_ABI  = TokenABI;
export const FAUCET_ABI = FaucetABI;

// ─── Provider helpers ──────────────────────────────────────────────────────

function getReadProvider() {
  if (window.ethereum) return new ethers.BrowserProvider(window.ethereum);
  if (RPC_URL)         return new ethers.JsonRpcProvider(RPC_URL);
  throw new Error('No provider. Install MetaMask or set VITE_RPC_URL.');
}

export const getProvider = () => {
  if (!window.ethereum) throw new Error('Install MetaMask!');
  return new ethers.BrowserProvider(window.ethereum);
};

function getTokenContract(p)  { return new ethers.Contract(TOKEN_ADDRESS,  TokenABI,  p); }
function getFaucetContract(p) { return new ethers.Contract(FAUCET_ADDRESS, FaucetABI, p); }

// ─── Read functions (no wallet needed) ────────────────────────────────────

/** @returns {Promise<string>} balance in ether units */
export async function getBalance(address) {
  const raw = await getTokenContract(getReadProvider()).balanceOf(address);
  return ethers.formatEther(raw);
}

/** @returns {Promise<boolean>} */
export async function canClaim(address) {
  return getFaucetContract(getReadProvider()).canClaim(address);
}

/** @returns {Promise<string>} remaining allowance in ether units */
export async function getRemainingAllowance(address) {
  const raw = await getFaucetContract(getReadProvider()).remainingAllowance(address);
  return ethers.formatEther(raw);
}

// legacy alias
export const remainingAllowance = getRemainingAllowance;

// ─── Write functions (wallet required) ────────────────────────────────────

export async function requestTokens() {
  if (!window.ethereum) throw new Error('MetaMask not found');
  const signer = await new ethers.BrowserProvider(window.ethereum).getSigner();
  const tx = await getFaucetContract(signer).requestTokens();
  return tx.wait();
}

// ─── Token metadata ────────────────────────────────────────────────────────

export const getTokenData = async () => {
  const token = getTokenContract(getReadProvider());
  return {
    name:        await token.name(),
    symbol:      await token.symbol(),
    totalSupply: ethers.formatEther(await token.totalSupply()),
  };
};
