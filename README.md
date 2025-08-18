# 💰 OnchainTipJar - Base Mini App

**Universal tipping platform for creators across all social media platforms**

Built for the [Base Onchain Summer Awards](https://onchain-summer-awards.devfolio.co) competition using MiniKit and the Base ecosystem.

## 🏆 Competition Entry

- **Competition:** Base Onchain Summer Awards
- **Category:** New Mini App  
- **Team:** Framed Agency
- **Timeline:** August 18 - September 2, 2025
- **Status:** 🚀 **LIVE & READY TO WIN**

## ✨ What is OnchainTipJar?

OnchainTipJar is a **Base Mini App** that lets users tip any creator, anywhere on the internet, with crypto. Built using [MiniKit](https://docs.base.org/mini-apps/overview) and following all Base protocols.

### Key Features

- **Universal Tipping:** Works on Twitter, YouTube, Instagram, TikTok, Twitch
- **Base Integration:** Native Mini App with Coinbase Wallet SDK
- **Creator Registration:** Creators can register handles across platforms
- **Real-time Analytics:** Track tips sent/received with detailed history
- **Viral Mechanics:** Every tip can be shared, driving organic growth
- **Smart Contracts:** Secure, transparent tipping on Base blockchain

## 🛠️ Tech Stack

- **Frontend:** Next.js 15 + React 18 + TypeScript
- **Blockchain:** Base Network + Wagmi + Viem
- **Mini App:** MiniKit + OnchainKit
- **Styling:** Tailwind CSS
- **Smart Contracts:** Solidity on Base
- **APIs:** Coinbase Developer Platform

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Coinbase Developer Account
- Base App Beta access

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd onchaintipjar

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Add your Coinbase API credentials

# Start development server
npm run dev
```

### Environment Variables

```env
# Coinbase Developer API
COINBASE_API_KEY=your_api_key_here
COINBASE_API_SECRET=your_api_secret_here

# Base Network Configuration
BASE_RPC_URL=https://mainnet.base.org
BASE_SEPOLIA_RPC_URL=https://sepolia.base.org

# Smart Contract Deployment
PRIVATE_KEY=your_deployment_private_key_here
ETHERSCAN_API_KEY=your_etherscan_api_key_here
```

## 📱 Mini App Features

### 1. Tip Creator Tab
- Select platform (Twitter, YouTube, Instagram, TikTok, Twitch)
- Enter creator handle
- Set tip amount (0.001 ETH minimum)
- Add optional message
- Send tip with one click

### 2. Creator Dashboard Tab
- Register as creator with platform handles
- View total tips received
- Claim unclaimed tips
- Track earnings across platforms

### 3. Tip History Tab
- View all tips sent and received
- Filter by platform and type
- Real-time transaction status
- Detailed analytics

## 🔗 Base Integration

### Mini App Protocol
- ✅ **MiniKit Integration:** Built with official Base Mini App framework
- ✅ **Account Association:** Farcaster account linking
- ✅ **Frame Support:** Save to Base App for easy access
- ✅ **Social Distribution:** Viral sharing through Base App

### Smart Contract Features
- **Creator Registration:** Link social media handles to wallet addresses
- **Secure Tipping:** Escrow system with automatic fee collection
- **Platform Fees:** 2.5% platform fee for sustainability
- **Tip Tracking:** Complete history of all transactions
- **Claim System:** Creators can claim tips at any time

## 🎯 Competition Strategy

### Why We'll Win

1. **Real Utility:** Solves actual creator monetization problem
2. **Mass Market Appeal:** Works for crypto and non-crypto users
3. **Viral Mechanics:** Every tip shared drives new user acquisition
4. **Base Native:** Built specifically for Base ecosystem
5. **High Transaction Volume:** Every tip = Base blockchain activity

### Metrics We're Targeting
- **Transaction Volume:** 1000+ tips in first week
- **User Engagement:** 500+ active creators
- **Social Sharing:** 200+ Base App saves
- **Network Growth:** 50+ platforms supported

## 📊 Development Roadmap

### ✅ Completed (Week 1)
- [x] MiniKit project setup
- [x] Smart contract development
- [x] Frontend UI/UX
- [x] Creator registration system
- [x] Tip sending functionality
- [x] Base App integration

### 🚧 In Progress (Week 2)
- [ ] Smart contract deployment to Base
- [ ] Coinbase API integration
- [ ] Testing and bug fixes
- [ ] Performance optimization
- [ ] Marketing and user acquisition

### 🎯 Post-Competition
- [ ] Browser extension for universal tipping
- [ ] Advanced analytics dashboard
- [ ] Multi-chain support
- [ ] Mobile app development
- [ ] Enterprise features

## 🔧 Smart Contract Details

### TipJar.sol
```solidity
// Key functions
function sendTip(string platform, string handle, string contentId, string message) external payable
function registerCreator(string[] platforms, string[] handles) external
function claimTips() external
function getCreator(address creatorAddress) external view returns (...)
```

### Contract Address
- **Base Sepolia:** `0x...` (Testnet)
- **Base Mainnet:** `0x...` (Production)

## 🎨 UI/UX Design

### Design Principles
- **Mobile-First:** Optimized for Base App mobile experience
- **Intuitive:** One-click tipping process
- **Social:** Built-in sharing and discovery features
- **Accessible:** Works for all user types

### Key Components
- Platform selection with visual icons
- Quick tip amounts (0.001, 0.005, 0.01, 0.05 ETH)
- Real-time transaction status
- Comprehensive tip history
- Creator analytics dashboard

## 🚀 Deployment

### Base Mini App
1. Deploy to Vercel/Netlify
2. Update manifest with production URL
3. Submit to Base App for review
4. Launch on Base App store

### Smart Contract
```bash
# Deploy to Base Sepolia
npm run deploy:sepolia

# Deploy to Base Mainnet  
npm run deploy:mainnet

# Verify on BaseScan
npm run verify
```

## 📈 Analytics & Metrics

### Competition Metrics
- **Base Blockspace Demand:** High transaction volume
- **User Interactions:** Repeat usage and engagement
- **Network Growth:** New users onboarding to Base
- **Social Proof:** Viral sharing and adoption

### Success Indicators
- 1000+ tips sent in first week
- 500+ creators registered
- 200+ Base App saves
- 50+ social media platforms supported

## 🤝 Contributing

This is a competition entry with tight deadlines. Core team only during competition period.

## 📄 License

MIT License - Built with ❤️ for the Base ecosystem

## 🔗 Links

- **Competition:** [Base Onchain Summer Awards](https://onchain-summer-awards.devfolio.co)
- **Base Docs:** [Mini Apps Overview](https://docs.base.org/mini-apps/overview)
- **MiniKit:** [Quick Start Guide](https://docs.base.org/mini-apps/quickstart/new-apps/install)
- **Team:** [Framed Agency](https://framedagency.au)

---

**Ready to revolutionize creator monetization on Base! 🚀**
# onchaintipjar
# farcaster-config
