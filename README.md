# DEX AMM Project (Decentralized Exchange – Automated Market Maker)

## 📌 Project Overview

This project implements a **Decentralized Exchange (DEX)** using the **Automated Market Maker (AMM)** model, similar to Uniswap v2.  
The DEX allows users to:

- Add liquidity to a token pool
- Remove liquidity proportionally
- Swap between two ERC20 tokens
- Earn fees as liquidity providers

The entire project is built using **Solidity**, **Hardhat**, **JavaScript tests**, and **Docker** for reproducible execution.

This project was developed step by step, starting from contract design, implementing core AMM logic, writing unit tests, and finally containerizing the application.

---

## 🧠 How This Project Was Built (Development Process)

### 1. Project Setup
- Created a clean repository structure using Hardhat
- Configured `package.json` and `hardhat.config.js`
- Installed OpenZeppelin contracts for ERC20 support

### 2. Smart Contract Development
- Implemented a mock ERC20 token (`MockERC20.sol`) for testing
- Implemented the main DEX contract (`DEX.sol`) with:
  - Liquidity management
  - Swap functionality
  - Price calculation
  - Fee handling

### 3. AMM Logic Implementation
- Used **constant product formula**:  
  `x × y = k`
- Implemented a **0.3% trading fee**
- Ensured reserves update correctly after each operation
- Maintained proportional LP token accounting

### 4. Testing
- Wrote comprehensive **Hardhat unit tests**
- Covered:
  - Initial and subsequent liquidity provision
  - Partial and full liquidity removal
  - Token swaps (A → B and B → A)
  - Price calculation updates
  - Edge cases and invalid operations
- Achieved **100% passing tests (13 tests)**

### 5. Dockerization
- Added Dockerfile and docker-compose configuration
- Ensured the project runs consistently on any machine
- Docker automatically installs dependencies and runs tests

---

## ✨ Features

- Automated Market Maker (AMM)
- Liquidity provision & removal
- Token swaps with constant product formula
- 0.3% swap fee for liquidity providers
- LP token accounting (internal)
- Full test coverage
- Dockerized environment

---

## 🏗️ Architecture

```

dex-amm/
├── contracts/
│   ├── DEX.sol
│   └── MockERC20.sol
├── test/
│   └── DEX.test.js
├── scripts/
│   └── deploy.js
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── hardhat.config.js
├── package.json
└── README.md

```

---

## 📐 Mathematical Model

### Constant Product Formula
```

reserveA × reserveB = k

```

This invariant ensures liquidity balance and automatic price discovery.

---

### Fee Calculation (0.3%)
```

amountInWithFee = amountIn × 997 / 1000

```

The fee increases pool value, benefiting liquidity providers.

---

### LP Token Minting Logic
- **First provider**: LP tokens = amount of token A
- **Subsequent providers**: LP tokens minted proportionally

---

## 🧪 Testing Details

All tests are written using **Hardhat + Chai**.

Test coverage includes:
- Liquidity management
- Token swaps
- Price calculations
- Edge cases and invalid inputs

Final test result:
```

13 passing

````

---

## 🐳 Running the Project (Docker – Recommended)

### Prerequisites
- Docker
- Docker Compose

### Run
```bash
docker-compose up --build
````

This will:

* Build the container
* Install dependencies
* Compile contracts
* Run all tests automatically

---

## 💻 Running Locally (Without Docker)

### Prerequisites

* Node.js (v18+)
* npm

```bash
npm install
npx hardhat compile
npx hardhat test
```

---

## 🔐 Security Considerations

* Input validation using `require`
* Reverts on invalid liquidity or swaps
* Prevents removing more liquidity than owned
* Uses OpenZeppelin ERC20 standards

---

## ⚠️ Known Limitations

* No frontend UI
* No external price oracle
* Simplified LP token implementation
* Not deployed to mainnet

---

## 🚀 Future Improvements

* Frontend using React + Ethers.js
* Deployment to testnet
* Advanced LP token contract
* Slippage protection
* Reentrancy guards

---

## ✅ Conclusion

This project demonstrates a complete implementation of a DEX AMM system, including smart contracts, testing, and Docker-based execution.
It follows best practices in Solidity development and provides a strong foundation for further blockchain application development.
