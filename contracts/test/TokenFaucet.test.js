import { expect } from "chai";
import hre from "hardhat";

describe("TokenFaucet", function () {
  let token, faucet, owner, user;

  beforeEach(async () => {
    [owner, user] = await hre.ethers.getSigners();

    const Faucet = await hre.ethers.getContractFactory("TokenFaucet");
    faucet = await Faucet.deploy(owner.address);
    await faucet.waitForDeployment();

    const Token = await hre.ethers.getContractFactory("YourToken");
    token = await Token.deploy(await faucet.getAddress());
    await token.waitForDeployment();
  });

  it("allows claim", async () => {
    await faucet.connect(user).requestTokens();
    expect(await faucet.totalClaimed(user.address)).to.be.gt(0);
  });

  it("enforces cooldown", async () => {
    await faucet.connect(user).requestTokens();
    await expect(faucet.connect(user).requestTokens()).to.be.reverted;
  });

  it("pause works", async () => {
    await faucet.setPaused(true);
    await expect(faucet.connect(user).requestTokens()).to.be.reverted;
  });
});