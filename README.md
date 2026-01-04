# DEX AMM Project

## Overview
This project implements a simple Decentralized Exchange (DEX) using the Automated Market Maker (AMM) model.
It allows users to provide liquidity, remove liquidity, and swap between two ERC20 tokens using the constant
product formula (x * y = k).

The project is built using Solidity, Hardhat, and Docker.

---

## Features
- Initial and subsequent liquidity provision
- Liquidity removal with proportional share calculation
- Token swaps using constant product formula (x * y = k)
- 0.3% trading fee for liquidity providers
- LP token accounting
- Comprehensive unit tests

---

## Architecture
- `DEX.sol` handles liquidity management, swaps, and pricing
- `MockERC20.sol` is a test ERC20 token used for local testing
- Hardhat is used for compiling, testing, and deployment
- Docker is used to ensure consistent execution environment

---

## Mathematical Implementation

### Constant Product Formula
The DEX follows the AMM invariant:

x * y = k

Where:
- x = reserve of token A
- y = reserve of token B

This invariant is preserved during swaps.

---

### Fee Calculation
A 0.3% fee is applied to every swap.

Formula:
amountInWithFee = amountIn × 997 / 1000

This fee benefits liquidity providers.

---

### LP Token Minting
- First liquidity provider receives LP tokens equal to amount of token A deposited
- Subsequent providers receive LP tokens proportional to their contribution

---

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- Docker and Docker Compose
- Git

---

### Installation

#### Clone Repository
```bash
git clone <your-repo-url>
cd dex-amm
