import { useState } from "react";
import { ethers } from "ethers";
import { faucetAddress, faucetAbi } from "../utils/contracts";

export function useFaucet() {
  const [loading, setLoading] = useState(false);

  const claim = async () => {
    try {
      if (!window.ethereum) throw new Error("MetaMask not found");

      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();

      const contract = new ethers.Contract(
        faucetAddress,
        faucetAbi,
        signer
      );

      setLoading(true);

      const tx = await contract.claim();
      await tx.wait();

      setLoading(false);

      return { success: true };
    } catch (err) {
      setLoading(false);
      return { success: false, error: err.message };
    }
  };

  return { claim, loading };
}