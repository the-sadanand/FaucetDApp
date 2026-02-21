import React, { useEffect, useState } from 'react';
import { getTokenData } from '../utils/contracts.js';

const TokenInfo = () => {
  const [data, setData] = useState({ name: '', symbol: '', totalSupply: 0 });

  useEffect(() => {
    async function fetchData() {
      const token = await getTokenData();
      setData(token);
    }
    fetchData();
  }, []);

  return (
    <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
      <h3 className="text-xl font-semibold mb-4">Token Info</h3>
      <p><strong>Name:</strong> {data.name}</p>
      <p><strong>Symbol:</strong> {data.symbol}</p>
      <p><strong>Total Supply:</strong> {data.totalSupply}</p>
    </div>
  );
};

export default TokenInfo;