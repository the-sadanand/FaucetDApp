import React from 'react';
import WalletConnect from './WalletConnect.jsx';
import Footer from './Footer.jsx';

const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-indigo-600 text-white p-4 flex justify-between items-center">
        <h2 className="font-bold text-lg">Faucet DApp</h2>
        <WalletConnect />
      </header>

      <main className="flex-1">{children}</main>

      <Footer />
    </div>
  );
};

export default Layout;