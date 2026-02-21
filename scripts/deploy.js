import hre from "hardhat";

async function main() {
  const [deployer] = await hre.ethers.getSigners();

  console.log("Deployer:", deployer.address);

  // 1️⃣ Deploy faucet placeholder first
  const Faucet = await hre.ethers.getContractFactory("TokenFaucet");
  const Token = await hre.ethers.getContractFactory("YourToken");

  // temporary token address placeholder
  const faucet = await Faucet.deploy("0x0000000000000000000000000000000000000000");
  await faucet.waitForDeployment();

  const faucetAddress = await faucet.getAddress();
  console.log("Faucet:", faucetAddress);

  // 2️⃣ Deploy token with faucet as minter
  const token = await Token.deploy(faucetAddress);
  await token.waitForDeployment();

  const tokenAddress = await token.getAddress();
  console.log("Token:", tokenAddress);

  console.log("\n=== COPY TO .env ===");
  console.log(`VITE_TOKEN_ADDRESS=${tokenAddress}`);
  console.log(`VITE_FAUCET_ADDRESS=${faucetAddress}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});