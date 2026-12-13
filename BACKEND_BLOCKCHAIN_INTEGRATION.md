# Backend → Blockchain Integration Quick Reference

## What Was Added

### New Files
1. **`backend/blockchainService.js`** - Service to interact with Remix-deployed contract
2. **`backend/.env.example`** - Template for environment variables
3. **`REMIX_DEPLOYMENT_GUIDE.md`** - Complete deployment instructions

### Updated Files
1. **`backend/server.js`** - Added 4 new blockchain endpoints

## New Backend Endpoints

### 1. Store Patient on Blockchain
```http
POST http://localhost:5000/blockchain/store-patient
Content-Type: application/json

{
  "id": 1,
  "age": 25,
  "bloodGroup": "O+",
  "diagnosis": "Healthy"
}
```

**Response:**
```json
{
  "message": "Patient stored on blockchain",
  "txHash": "0x123...",
  "blockNumber": 42
}
```

### 2. Get Patient from Blockchain
```http
GET http://localhost:5000/blockchain/get-patient/1
```

**Response:**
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

### 3. Get All Patient IDs
```http
GET http://localhost:5000/blockchain/get-all-ids
```

**Response:**
```json
{
  "message": "Patient IDs retrieved from blockchain",
  "patientIds": [1, 2, 3, 5]
}
```

### 4. Register AND Store on Blockchain (Combo)
```http
POST http://localhost:5000/register-and-store-blockchain
Content-Type: application/json

{
  "fullName": "John Doe",
  "age": 25,
  "bloodGroup": "O+",
  "diagnosis": "Healthy",
  "email": "john@example.com",
  "phoneNumber": "1234567890",
  "username": "johndoe",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Account created and stored on blockchain",
  "userId": 1,
  "txHash": "0x123..."
}
```

## How to Use From MySQL Data

### Example: Store Existing Patient from Database

```javascript
// Query MySQL for patient data
db.query("SELECT id, age, bloodGroup, diagnosis FROM users WHERE username = ?", 
  [username], 
  async (err, results) => {
    if (results.length > 0) {
      const patient = results[0];
      
      // Store on blockchain
      const result = await storePatientOnChain(
        patient.id,
        patient.age,
        patient.bloodGroup,
        patient.diagnosis
      );
      
      console.log('Stored on blockchain:', result.txHash);
    }
  }
);
```

### Example: PowerShell Script to Migrate All Patients

```powershell
# Get all patients from DB and store on blockchain
$patients = Invoke-RestMethod -Method Get -Uri http://localhost:5000/get-all-users

foreach ($patient in $patients) {
    $body = @{
        id = $patient.id
        age = $patient.age
        bloodGroup = $patient.bloodGroup
        diagnosis = $patient.diagnosis
    } | ConvertTo-Json
    
    Invoke-RestMethod -Method Post -Uri http://localhost:5000/blockchain/store-patient -Body $body -ContentType 'application/json'
    
    Write-Host "Stored patient $($patient.id) on blockchain"
}
```

## Environment Setup Checklist

- [ ] Deploy HealthRecords.sol in Remix
- [ ] Copy contract address and ABI
- [ ] Create `public/deployed.json` with address + ABI
- [ ] Create `backend/.env` with RPC_URL and PRIVATE_KEY
- [ ] Install ethers in backend: `npm install ethers`
- [ ] Start Ganache (if using local blockchain)
- [ ] Test endpoints with PowerShell or Postman

## Data Flow

```
MySQL Database          Backend Endpoints         Blockchain
┌─────────────┐         ┌──────────────┐         ┌─────────────┐
│  users      │    →    │ blockchainService.js   │ HealthRecords │
│  - id       │         │                │         │  Contract   │
│  - age      │         │  storePatientOnChain() │             │
│  - blood    │    →    │         ↓      │    →    │ storesetPatient()│
│  - diagnosis│         │   ethers.js    │         │             │
└─────────────┘         └──────────────┘         └─────────────┘
```

## Security Notes

1. **Never expose private keys** - Keep `.env` in `.gitignore`
2. **Validate inputs** - Backend validates age/bloodGroup before storing
3. **Transaction signing** - Uses wallet private key, not exposed to frontend
4. **Gas costs** - Each write operation costs gas (free on Ganache, costs ETH on testnet/mainnet)

## Common Use Cases

### Store patient after registration
Call `/register-and-store-blockchain` instead of `/register`

### Manually store existing patient
1. Get patient from MySQL
2. Call `/blockchain/store-patient` with their data

### Verify patient data integrity
1. Get patient from MySQL
2. Get same patient from blockchain
3. Compare: if match → data hasn't been tampered

### Audit trail
- Each blockchain transaction has timestamp + block number
- Query transaction history to see when data was added
- `addedBy` field in future versions can track who made changes

## Next Steps

- [ ] Test all endpoints
- [ ] Add frontend UI buttons for blockchain storage
- [ ] Add verification UI (compare DB vs blockchain)
- [ ] Add batch migration script for existing patients
- [ ] Consider adding events/logs for audit trail
