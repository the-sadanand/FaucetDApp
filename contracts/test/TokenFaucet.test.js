import { expect } from "chai";
import hre from "hardhat";

describe("TokenFaucet", function () {
  let token, faucet, owner, user, user2;

  beforeEach(async () => {
    [owner, user, user2] = await hre.ethers.getSigners();

    // Step 1: Deploy faucet with placeholder (owner.address as temp token)
    const Faucet = await hre.ethers.getContractFactory("TokenFaucet");
    faucet = await Faucet.deploy(owner.address);
    await faucet.waitForDeployment();

    // Step 2: Deploy token with faucet as authorized minter
    const Token = await hre.ethers.getContractFactory("YourToken");
    token = await Token.deploy(await faucet.getAddress());
    await token.waitForDeployment();

    // Step 3: Wire the real token into the faucet
    await faucet.setToken(await token.getAddress());
  });

  it("allows claim", async () => {
    await faucet.connect(user).requestTokens();
    expect(await faucet.totalClaimed(user.address)).to.be.gt(0);
  });

  it("mints tokens to user on claim", async () => {
    await faucet.connect(user).requestTokens();
    const balance = await token.balanceOf(user.address);
    expect(balance).to.equal(hre.ethers.parseEther("100"));
  });

  it("emits TokensClaimed event", async () => {
    const tx = faucet.connect(user).requestTokens();
    await expect(tx)
      .to.emit(faucet, "TokensClaimed")
      .withArgs(user.address, hre.ethers.parseEther("100"), await hre.ethers.provider.getBlock("latest").then(b => b.timestamp + 1));
  });

  it("emits Transfer event on mint", async () => {
    const tx = faucet.connect(user).requestTokens();
    await expect(tx)
      .to.emit(token, "Transfer")
      .withArgs(hre.ethers.ZeroAddress, user.address, hre.ethers.parseEther("100"));
  });

  it("updates lastClaimAt after claim", async () => {
    const before = await faucet.lastClaimAt(user.address);
    expect(before).to.equal(0n);
    await faucet.connect(user).requestTokens();
    const after = await faucet.lastClaimAt(user.address);
    expect(after).to.be.gt(0n);
  });

  it("updates totalClaimed after claim", async () => {
    await faucet.connect(user).requestTokens();
    expect(await faucet.totalClaimed(user.address)).to.equal(hre.ethers.parseEther("100"));
  });

  it("remainingAllowance decreases after claim", async () => {
    const before = await faucet.remainingAllowance(user.address);
    await faucet.connect(user).requestTokens();
    const after = await faucet.remainingAllowance(user.address);
    expect(after).to.be.lt(before);
  });

  it("enforces cooldown", async () => {
    await faucet.connect(user).requestTokens();
    await expect(faucet.connect(user).requestTokens()).to.be.reverted;
  });

  it("reverts cooldown with readable message", async () => {
    await faucet.connect(user).requestTokens();
    // Custom error CooldownActive is thrown
    await expect(faucet.connect(user).requestTokens())
      .to.be.revertedWithCustomError(faucet, "CooldownActive");
  });

  it("pause works", async () => {
    await faucet.setPaused(true);
    await expect(faucet.connect(user).requestTokens()).to.be.reverted;
  });

  it("paused reverts with readable message", async () => {
    await faucet.setPaused(true);
    await expect(faucet.connect(user).requestTokens())
      .to.be.revertedWith("Faucet is paused");
  });

  it("lifetime limit exceeded reverts with readable message", async () => {
    // Fast-forward claims: 10 * 100 = 1000 ether = MAX_CLAIM_AMOUNT
    for (let i = 0; i < 10; i++) {
      await hre.network.provider.send("evm_increaseTime", [86401]);
      await hre.network.provider.send("evm_mine");
      await faucet.connect(user).requestTokens();
    }
    await hre.network.provider.send("evm_increaseTime", [86401]);
    await hre.network.provider.send("evm_mine");
    await expect(faucet.connect(user).requestTokens())
      .to.be.revertedWith("Lifetime claim limit exceeded");
  });

  it("multiple users can claim independently", async () => {
    await faucet.connect(user).requestTokens();
    await faucet.connect(user2).requestTokens();

    const bal1 = await token.balanceOf(user.address);
    const bal2 = await token.balanceOf(user2.address);
    expect(bal1).to.equal(hre.ethers.parseEther("100"));
    expect(bal2).to.equal(hre.ethers.parseEther("100"));
  });

  it("canClaim returns false after claim (cooldown)", async () => {
    await faucet.connect(user).requestTokens();
    expect(await faucet.canClaim(user.address)).to.equal(false);
  });

  it("canClaim returns true initially", async () => {
    expect(await faucet.canClaim(user.address)).to.equal(true);
  });

  it("token transfer works after claiming", async () => {
    await faucet.connect(user).requestTokens();
    const amount = hre.ethers.parseEther("10");
    await token.connect(user).transfer(user2.address, amount);
    expect(await token.balanceOf(user2.address)).to.equal(amount);
  });

  it("isPaused returns correct state", async () => {
    expect(await faucet.isPaused()).to.equal(false);
    await faucet.setPaused(true);
    expect(await faucet.isPaused()).to.equal(true);
  });

  it("only admin can pause", async () => {
    await expect(faucet.connect(user).setPaused(true))
      .to.be.revertedWithCustomError(faucet, "NotAdmin");
  });

  it("only admin can setToken", async () => {
    await expect(faucet.connect(user).setToken(await token.getAddress()))
      .to.be.revertedWithCustomError(faucet, "NotAdmin");
  });
});
