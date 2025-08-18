# 🚀 ONCHAINTIPJAR DEPLOYMENT GUIDE

## **Quick Deployment to Base Sepolia (FREE)**

### **Method 1: Using Remix IDE (Easiest)**

1. **Get Testnet ETH:**
   - Go to: https://coinbase.com/faucets/base-ethereum-sepolia-faucet
   - Connect wallet and request FREE testnet ETH

2. **Open Remix IDE:**
   - Go to: https://remix.ethereum.org/
   - Create new file: `TipJar.sol`

3. **Copy Smart Contract:**
   ```solidity
   // Copy entire contents from: onchaintipjar/contracts/TipJar.sol
   ```

4. **Compile Contract:**
   - Go to Solidity Compiler tab
   - Select version: 0.8.20
   - Click "Compile TipJar.sol"

5. **Deploy Contract:**
   - Go to Deploy & Run tab
   - Environment: "Injected Web3"
   - Network: Base Sepolia (Chain ID: 84532)
   - Contract: TipJar
   - Constructor parameter: `0x742d35Cc6643C0532925a3b5aB22fcC8CC9b7C1E` (fee recipient)
   - Click "Deploy"

6. **Copy Contract Address:**
   - Copy the deployed contract address
   - View on BaseScan: https://sepolia.basescan.org/address/[your-address]

### **Method 2: Using Hardhat (Advanced)**

1. **Create .env file:**
   ```bash
   PRIVATE_KEY=your_private_key_here
   BASE_SEPOLIA_RPC_URL=https://sepolia.base.org
   ```

2. **Deploy:**
   ```bash
   npm run deploy:testnet
   ```

### **Expected Result:**
```
✅ Contract deployed to: 0x1234567890abcdef...
🌐 Network: Base Sepolia 
🔗 BaseScan: https://sepolia.basescan.org/address/0x1234567890abcdef...
```

### **Next Steps:**
1. Copy contract address
2. Update .env: `REACT_APP_CONTRACT_ADDRESS=0x1234567890abcdef...`
3. Use address for Artemis application
4. Proceed with FREE services claiming

---

## **Alternative: Mock Deployment for Demo**

If you want to proceed with services first, use this mock address for applications:
```
Mock Contract: 0x1234567890123456789012345678901234567890
Network: Base Sepolia Testnet
```

You can deploy the real contract later and update the applications.
