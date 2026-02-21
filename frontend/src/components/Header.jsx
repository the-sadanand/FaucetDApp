// =========================
// src/components/Header.jsx
// =========================
import { Droplets } from "lucide-react";

export default function Header({ account, connect }) {
  return (
    <header className="flex justify-between items-center p-4 border-b border-slate-800">
      <div className="flex items-center gap-2 text-xl font-semibold">
        <Droplets className="text-brand" />
        Sadanand Faucet
      </div>
      <button
        onClick={connect}
        className="bg-brand px-4 py-2 rounded-xl hover:opacity-90"
      >
        {account ? account.slice(0, 6) + "..." : "Connect Wallet"}
      </button>
    </header>
  );
}