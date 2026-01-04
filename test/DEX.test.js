const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("DEX", function () {
  let dex, tokenA, tokenB;
  let owner, addr1, addr2;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();

    const MockERC20 = await ethers.getContractFactory("MockERC20");
    tokenA = await MockERC20.deploy("Token A", "TKA");
    tokenB = await MockERC20.deploy("Token B", "TKB");

    const DEX = await ethers.getContractFactory("DEX");
    dex = await DEX.deploy(tokenA.address, tokenB.address);

    await tokenA.approve(dex.address, ethers.utils.parseEther("1000000"));
    await tokenB.approve(dex.address, ethers.utils.parseEther("1000000"));
  });

  describe("Liquidity Management", function () {
    it("should allow initial liquidity provision", async function () {
      const amountA = ethers.utils.parseEther("100");
      const amountB = ethers.utils.parseEther("200");

      await dex.addLiquidity(amountA, amountB);

      const reserves = await dex.getReserves();
      expect(reserves[0]).to.equal(amountA);
      expect(reserves[1]).to.equal(amountB);
    });
        it("should mint correct LP tokens for first provider", async function () {
      const amountA = ethers.utils.parseEther("100");
      const amountB = ethers.utils.parseEther("200");

      await dex.addLiquidity(amountA, amountB);

      const totalLiquidity = await dex.totalLiquidity();
      const providerLiquidity = await dex.liquidity(owner.address);

      expect(totalLiquidity).to.equal(amountA);
      expect(providerLiquidity).to.equal(amountA);
    });

    it("should allow subsequent liquidity additions", async function () {
      const amountA1 = ethers.utils.parseEther("100");
      const amountB1 = ethers.utils.parseEther("200");

      await dex.addLiquidity(amountA1, amountB1);

      const amountA2 = ethers.utils.parseEther("50");
      const amountB2 = ethers.utils.parseEther("100");

      await dex.addLiquidity(amountA2, amountB2);

      const reserves = await dex.getReserves();
      expect(reserves[0]).to.equal(amountA1.add(amountA2));
      expect(reserves[1]).to.equal(amountB1.add(amountB2));
    });

    it("should maintain price ratio on liquidity addition", async function () {
      const amountA1 = ethers.utils.parseEther("100");
      const amountB1 = ethers.utils.parseEther("200");

      await dex.addLiquidity(amountA1, amountB1);

      const priceBefore = await dex.getPrice();

      const amountA2 = ethers.utils.parseEther("50");
      const amountB2 = ethers.utils.parseEther("100");

      await dex.addLiquidity(amountA2, amountB2);

      const priceAfter = await dex.getPrice();

      expect(priceAfter).to.equal(priceBefore);
    });
        it("should allow partial liquidity removal", async function () {
      const amountA = ethers.utils.parseEther("100");
      const amountB = ethers.utils.parseEther("200");

      await dex.addLiquidity(amountA, amountB);

      const liquidityToRemove = ethers.utils.parseEther("50");

      await dex.removeLiquidity(liquidityToRemove);

      const reserves = await dex.getReserves();

      expect(reserves[0]).to.equal(ethers.utils.parseEther("50"));
      expect(reserves[1]).to.equal(ethers.utils.parseEther("100"));
    });
        it("should return correct token amounts on liquidity removal", async function () {
      const amountA = ethers.utils.parseEther("100");
      const amountB = ethers.utils.parseEther("200");

      await dex.addLiquidity(amountA, amountB);

      const balanceABefore = await tokenA.balanceOf(owner.address);
      const balanceBBefore = await tokenB.balanceOf(owner.address);

      const liquidityToRemove = ethers.utils.parseEther("50");
      await dex.removeLiquidity(liquidityToRemove);

      const balanceAAfter = await tokenA.balanceOf(owner.address);
      const balanceBAfter = await tokenB.balanceOf(owner.address);

      expect(balanceAAfter.sub(balanceABefore)).to.equal(
        ethers.utils.parseEther("50")
      );
      expect(balanceBAfter.sub(balanceBBefore)).to.equal(
        ethers.utils.parseEther("100")
      );
    });
        it("should revert when removing more liquidity than owned", async function () {
      const amountA = ethers.utils.parseEther("100");
      const amountB = ethers.utils.parseEther("200");

      await dex.addLiquidity(amountA, amountB);

      await expect(
        dex.removeLiquidity(ethers.utils.parseEther("200"))
      ).to.be.revertedWith("Not enough liquidity");
    });

  });
    describe("Token Swaps", function () {
    beforeEach(async function () {
      // Add initial liquidity before each swap test
      await dex.addLiquidity(
        ethers.utils.parseEther("100"),
        ethers.utils.parseEther("200")
      );
    });

    it("should swap token A for token B", async function () {
      const amountAIn = ethers.utils.parseEther("10");

      const balanceBBefore = await tokenB.balanceOf(owner.address);

      await dex.swapAForB(amountAIn);

      const balanceBAfter = await tokenB.balanceOf(owner.address);

      expect(balanceBAfter).to.be.gt(balanceBBefore);
    });

    it("should swap token B for token A", async function () {
      const amountBIn = ethers.utils.parseEther("10");

      const balanceABefore = await tokenA.balanceOf(owner.address);

      await dex.swapBForA(amountBIn);

      const balanceAAfter = await tokenA.balanceOf(owner.address);

      expect(balanceAAfter).to.be.gt(balanceABefore);
    });

    it("should revert on zero swap amount", async function () {
      await expect(
        dex.swapAForB(0)
      ).to.be.revertedWith("Invalid swap amount");
    });
  });
    describe("Price Calculations", function () {
    it("should return correct initial price", async function () {
      await dex.addLiquidity(
        ethers.utils.parseEther("100"),
        ethers.utils.parseEther("200")
      );

      const price = await dex.getPrice();

      // price = reserveB / reserveA = 200 / 100 = 2
      expect(price).to.equal(ethers.utils.parseEther("2"));
    });

    it("should update price after swaps", async function () {
      await dex.addLiquidity(
        ethers.utils.parseEther("100"),
        ethers.utils.parseEther("200")
      );

      const priceBefore = await dex.getPrice();

      await dex.swapAForB(ethers.utils.parseEther("10"));

      const priceAfter = await dex.getPrice();

      expect(priceAfter).to.not.equal(priceBefore);
    });

    it("should handle price queries with zero reserves gracefully", async function () {
      const price = await dex.getPrice();
      expect(price).to.equal(0);
    });
  });

});
