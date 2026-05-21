import { useWallet } from "../hooks/useWallet";

const WalletConnect = () => {
  const { account, connectWallet } = useWallet();

  return (
    <button
      onClick={connectWallet}
      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg"
    >
      {account
        ? `${account.slice(0, 6)}...${account.slice(-4)}`
        : "Connect Wallet"}
    </button>
  );
};

export default WalletConnect;