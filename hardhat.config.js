import dotenv from "dotenv";
import "@nomicfoundation/hardhat-toolbox";

dotenv.config();

const PRIVATE_KEY = process.env.PRIVATE_KEY;
const isValidKey = PRIVATE_KEY && PRIVATE_KEY.length === 64 && /^[0-9a-fA-F]+$/.test(PRIVATE_KEY);

const config = {
  solidity: {
    version: "0.8.26",
    settings: {
      optimizer: { enabled: true, runs: 200 }
    }
  },
  paths: {
    sources:   "./contracts",
    tests:     "./test",
    cache:     "./cache",
    artifacts: "./artifacts"
  },
  networks: {
    hardhat: {},
    sepolia: {
      url:      process.env.RPC_URL || "",
      accounts: isValidKey ? [`0x${PRIVATE_KEY}`] : []
    }
  }
};

export default config;
