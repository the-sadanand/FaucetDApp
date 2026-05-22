import hre from "hardhat";

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deployer:", deployer.address);

  const Faucet = await hre.ethers.getContractFactory("TokenFaucet");
  const Token = await hre.ethers.getContractFactory("YourToken");

  // 1. Deploy faucet with zero address placeholder
  const faucet = await Faucet.deploy("0x0000000000000000000000000000000000000000");
  await faucet.waitForDeployment();
  const faucetAddress = await faucet.getAddress();
  console.log("Faucet deployed:", faucetAddress);

  // 2. Deploy token with faucet as authorized minter
  const token = await Token.deploy(faucetAddress);
  await token.waitForDeployment();
  const tokenAddress = await token.getAddress();
  console.log("Token deployed:", tokenAddress);

  // 3. Wire the real token into the faucet
  const tx = await faucet.setToken(tokenAddress);
  await tx.wait();
  console.log("Token registered in faucet:", tokenAddress);

  console.log("\n=== COPY TO .env ===");
  console.log(`VITE_TOKEN_ADDRESS=${tokenAddress}`);
  console.log(`VITE_FAUCET_ADDRESS=${faucetAddress}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
