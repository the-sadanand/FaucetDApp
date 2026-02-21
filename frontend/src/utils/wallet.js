export async function connectWallet() {
  if (!window.ethereum) throw new Error("No wallet");
  const [addr] = await window.ethereum.request({
    method: "eth_requestAccounts"
  });
  return addr;
}