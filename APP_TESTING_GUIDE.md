# 🧪 APP TESTING GUIDE - ENSURE FLAWLESS DEMO

## **DEPLOYED CONTRACT DETAILS**
- **Address:** `0xd9145CCE52D386f254917e481eB44e9943F39138`
- **Network:** Base Sepolia Testnet
- **Explorer:** https://sepolia.basescan.org/address/0xd9145CCE52D386f254917e481eB44e9943F39138

---

## **TESTING CHECKLIST**

### ✅ **1. App Startup (2 minutes)**
- [ ] Run `npm run dev`
- [ ] App loads on http://localhost:3000
- [ ] No console errors
- [ ] Wallet connection prompt appears
- [ ] Navigation tabs work

### ✅ **2. Wallet Connection (3 minutes)**
- [ ] Connect MetaMask to Base Sepolia
- [ ] Wallet address displays correctly
- [ ] ETH balance shows
- [ ] Account dropdown works

### ✅ **3. Creator Registration (5 minutes)**
- [ ] Go to "📊 Dashboard" tab
- [ ] Fill out platform handles (Twitter, YouTube, etc.)
- [ ] Click "Register Creator"
- [ ] Transaction prompts in MetaMask
- [ ] Confirm transaction
- [ ] Wait for confirmation
- [ ] Success message appears

### ✅ **4. Tip Sending (5 minutes)**
- [ ] Go to "💸 Tip" tab
- [ ] Select platform (Twitter)
- [ ] Enter creator handle: `test_creator`
- [ ] Enter tip amount: `0.001` ETH
- [ ] Add message: `Test tip!`
- [ ] Click "Send Tip"
- [ ] MetaMask prompts for transaction
- [ ] Confirm with gas fee
- [ ] Transaction succeeds

### ✅ **5. Browser Extension Test (5 minutes)**
- [ ] Load extension in Chrome (Developer mode)
- [ ] Go to twitter.com
- [ ] Look for tip buttons on tweets
- [ ] Click tip button
- [ ] App opens with pre-filled data
- [ ] Complete tip flow

### ✅ **6. Claiming Tips (5 minutes)**
- [ ] Go to "📊 Dashboard" tab
- [ ] Check "Unclaimed Tips" balance
- [ ] Click "Claim Tips"
- [ ] Confirm transaction
- [ ] Verify ETH received in wallet

### ✅ **7. Contract Verification (2 minutes)**
- [ ] Open BaseScan link
- [ ] Contract shows deployment
- [ ] Can call read functions
- [ ] Recent transactions visible

---

## **DEMO FLOW PREPARATION**

### **3-Minute Demo Script:**

**[0:00-0:30] Introduction**
- "OnchainTipJar - Universal creator tipping across any platform"
- Show app interface and navigation

**[0:30-1:30] Browser Extension Demo**  
- Open Twitter in browser
- Show tip buttons on tweets
- Click button → app opens with pre-filled data
- "This works on Twitter, YouTube, Instagram, TikTok, Twitch"

**[1:30-2:30] Live Tipping Demo**
- Connect wallet to Base Sepolia
- Send actual tip to test creator
- Show transaction on BaseScan
- Demonstrate real blockchain interaction

**[2:30-3:00] Creator Dashboard**
- Show creator registration
- Display tip history and earnings
- Show claim functionality
- Highlight cross-platform analytics

---

## **POTENTIAL ISSUES & FIXES**

### **App Won't Start**
- Check `npm run dev` output for errors
- Verify all dependencies installed
- Check port 3000 is available

### **Wallet Connection Issues**
- Ensure MetaMask is on Base Sepolia
- Add Base Sepolia network manually:
  - RPC: https://sepolia.base.org
  - Chain ID: 84532
  - Currency: ETH

### **Transaction Failures**
- Check wallet has Base Sepolia ETH
- Get more from faucet if needed
- Verify contract address is correct
- Check network is Base Sepolia

### **Extension Not Working**
- Load extension in Developer mode
- Check manifest.json syntax
- Verify content.js loads without errors
- Test on different social media sites

### **Contract Call Errors**
- Verify contract address in code
- Check ABI matches deployed contract
- Ensure wallet is connected
- Check network matches (Base Sepolia)

---

## **DEMO PREP CHECKLIST**

### **Before Recording:**
- [ ] App fully functional
- [ ] Wallet connected with testnet ETH
- [ ] Extension loaded and working
- [ ] Browser tabs ready (Twitter, app)
- [ ] Screen recording software ready
- [ ] Clear browser cache if needed

### **During Demo:**
- [ ] Speak clearly about each feature
- [ ] Show actual blockchain transactions
- [ ] Highlight unique value propositions
- [ ] Demonstrate cross-platform capability
- [ ] Show real contract on BaseScan

### **After Demo:**
- [ ] Upload to YouTube/Vimeo
- [ ] Create compelling thumbnail
- [ ] Write descriptive title
- [ ] Add relevant tags
- [ ] Include contract address in description

---

## **SUCCESS CRITERIA**

**The app is demo-ready when:**
✅ All features work without errors
✅ Transactions complete successfully  
✅ Extension functions on social media
✅ Contract interactions are smooth
✅ Demo flow is under 3 minutes
✅ Professional presentation quality

**Ready for competition submission! 🏆**
