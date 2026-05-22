import { useState } from "react";
import { ethers } from "ethers";
import { TOKEN_ADDRESS, FAUCET_ADDRESS, tokenAbi, faucetAbi } from "../config/contracts";

export function useFaucet() {
  const [loading, setLoading] = useState(false);

  const claim = async () => {
    try {
      if (!window.ethereum) throw new Error("MetaMask not found");

      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();

      const contract = new ethers.Contract(FAUCET_ADDRESS, faucetAbi, signer);

      setLoading(true);
      const tx = await contract.requestTokens();
      await tx.wait();
      setLoading(false);

      return { success: true };
    } catch (err) {
      setLoading(false);
      return { success: false, error: err.message };
    }
  };

  const getBalance = async (address) => {
    const provider = window.ethereum
      ? new ethers.BrowserProvider(window.ethereum)
      : new ethers.JsonRpcProvider(import.meta.env.VITE_RPC_URL);
    const token = new ethers.Contract(TOKEN_ADDRESS, tokenAbi, provider);
    return ethers.formatEther(await token.balanceOf(address));
  };

  const checkCanClaim = async (address) => {
    const provider = window.ethereum
      ? new ethers.BrowserProvider(window.ethereum)
      : new ethers.JsonRpcProvider(import.meta.env.VITE_RPC_URL);
    const faucet = new ethers.Contract(FAUCET_ADDRESS, faucetAbi, provider);
    return faucet.canClaim(address);
  };

  return { claim, loading, getBalance, checkCanClaim };
}
