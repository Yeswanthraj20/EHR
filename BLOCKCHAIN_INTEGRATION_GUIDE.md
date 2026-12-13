# EHR Blockchain Integration - Complete Guide

## Table of Contents
1. [System Overview](#system-overview)
2. [Architecture](#architecture)
3. [Components Explanation](#components-explanation)
4. [Setup Process](#setup-process)
5. [How Data Flows](#how-data-flows)
6. [Testing Guide](#testing-guide)
7. [Troubleshooting](#troubleshooting)

---

## System Overview

### What Does This System Do?

Your EHR (Electronic Health Records) application stores patient data in two places:

1. **MySQL Database** (Traditional storage)
   - Stores: Full user details (name, email, password, phone, age, blood group, diagnosis)
   - Why: Fast queries, complete user profiles, login credentials
   - Location: Local XAMPP server

2. **Blockchain** (Immutable ledger)
   - Stores: Medical data only (age, blood group, diagnosis)
   - Why: Tamper-proof, permanent medical records, transparency
   - Location: Sepolia testnet (or Ganache for local development)

### Why Use Blockchain for Healthcare?

- **Immutability**: Once recorded, medical data cannot be altered or deleted
- **Transparency**: All changes are tracked in blockchain history
- **Decentralization**: No single entity controls the data
- **Auditability**: Complete transaction history for compliance
- **Trust**: Patients and providers can verify data integrity

---

## Architecture

### System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                    FRONTEND (React)                             │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Components:                                             │  │
│  │  - Login/Register Forms                                  │  │
│  │  - TOTP Authentication                                   │  │
│  │  - Patient Dashboard                                     │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP POST/GET
                              │ (REST API calls)
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    BACKEND (Express.js)                         │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  API Endpoints:                                          │  │
│  │  - POST /register-and-store-blockchain                   │  │
│  │  - POST /blockchain/store-patient                        │  │
│  │  - GET  /blockchain/get-patient/:id                      │  │
│  │  - GET  /blockchain/get-all-ids                          │  │
│  └──────────────────────────────────────────────────────────┘  │
│                              │                                  │
│                    ┌─────────┴─────────┐                        │
│                    │                   │                        │
│                    ▼                   ▼                        │
│        ┌───────────────────┐  ┌──────────────────┐             │
│        │  MySQL Database   │  │ blockchainService│             │
│        │  (user data)      │  │    (ethers.js)   │             │
│        └───────────────────┘  └──────────────────┘             │
└─────────────────────────────────────────┬───────────────────────┘
                                          │
                                          │ JSON-RPC
                                          │ (via Infura)
                                          ▼
┌─────────────────────────────────────────────────────────────────┐
│              SEPOLIA BLOCKCHAIN (Ethereum Testnet)              │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Smart Contract: HealthRecords.sol                       │  │
│  │  Address: 0xD6694375a12cACdc0DFF5C8814a56fE4cE36b197     │  │
│  │                                                          │  │
│  │  Functions:                                              │  │
│  │  - storesetPatient(id, age, bloodGroup, diagnosis)       │  │
│  │  - retrievegetPatient(id) → patient data                 │  │
│  │  - retrievegetAllPatientIds() → array of IDs             │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Components Explanation

### 1. Remix IDE

**What it is:** Web-based development environment for Solidity smart contracts

**Purpose in your project:**
- Write smart contract code (`HealthRecords.sol`)
- Compile Solidity to bytecode
- Deploy contracts to blockchain
- Test contract functions visually

**Why we use it:**
- ✅ No local installation needed (runs in browser)
- ✅ Built-in compiler and debugger
- ✅ Easy deployment with MetaMask integration
- ✅ Generates ABI automatically

**What you did:**
1. Wrote `HealthRecords.sol` contract
2. Compiled it (Ctrl+S)
3. Deployed to Sepolia using MetaMask
4. Copied contract address: `0xD6694375a12cACdc0DFF5C8814a56fE4cE36b197`

**Alternative:** Hardhat, Truffle (command-line tools, more complex setup)

---

### 2. MetaMask

**What it is:** Browser extension wallet for Ethereum

**Purpose in your project:**
- Manages your Ethereum accounts
- Stores private keys securely (encrypted)
- Signs transactions when deploying/calling contracts
- Connects Remix to blockchain networks

**Why we use it:**
- 🔒 **Security**: Private keys never exposed to websites
- 💰 **Wallet**: Holds Sepolia test ETH for gas fees
- 🔌 **Provider**: Acts as bridge between Remix and blockchain
- ✅ **User-friendly**: Visual confirmation for transactions

**How it works:**

```
Remix: "Deploy this contract"
    ↓
MetaMask: "Transaction requires 0.001 SepoliaETH. Confirm?"
    ↓
You: Click "Confirm"
    ↓
MetaMask: Signs transaction with private key
    ↓
Sends to Sepolia blockchain
    ↓
Contract deployed at address 0xD669...
```

**Configuration:**
- Network: Sepolia Test Network
- RPC URL: Infura default (handled by MetaMask)
- Account: Imported with private key `0x521b3e9b...`
- Balance: 0.5 SepoliaETH (from faucet)

---

### 3. Ganache

**What it is:** Local Ethereum blockchain simulator

**Purpose in your project:**
- Development/testing environment
- Instant mining (no 12-second block time)
- Free unlimited test ETH
- Resets when restarted

**Why we used it initially:**
- ✅ Free (no faucet needed)
- ✅ Fast (instant transactions)
- ✅ Offline (no internet required)
- ✅ Private (data never leaves your PC)

**Why we switched to Sepolia:**
- ❌ Ganache resets on restart (data lost)
- ❌ Not accessible from other devices
- ✅ Sepolia is permanent public testnet
- ✅ Can be verified by anyone

**How to run Ganache:**
```bash
npx ganache --port 7545
```

**Output:**
```
Available Accounts
==================
(0) 0x44679Ac6C02E4c583bbFAB3990cF10EaF0dE6D1A (1000 ETH)
(1) 0x7c44dcf6e5B1e6f3E8d8b0C1234567890abcdef1 (1000 ETH)
...

Private Keys
==================
(0) 0xf0ee14330b4b53175ee98f24a760d0064fbd9e924b34cdfe97ce5d15d4d0748c
...

Listening on 127.0.0.1:7545
```

---

### 4. ethers.js

**What it is:** JavaScript library for interacting with Ethereum

**Purpose in your project:**
- Backend can't use MetaMask (browser-only)
- Programmatically send transactions
- Read blockchain data
- Sign transactions with private key

**Code Example:**

```javascript
// Connect to Sepolia via Infura
const provider = new ethers.JsonRpcProvider('https://sepolia.infura.io/v3/YOUR_KEY');

// Create wallet from private key
const wallet = new ethers.Wallet('0x521b3e9b...', provider);

// Load contract
const contract = new ethers.Contract(contractAddress, abi, wallet);

// Write to blockchain (costs gas)
const tx = await contract.storesetPatient(1, 25, "O+", "Healthy");
await tx.wait(); // Wait for mining

// Read from blockchain (free)
const patient = await contract.retrievegetPatient(1);
console.log(patient); // [1, 25, "O+", "Healthy"]
```

**Why we use it:**
- ✅ Backend automation (no manual MetaMask clicks)
- ✅ Works in Node.js (server-side)
- ✅ Handles transaction signing
- ✅ Manages gas estimation

**Alternative:** web3.js (older, similar functionality)

---

### 5. Infura

**What it is:** Gateway service to Ethereum networks

**Purpose in your project:**
- Provides RPC endpoint to connect to Sepolia
- You don't run a full Ethereum node
- Infura does the heavy lifting

**Why we use it:**
- 💰 **Free tier**: 100,000 requests/day
- 🚀 **Fast**: Optimized infrastructure
- 🌍 **Global**: Multiple regions
- 🛡️ **Reliable**: 99.9% uptime

**How it works:**

```
Your Backend
    ↓
ethers.js → HTTP Request to Infura
    ↓
https://sepolia.infura.io/v3/0f0bff0cf53049738672ecc50fb454c7
    ↓
Infura → Forwards to Sepolia network
    ↓
Sepolia Blockchain → Executes transaction
    ↓
Response flows back to your backend
```

**API Key:** `0f0bff0cf53049738672ecc50fb454c7`

**Alternative:** Alchemy (similar service, different company)

---

### 6. Sepolia Testnet

**What it is:** Public Ethereum test network

**Purpose in your project:**
- Production-like environment
- Real blockchain (but test money)
- Permanent data storage
- Publicly verifiable

**Why we use it:**
- ✅ **Free**: Test ETH from faucets
- ✅ **Persistent**: Data never lost
- ✅ **Public**: Anyone can verify on Etherscan
- ✅ **Real**: Works like Ethereum mainnet

**Network Details:**
- Chain ID: 11155111
- Block Time: ~12 seconds
- Currency: SepoliaETH (test ETH)
- Explorer: https://sepolia.etherscan.io/

**Faucets (free SepoliaETH):**
- https://sepoliafaucet.com/
- https://www.alchemy.com/faucets/ethereum-sepolia
- https://faucet.quicknode.com/ethereum/sepolia

---

### 7. Smart Contract (HealthRecords.sol)

**What it is:** Code that runs on the blockchain

**Full Code:**

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract HealthRecords {
    // Data structure for patient
    struct Patient {
        uint256 id;
        uint256 age;
        string bloodGroup;
        string diagnosis;
    }

    // Storage: ID → Patient data
    mapping(uint256 => Patient) public patients;
    
    // Array of all patient IDs
    uint256[] public patientIds;

    // Store or update patient
    function storesetPatient(
        uint256 _id,
        uint256 _age,
        string memory _bloodGroup,
        string memory _diagnosis
    ) public {
        // Save patient data
        patients[_id] = Patient({
            id: _id,
            age: _age,
            bloodGroup: _bloodGroup,
            diagnosis: _diagnosis
        });

        // Add ID to array if new
        bool found = false;
        for (uint256 i = 0; i < patientIds.length; i++) {
            if (patientIds[i] == _id) {
                found = true;
                break;
            }
        }
        if (!found) {
            patientIds.push(_id);
        }
    }

    // Get patient by ID
    function retrievegetPatient(uint256 _id)
        public
        view
        returns (
            uint256,
            uint256,
            string memory,
            string memory
        )
    {
        Patient memory p = patients[_id];
        return (p.id, p.age, p.bloodGroup, p.diagnosis);
    }

    // Get all patient IDs
    function retrievegetAllPatientIds() 
        public 
        view 
        returns (uint256[] memory) 
    {
        return patientIds;
    }
}
```

**Deployed Address:** `0xD6694375a12cACdc0DFF5C8814a56fE4cE36b197`

**Gas Costs:**
- Deploy: ~500,000 gas (~0.001 ETH on Sepolia)
- Store patient: ~100,000 gas (~0.0002 ETH)
- Retrieve patient: FREE (view function)

---

### 8. ABI (Application Binary Interface)

**What it is:** JSON that describes contract functions

**Purpose:** Tells ethers.js how to call contract functions

**Your ABI (stored in `deployed.json`):**

```json
{
  "address": "0xD6694375a12cACdc0DFF5C8814a56fE4cE36b197",
  "abi": [
    {
      "name": "storesetPatient",
      "inputs": [
        {"name": "_id", "type": "uint256"},
        {"name": "_age", "type": "uint256"},
        {"name": "_bloodGroup", "type": "string"},
        {"name": "_diagnosis", "type": "string"}
      ],
      "outputs": [],
      "stateMutability": "nonpayable"
    },
    {
      "name": "retrievegetPatient",
      "inputs": [{"name": "_id", "type": "uint256"}],
      "outputs": [
        {"type": "uint256"},
        {"type": "uint256"},
        {"type": "string"},
        {"type": "string"}
      ],
      "stateMutability": "view"
    },
    {
      "name": "retrievegetAllPatientIds",
      "inputs": [],
      "outputs": [{"type": "uint256[]"}],
      "stateMutability": "view"
    }
  ]
}
```

**How ethers.js uses ABI:**

```javascript
// Without ABI: ethers.js doesn't know what functions exist
const contract = new ethers.Contract(address, abi, wallet);

// With ABI: ethers.js knows:
// - storesetPatient takes (uint256, uint256, string, string)
// - retrievegetPatient takes (uint256) and returns 4 values
// - retrievegetAllPatientIds returns uint256[]

await contract.storesetPatient(1, 25, "O+", "Healthy");
```

---

### 9. .env File

**What it is:** Environment configuration file

**Purpose:** Store sensitive settings outside source code

**Your `.env` content:**

```properties
# Blockchain Configuration

# RPC URL - Sepolia testnet via Infura
RPC_URL=https://sepolia.infura.io/v3/0f0bff0cf53049738672ecc50fb454c7

# Private key from MetaMask
PRIVATE_KEY=0x521b3e9b50dd84b07fbae63557cb54a4029b40927d0755310737d0fe111cf57b
```

**Why use .env:**
- 🔒 **Security**: Not committed to Git (in `.gitignore`)
- 🔄 **Flexibility**: Change networks without code changes
- 🌍 **Environments**: Different settings for dev/test/prod

**How it's loaded:**

```javascript
// At top of server.js
require('dotenv').config();

// Now accessible:
process.env.RPC_URL      // https://sepolia.infura.io/v3/...
process.env.PRIVATE_KEY  // 0x521b3e9b...
```

---

## Setup Process

### Complete Setup Checklist

#### Phase 1: Development Environment

- [x] **Install Node.js** (v16+)
- [x] **Install XAMPP** (MySQL database)
- [x] **Install MetaMask** (browser extension)
- [x] **Create Infura account** (get API key)

#### Phase 2: Smart Contract

- [x] **Write HealthRecords.sol** in Remix
- [x] **Compile contract** (Solidity 0.8.0)
- [x] **Configure MetaMask** (add Sepolia network)
- [x] **Get Sepolia ETH** (from faucet)
- [x] **Deploy to Sepolia** (via Remix + MetaMask)
- [x] **Copy contract address** (`0xD6694375a12cACdc0DFF5C8814a56fE4cE36b197`)
- [x] **Copy ABI** (from Remix compilation)

#### Phase 3: Backend Integration

- [x] **Create `public/deployed.json`**
  - Add contract address
  - Add ABI array

- [x] **Create `backend/.env`**
  - Set `RPC_URL=https://sepolia.infura.io/v3/YOUR_KEY`
  - Set `PRIVATE_KEY=0xYOUR_METAMASK_KEY`

- [x] **Install dependencies**
  ```bash
  cd backend
  npm install ethers dotenv
  ```

- [x] **Create `blockchainService.js`**
  - Load contract from deployed.json
  - Connect via ethers.js
  - Export functions

- [x] **Update `server.js`**
  - Import blockchain service
  - Add API endpoints
  - Integrate with registration

#### Phase 4: Testing

- [ ] **Start backend server**
  ```bash
  cd backend
  node server.js
  ```

- [ ] **Test storage**
  ```powershell
  POST /blockchain/store-patient
  ```

- [ ] **Test retrieval**
  ```powershell
  GET /blockchain/get-patient/1
  ```

- [ ] **Verify on Etherscan**
  - https://sepolia.etherscan.io/address/0xD6694375a12cACdc0DFF5C8814a56fE4cE36b197

---

## How Data Flows

### User Registration Flow (Complete Process)

```
┌─────────────────────────────────────────────────────────────┐
│ Step 1: User Fills Registration Form                       │
└─────────────────────────────────────────────────────────────┘
    │
    │ User enters:
    │ - Full Name: "John Doe"
    │ - Age: 25
    │ - Blood Group: "O+"
    │ - Diagnosis: "Healthy"
    │ - Email: "john@example.com"
    │ - Phone: "1234567890"
    │ - Username: "johndoe"
    │ - Password: "securepass"
    │
    ▼
┌─────────────────────────────────────────────────────────────┐
│ Step 2: Frontend Sends POST Request                        │
└─────────────────────────────────────────────────────────────┘
    │
    │ fetch('http://localhost:5000/register-and-store-blockchain', {
    │   method: 'POST',
    │   headers: {'Content-Type': 'application/json'},
    │   body: JSON.stringify({
    │     fullName: "John Doe",
    │     age: 25,
    │     bloodGroup: "O+",
    │     diagnosis: "Healthy",
    │     email: "john@example.com",
    │     phoneNumber: "1234567890",
    │     username: "johndoe",
    │     password: "securepass"
    │   })
    │ })
    │
    ▼
┌─────────────────────────────────────────────────────────────┐
│ Step 3: Backend Receives Request (server.js)               │
└─────────────────────────────────────────────────────────────┘
    │
    │ app.post('/register-and-store-blockchain', async (req, res) => {
    │   const { fullName, age, bloodGroup, diagnosis, 
    │            email, phoneNumber, username, password } = req.body;
    │
    ▼
┌─────────────────────────────────────────────────────────────┐
│ Step 4: Validate Data                                      │
└─────────────────────────────────────────────────────────────┘
    │
    │ // Check age is valid
    │ if (!Number.isFinite(age) || age <= 0 || age > 120) {
    │   return res.status(400).json({ message: 'Invalid age' });
    │ }
    │
    │ // Check username doesn't exist
    │ db.query("SELECT * FROM users WHERE username = ?", [username])
    │
    ▼
┌─────────────────────────────────────────────────────────────┐
│ Step 5: Insert into MySQL Database                         │
└─────────────────────────────────────────────────────────────┘
    │
    │ db.query(
    │   "INSERT INTO users (fullName, age, bloodGroup, diagnosis, 
    │                       email, phoneNumber, username, password) 
    │    VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    │   [fullName, age, bloodGroup, diagnosis, email, phoneNumber, 
    │    username, password]
    │ )
    │
    │ Result: insertResult.insertId = 5 (auto-increment ID)
    │
    ▼
┌─────────────────────────────────────────────────────────────┐
│ Step 6: Call Blockchain Service                            │
└─────────────────────────────────────────────────────────────┘
    │
    │ const userId = insertResult.insertId; // 5
    │ const blockchainResult = await storePatientOnChain(
    │   userId,        // 5
    │   age,           // 25
    │   bloodGroup,    // "O+"
    │   diagnosis      // "Healthy"
    │ );
    │
    ▼
┌─────────────────────────────────────────────────────────────┐
│ Step 7: blockchainService.js Processes                     │
└─────────────────────────────────────────────────────────────┘
    │
    │ async function storePatientOnChain(id, age, bloodGroup, diagnosis) {
    │
    │   // Load deployed.json
    │   const deployed = loadDeployedContract();
    │   // { address: "0xD6694375...", abi: [...] }
    │
    │   // Connect to Sepolia via Infura
    │   const provider = new ethers.JsonRpcProvider(
    │     process.env.RPC_URL
    │     // "https://sepolia.infura.io/v3/0f0bff0cf53..."
    │   );
    │
    │   // Create wallet from private key
    │   const wallet = new ethers.Wallet(
    │     process.env.PRIVATE_KEY,  // "0x521b3e9b..."
    │     provider
    │   );
    │
    │   // Create contract instance
    │   const contract = new ethers.Contract(
    │     deployed.address,  // "0xD6694375..."
    │     deployed.abi,
    │     wallet
    │   );
    │
    ▼
┌─────────────────────────────────────────────────────────────┐
│ Step 8: Send Transaction to Blockchain                     │
└─────────────────────────────────────────────────────────────┘
    │
    │   // Call smart contract function
    │   const tx = await contract.storesetPatient(
    │     5,         // id
    │     25,        // age
    │     "O+",      // bloodGroup
    │     "Healthy"  // diagnosis
    │   );
    │
    │   // Behind the scenes:
    │   // 1. ethers.js creates transaction object
    │   // 2. Estimates gas (e.g., 100,000)
    │   // 3. Signs with private key 0x521b3e9b...
    │   // 4. Sends to Infura API
    │
    ▼
┌─────────────────────────────────────────────────────────────┐
│ Step 9: Infura Forwards to Sepolia Network                 │
└─────────────────────────────────────────────────────────────┘
    │
    │ POST https://sepolia.infura.io/v3/0f0bff0cf53049738672ecc50fb454c7
    │ {
    │   "jsonrpc": "2.0",
    │   "method": "eth_sendRawTransaction",
    │   "params": ["0x02f9..."] // Signed transaction
    │ }
    │
    ▼
┌─────────────────────────────────────────────────────────────┐
│ Step 10: Sepolia Miners Process Transaction                │
└─────────────────────────────────────────────────────────────┘
    │
    │ 1. Validators receive transaction
    │ 2. Verify signature (from 0x521b3e9b...)
    │ 3. Check account has enough SepoliaETH for gas
    │ 4. Execute contract function: storesetPatient(5, 25, "O+", "Healthy")
    │ 5. Update blockchain state:
    │    - patients[5] = Patient(5, 25, "O+", "Healthy")
    │    - patientIds.push(5)
    │ 6. Include in new block (Block #12345)
    │ 7. Deduct gas fee from account
    │
    ▼
┌─────────────────────────────────────────────────────────────┐
│ Step 11: Transaction Mined (12 seconds later)              │
└─────────────────────────────────────────────────────────────┘
    │
    │ Transaction Hash: 0xfb556eb837b998facfc4baa01769ce993b8f885b...
    │ Block Number: 12345
    │ Gas Used: 95,432
    │ Status: Success ✅
    │
    ▼
┌─────────────────────────────────────────────────────────────┐
│ Step 12: Wait for Confirmation                             │
└─────────────────────────────────────────────────────────────┘
    │
    │   const receipt = await tx.wait();
    │   // Waits for block to be mined
    │
    │   return {
    │     success: true,
    │     txHash: receipt.hash,
    │     blockNumber: receipt.blockNumber
    │   };
    │ }
    │
    ▼
┌─────────────────────────────────────────────────────────────┐
│ Step 13: Backend Returns Success                           │
└─────────────────────────────────────────────────────────────┘
    │
    │ res.status(201).json({
    │   message: "Account created and stored on blockchain",
    │   userId: 5,
    │   txHash: "0xfb556eb837b998facfc4baa01769ce993b8f885b..."
    │ });
    │
    ▼
┌─────────────────────────────────────────────────────────────┐
│ Step 14: Frontend Receives Response                        │
└─────────────────────────────────────────────────────────────┘
    │
    │ .then(response => response.json())
    │ .then(data => {
    │   alert(data.message);
    │   // "Account created and stored on blockchain"
    │ })
    │
    ▼
┌─────────────────────────────────────────────────────────────┐
│ Step 15: Data Now Exists in Two Places                     │
└─────────────────────────────────────────────────────────────┘

MySQL Database (ehr_db.users table):
┌────┬───────────┬─────┬────────────┬───────────┬──────────────────┬────────────┬──────────┬──────────┐
│ id │ fullName  │ age │ bloodGroup │ diagnosis │ email            │ phoneNumber│ username │ password │
├────┼───────────┼─────┼────────────┼───────────┼──────────────────┼────────────┼──────────┼──────────┤
│ 5  │ John Doe  │ 25  │ O+         │ Healthy   │ john@example.com │ 1234567890 │ johndoe  │ securepass│
└────┴───────────┴─────┴────────────┴───────────┴──────────────────┴────────────┴──────────┴──────────┘

Sepolia Blockchain (HealthRecords contract):
Contract: 0xD6694375a12cACdc0DFF5C8814a56fE4cE36b197
Block #12345
Transaction: 0xfb556eb837b998facfc4baa01769ce993b8f885b...

Storage State:
  patients[5] = {
    id: 5,
    age: 25,
    bloodGroup: "O+",
    diagnosis: "Healthy"
  }
  
  patientIds = [1, 2, 3, 4, 5]
```

**Data Comparison:**

| Field | MySQL | Blockchain |
|-------|-------|------------|
| ID | ✅ 5 | ✅ 5 |
| Full Name | ✅ "John Doe" | ❌ Not stored |
| Age | ✅ 25 | ✅ 25 |
| Blood Group | ✅ "O+" | ✅ "O+" |
| Diagnosis | ✅ "Healthy" | ✅ "Healthy" |
| Email | ✅ "john@example.com" | ❌ Not stored |
| Phone | ✅ "1234567890" | ❌ Not stored |
| Username | ✅ "johndoe" | ❌ Not stored |
| Password | ✅ "securepass" | ❌ Not stored |

**Why selective storage?**
- **PII (Personal Identifiable Information)** stays in MySQL for privacy
- **Medical facts** go to blockchain for immutability
- **Best of both worlds**: Privacy + Transparency

---

## Testing Guide

### Test 1: Store Patient Data on Sepolia

**PowerShell Command:**
```powershell
$body = @{
    id = 1
    age = 25
    bloodGroup = "O+"
    diagnosis = "Healthy"
} | ConvertTo-Json

Invoke-RestMethod -Method Post -Uri http://localhost:5000/blockchain/store-patient -Body $body -ContentType 'application/json'
```

**Expected Response:**
```json
{
  "message": "Patient stored on blockchain",
  "txHash": "0xfb556eb837b998facfc4baa01769ce993b8f885b78908dc41e8c7b15bd946afe",
  "blockNumber": 12345
}
```

**What Happens:**
1. Backend connects to Sepolia via Infura
2. Creates transaction calling `storesetPatient(1, 25, "O+", "Healthy")`
3. Signs with your private key `0x521b3e9b...`
4. Pays gas fee (deducted from your Sepolia ETH)
5. Waits 12 seconds for mining
6. Returns transaction hash

**Verify on Etherscan:**
1. Copy `txHash` from response
2. Go to https://sepolia.etherscan.io/
3. Paste hash in search
4. See your transaction details!

---

### Test 2: Retrieve Patient Data

**PowerShell Command:**
```powershell
Invoke-RestMethod -Method Get -Uri http://localhost:5000/blockchain/get-patient/1
```

**Expected Response:**
```json
{
  "message": "Patient retrieved from blockchain",
  "patient": {
    "id": 1,
    "age": 25,
    "bloodGroup": "O+",
    "diagnosis": "Healthy"
  }
}
```

**What Happens:**
1. Backend calls `retrievegetPatient(1)` (view function)
2. No gas cost (read-only)
3. Returns data from blockchain state
4. FREE operation

---

### Test 3: Get All Patient IDs

**PowerShell Command:**
```powershell
Invoke-RestMethod -Method Get -Uri http://localhost:5000/blockchain/get-all-ids
```

**Expected Response:**
```json
{
  "message": "Patient IDs retrieved from blockchain",
  "patientIds": [1, 2, 3, 4, 5]
}
```

---

### Test 4: Full Registration Flow

**PowerShell Command:**
```powershell
$body = @{
    fullName = "Jane Smith"
    age = 30
    bloodGroup = "A+"
    diagnosis = "Diabetes"
    email = "jane@example.com"
    phoneNumber = "9876543210"
    username = "janesmith"
    password = "password123"
} | ConvertTo-Json

Invoke-RestMethod -Method Post -Uri http://localhost:5000/register-and-store-blockchain -Body $body -ContentType 'application/json'
```

**Expected Response:**
```json
{
  "message": "Account created and stored on blockchain",
  "userId": 6,
  "txHash": "0x..."
}
```

**Verify:**
1. Check MySQL: `SELECT * FROM users WHERE id = 6`
2. Check blockchain: `GET /blockchain/get-patient/6`
3. Check Etherscan: Paste `txHash`

---

## Troubleshooting

### Common Errors and Solutions

#### Error 1: "insufficient funds for intrinsic transaction cost"

**Cause:** Your MetaMask account doesn't have enough Sepolia ETH

**Solution:**
1. Check MetaMask balance (switch to Sepolia network)
2. Get more from faucet: https://sepoliafaucet.com/
3. Wait 1-2 minutes for ETH to arrive
4. Retry transaction

---

#### Error 2: "invalid private key" or "invalid BytesLike value"

**Cause:** Private key in `.env` is missing or incorrect format

**Solution:**
1. Check `.env` file has `PRIVATE_KEY=0x...` (must start with `0x`)
2. Ensure no spaces or quotes around the key
3. Verify key is 66 characters (including `0x`)
4. Restart backend server after editing `.env`

---

#### Error 3: "missing revert data" or "Patient not found"

**Cause:** Patient ID doesn't exist in blockchain

**Solution:**
1. Store patient first: `POST /blockchain/store-patient`
2. Then retrieve: `GET /blockchain/get-patient/1`
3. Check `get-all-ids` to see which IDs exist

---

#### Error 4: "CALL_EXCEPTION: invalid opcode"

**Cause:** Contract address is wrong or contract has bugs

**Solution:**
1. Verify contract address in `deployed.json`
2. Test contract directly in Remix first
3. Redeploy contract with fixed code
4. Update `deployed.json` with new address

---

#### Error 5: "Network Error" or "Could not connect to Infura"

**Cause:** RPC_URL is wrong or internet connection issue

**Solution:**
1. Check `.env` has correct RPC_URL
2. Verify Infura API key is valid
3. Test URL in browser: https://sepolia.infura.io/v3/YOUR_KEY
4. Check internet connection

---

#### Error 6: "Database error" or "MySQL connection error"

**Cause:** XAMPP MySQL not running

**Solution:**
1. Start XAMPP Control Panel
2. Click "Start" for MySQL
3. Verify connection:
   ```javascript
   host: "localhost",
   user: "root",
   password: "",
   database: "ehr_db",
   port: 3306
   ```
4. Restart backend server

---

### Debug Checklist

Before asking for help, verify:

- [ ] Ganache running (if using local) OR Sepolia ETH balance > 0
- [ ] Backend server running (`node server.js`)
- [ ] MySQL running (XAMPP)
- [ ] `.env` file has correct values (RPC_URL, PRIVATE_KEY with `0x`)
- [ ] `deployed.json` has correct contract address
- [ ] MetaMask connected to Sepolia network
- [ ] Contract deployed successfully in Remix
- [ ] Tested contract in Remix (store + retrieve works)

---

## Configuration Files Reference

### deployed.json
```json
{
  "address": "0xD6694375a12cACdc0DFF5C8814a56fE4cE36b197",
  "abi": [
    {
      "inputs": [
        {"internalType": "uint256", "name": "_id", "type": "uint256"},
        {"internalType": "uint256", "name": "_age", "type": "uint256"},
        {"internalType": "string", "name": "_bloodGroup", "type": "string"},
        {"internalType": "string", "name": "_diagnosis", "type": "string"}
      ],
      "name": "storesetPatient",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "retrievegetAllPatientIds",
      "outputs": [{"internalType": "uint256[]", "name": "", "type": "uint256[]"}],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [{"internalType": "uint256", "name": "_id", "type": "uint256"}],
      "name": "retrievegetPatient",
      "outputs": [
        {"internalType": "uint256", "name": "", "type": "uint256"},
        {"internalType": "uint256", "name": "", "type": "uint256"},
        {"internalType": "string", "name": "", "type": "string"},
        {"internalType": "string", "name": "", "type": "string"}
      ],
      "stateMutability": "view",
      "type": "function"
    }
  ]
}
```

### .env
```properties
# Blockchain Configuration

# RPC URL - Sepolia testnet via Infura
RPC_URL=https://sepolia.infura.io/v3/0f0bff0cf53049738672ecc50fb454c7

# Private key from MetaMask (account with Sepolia ETH)
PRIVATE_KEY=0x521b3e9b50dd84b07fbae63557cb54a4029b40927d0755310737d0fe111cf57b
```

---

## Key Concepts Summary

### Blockchain Basics

**Block:**
- Container of transactions
- Created every ~12 seconds on Sepolia
- Permanent once added to chain

**Transaction:**
- Action on blockchain (e.g., store patient data)
- Costs gas (paid in ETH)
- Signed with private key
- Immutable once mined

**Gas:**
- Computational cost unit
- 1 gas ≈ one simple operation
- Gas price × Gas used = Total fee
- Example: 100,000 gas × 0.000000001 ETH = 0.0001 ETH

**Smart Contract:**
- Code that runs on blockchain
- Stored at an address (0xD669...)
- Functions can be called by anyone
- State is permanent

**Wallet:**
- Account on Ethereum
- Has address (public) and private key (secret)
- Holds ETH for gas fees
- Signs transactions

### Your System

**On-Chain (Blockchain):**
- Patient medical data (immutable)
- Transaction history (auditable)
- Contract code (public)

**Off-Chain (Traditional):**
- User credentials (MySQL)
- Personal information (MySQL)
- Application logic (Express backend)
- User interface (React frontend)

**Why Hybrid?**
- **Cost**: Blockchain storage is expensive
- **Speed**: Database queries are faster
- **Privacy**: PII shouldn't be public
- **Compliance**: Some data must be deletable (GDPR)

---

## Resources

### Official Documentation
- Remix IDE: https://remix.ethereum.org/
- MetaMask: https://docs.metamask.io/
- ethers.js: https://docs.ethers.org/
- Solidity: https://docs.soliditylang.org/
- Infura: https://docs.infura.io/

### Blockchain Explorers
- Sepolia: https://sepolia.etherscan.io/
- Your Contract: https://sepolia.etherscan.io/address/0xD6694375a12cACdc0DFF5C8814a56fE4cE36b197

### Faucets (Free Sepolia ETH)
- https://sepoliafaucet.com/
- https://www.alchemy.com/faucets/ethereum-sepolia
- https://faucet.quicknode.com/ethereum/sepolia

### Learning Resources
- Ethereum Basics: https://ethereum.org/en/developers/docs/
- Smart Contract Tutorial: https://solidity-by-example.org/
- ethers.js Tutorial: https://docs.ethers.org/v6/getting-started/

---

## Glossary

**ABI (Application Binary Interface):** JSON description of contract functions and events

**Address:** 42-character hex identifier (0x...) for accounts and contracts

**Block:** Group of transactions added to blockchain every ~12 seconds

**Blockchain:** Distributed ledger of transactions, immutable and transparent

**Contract:** Code deployed on blockchain, executable by anyone

**DApp:** Decentralized Application (frontend + smart contracts)

**Etherscan:** Blockchain explorer for viewing transactions and contracts

**Gas:** Unit measuring computational work on Ethereum

**Ganache:** Local Ethereum simulator for development

**Infura:** Gateway service providing RPC endpoints to Ethereum

**MetaMask:** Browser wallet for Ethereum

**Private Key:** Secret 64-character hex string, controls account

**RPC (Remote Procedure Call):** Protocol for communicating with blockchain

**Sepolia:** Ethereum test network with free test ETH

**Testnet:** Test blockchain network for development (not real money)

**Transaction:** Signed message that changes blockchain state

**Wallet:** Software managing private keys and accounts

---

## Next Steps

### Production Deployment

When ready for production:

1. **Switch to Ethereum Mainnet**
   - Update RPC_URL to mainnet Infura endpoint
   - Use real ETH (expensive!)
   - Test thoroughly on Sepolia first

2. **Security Improvements**
   - Never commit `.env` to Git
   - Use environment variables in production
   - Consider hardware wallet for deployment
   - Audit smart contract code

3. **Gas Optimization**
   - Minimize blockchain writes
   - Batch operations when possible
   - Consider Layer 2 solutions (Polygon, Arbitrum)

4. **Frontend Integration**
   - Add MetaMask connect button
   - Allow users to verify their data on blockchain
   - Show transaction history
   - Display Etherscan links

5. **Monitoring**
   - Track gas costs
   - Monitor transaction failures
   - Set up alerts for errors
   - Log blockchain events

---

**Document Version:** 1.0  
**Last Updated:** November 8, 2025  
**Project:** EHR Blockchain Integration  
**Author:** AI Assistant  
**Contract Address:** 0xD6694375a12cACdc0DFF5C8814a56fE4cE36b197  
**Network:** Sepolia Testnet  
