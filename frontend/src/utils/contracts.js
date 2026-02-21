import { ethers } from 'ethers';
import TokenABI from '../abi/Token.json';
import FaucetABI from '../abi/TokenFaucet.json';

export const TOKEN_ADDRESS = import.meta.env.VITE_TOKEN_ADDRESS;
export const FAUCET_ADDRESS = import.meta.env.VITE_FAUCET_ADDRESS;

export const getProvider = () => {
  if (!window.ethereum) throw new Error('Install MetaMask!');
  return new ethers.BrowserProvider(window.ethereum);
};

export const getTokenData = async () => {
  const provider = getProvider();
  const token = new ethers.Contract(TOKEN_ADDRESS, TokenABI, provider);
  const name = await token.name();
  const symbol = await token.symbol();
  const totalSupply = (await token.totalSupply()).toString();
  return { name, symbol, totalSupply };
};

export const TOKEN_ABI = TokenABI;
export const FAUCET_ABI = FaucetABI;