import React from "react";
import { useWallet } from "../hooks/useWallet";
import { useFaucet } from "../hooks/useFaucet";

const FaucetCard = () => {
  const { signer, address } = useWallet();
  const { claimTokens, loading } = useFaucet(signer);

  return (
    <div className="p-6 bg-gray-900 rounded-2xl shadow-lg">
      <h2 className="text-xl font-semibold mb-4">Claim Tokens</h2>

      <button
        onClick={claimTokens}
        disabled={!address || loading}
        className="bg-indigo-600 px-4 py-2 rounded text-white"
      >
        {loading ? "Claiming..." : "Claim Tokens"}
      </button>
    </div>
  );
};

export default FaucetCard;