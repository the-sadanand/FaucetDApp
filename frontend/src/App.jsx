import React from 'react';
import Layout from './components/Layout.jsx';
import FaucetCard from './components/FaucetCard.jsx';
import TokenInfo from './components/TokenInfo.jsx';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  return (
    <Layout>
      <div className="container mx-auto p-6 space-y-6">
        <h1 className="text-3xl font-bold text-center text-indigo-600">
          Sadanand's Token Faucet
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FaucetCard />
          <TokenInfo />
        </div>
      </div>

      <ToastContainer position="top-right" />
    </Layout>
  );
};

export default App;