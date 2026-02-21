import React from 'react';
import { useFaucet } from '../hooks/useFaucet.js';

const FaucetCard = () => {
  const { mintTokens, loading } = useFaucet();

  return (
    <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
      <h3 className="text-xl font-semibold mb-4">Claim Tokens</h3>
      <p className="mb-4">Click below to receive free test tokens from the faucet.</p>
      <button
        onClick={mintTokens}
        disabled={loading}
        className="px-6 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition disabled:opacity-50"
      >
        {loading ? 'Processing...' : 'Claim Tokens'}
      </button>
    </div>
  );
};

export default FaucetCard;