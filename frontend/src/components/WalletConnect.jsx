import React, { useState } from 'react';
import { useWallet } from '../hooks/useWallet.js';

const WalletConnect = () => {
  const { connectWallet, account } = useWallet();

  return (
    <div>
      {account ? (
        <span className="px-4 py-1 bg-green-500 rounded">{account}</span>
      ) : (
        <button
          onClick={connectWallet}
          className="px-4 py-2 bg-white text-indigo-600 rounded hover:bg-gray-100 transition"
        >
          Connect Wallet
        </button>
      )}
    </div>
  );
};

export default WalletConnect;