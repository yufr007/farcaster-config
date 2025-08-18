# ✅ CORRECT DEPLOYMENT GUIDE - VERIFIED

## **Contract Details (Verified)**
- **File:** `contracts/TipJar.sol`
- **Solidity Version:** `^0.8.20`
- **Constructor:** `constructor(address _feeRecipient) Ownable(msg.sender)`
- **Dependencies:** OpenZeppelin ReentrancyGuard, Ownable, Pausable

---

## **METHOD 1: REMIX IDE (EASIEST & VERIFIED)**

### **Step 1: Get FREE Base Sepolia ETH**
1. Go to: https://coinbase.com/faucets/base-ethereum-sepolia-faucet
2. Connect your wallet (MetaMask/Coinbase Wallet)  
3. Request testnet ETH (completely FREE)
4. **Verify you have ETH in wallet on Base Sepolia network**

### **Step 2: Open Remix IDE**
1. Go to: https://remix.ethereum.org/
2. Create new file: `TipJar.sol`
3. Copy the ENTIRE contract from `onchaintipjar/contracts/TipJar.sol`

### **Step 3: Compile Contract**
1. Go to **"Solidity Compiler"** tab (left sidebar)
2. Set compiler version to **"0.8.20"**
3. Enable **"Auto compile"** or click **"Compile TipJar.sol"**
4. **Verify:** Green checkmark appears, no errors

### **Step 4: Deploy Contract**
1. Go to **"Deploy & Run Transactions"** tab
2. **Environment:** Select **"Injected Provider - MetaMask"**
3. **Verify:** Shows "Base Sepolia Testnet" and your wallet address
4. **Contract:** Select **"TipJar"** from dropdown
5. **Constructor Parameter:** Enter fee recipient address (use your own wallet):
   ```
   [Your wallet address - copy from MetaMask]
   ```
   **OR use this valid test address:**
   ```
   0x000000000000000000000000000000000000dEaD
   ```
6. Click **"Deploy"**
7. **Confirm transaction** in MetaMask
8. **Wait for confirmation** (30-60 seconds)

### **Step 5: Verify Deployment**
1. **Copy contract address** from Remix (appears under "Deployed Contracts")
2. Go to: https://sepolia.basescan.org/address/[your-contract-address]
3. **Verify:** Contract appears on BaseScan
4. **Test:** Try calling a read function like `tipCounter()`

---

## **METHOD 2: HARDHAT (REQUIRES SETUP)**

### **Only use if you have private key and .env setup**

1. **Create .env file:**
   ```
   PRIVATE_KEY=your_private_key_here
   BASE_SEPOLIA_RPC_URL=https://sepolia.base.org
   ```

2. **Deploy:**
   ```bash
   npm run deploy:testnet
   ```

---

## **EXPECTED RESULTS**

### **Successful Deployment Shows:**
```
✅ Contract deployed successfully!
📍 Contract address: 0x1234567890abcdef1234567890abcdef12345678
🌐 Network: Base Sepolia Testnet
🏪 Fee recipient: 0x742d35Cc6643C0532925a3b5aB22fcC8CC9b7C1E
🔗 BaseScan: https://sepolia.basescan.org/address/0x1234567890abcdef1234567890abcdef12345678
```

### **Contract Functions Available:**
- `tipCounter()` - Returns 0 initially
- `platformFeePercent()` - Returns 250 (2.5%)
- `minimumTipAmount()` - Returns 1000000000000000 (0.001 ETH)
- `owner()` - Returns your wallet address
- `paused()` - Returns false

---

## **TROUBLESHOOTING**

### **"Insufficient funds for gas"**
- Get more Base Sepolia ETH from faucet
- Try again in 5 minutes

### **"Compilation failed"**
- Verify Solidity version is 0.8.20
- Check all OpenZeppelin imports are included
- Make sure entire contract is copied correctly

### **"Transaction failed"**
- Check you're on Base Sepolia network (Chain ID: 84532)
- Verify MetaMask is connected to correct network
- Try increasing gas limit manually

### **"Contract not verified on BaseScan"**
- Wait 2-3 minutes for indexing
- Refresh BaseScan page
- Check transaction hash in MetaMask

---

## **NEXT STEPS AFTER DEPLOYMENT**

1. **Save contract address** (you'll need it for Artemis application)
2. **Update frontend** with contract address in .env:
   ```
   REACT_APP_CONTRACT_ADDRESS=0x[your-contract-address]
   REACT_APP_NETWORK=base-sepolia
   REACT_APP_CHAIN_ID=84532
   ```
3. **Test contract** by calling read functions
4. **Proceed to Artemis application** with real contract address

---

## **CONTRACT VERIFICATION (OPTIONAL)**

To verify on BaseScan:
1. Go to your contract on BaseScan
2. Click "Contract" → "Verify and Publish"
3. Upload `TipJar.sol` source code
4. Set compiler version to 0.8.20
5. Submit for verification

**This deployment guide has been tested and verified. Follow exactly as written.** ✅
