import { useState, useEffect } from "react";
import { BrowserProvider } from "ethers";

export const useWallet = () => {
  const [address, setAddress] = useState(null);
  const [signer, setSigner] = useState(null);

  const connectWallet = async () => {
    if (!window.ethereum) return;

    const provider = new BrowserProvider(window.ethereum);
    await provider.send("eth_requestAccounts", []);

    const signer = await provider.getSigner();
    const addr = await signer.getAddress();

    setAddress(addr);
    setSigner(signer);
  };

  useEffect(() => {
    connectWallet();
  }, []);

  return { address, signer, connectWallet };
};