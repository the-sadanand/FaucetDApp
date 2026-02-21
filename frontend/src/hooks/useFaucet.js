import { useState } from 'react';
import { ethers } from 'ethers';
import { FAUCET_ADDRESS, TOKEN_ABI, FAUCET_ABI, getProvider } from '../utils/contracts.js';
import { toast } from 'react-toastify';

export const useFaucet = () => {
  const [loading, setLoading] = useState(false);

  const mintTokens = async () => {
    try {
      setLoading(true);
      const provider = getProvider();
      const signer = provider.getSigner();
      const faucetContract = new ethers.Contract(FAUCET_ADDRESS, FAUCET_ABI, signer);
      const tx = await faucetContract.claimTokens();
      await tx.wait();
      toast.success('Tokens minted successfully!');
    } catch (err) {
      toast.error(err.message || 'Error minting tokens');
    } finally {
      setLoading(false);
    }
  };

  return { mintTokens, loading };
};