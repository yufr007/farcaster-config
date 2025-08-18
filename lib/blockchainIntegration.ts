/**
 * REAL BLOCKCHAIN INTEGRATION
 * Replace all mock data with actual smart contract calls
 * Production-ready OnchainTipJar functionality
 */

import { ethers } from 'ethers';
import { createPublicClient, createWalletClient, http, custom } from 'viem';
import { baseSepolia, base } from 'viem/chains';

// Contract ABI (Application Binary Interface)
export const TIPJAR_ABI = [
  // Events
  "event TipSent(address indexed tipper, address indexed recipient, uint256 amount, string platform, string contentId, string message, uint256 timestamp)",
  "event CreatorRegistered(address indexed creator, string platform, string handle, uint256 timestamp)",
  "event TipClaimed(address indexed creator, uint256 amount, uint256 timestamp)",
  
  // Read functions
  "function creators(address) view returns (string[] platforms, uint256 totalTipsReceived, uint256 unclaimedTips, bool isRegistered, uint256 registrationTime)",
  "function platformHandleToAddress(string, string) view returns (address)",
  "function tips(uint256) view returns (address tipper, address recipient, uint256 amount, string platform, string contentId, string message, uint256 timestamp, bool claimed)",
  "function tipCounter() view returns (uint256)",
  "function platformFeePercent() view returns (uint256)",
  "function minimumTipAmount() view returns (uint256)",
  "function feeRecipient() view returns (address)",
  "function totalFeesCollected() view returns (uint256)",
  "function getTotalTips() view returns (uint256)",
  "function getCreator(address) view returns (string[] platforms, uint256 totalTipsReceived, uint256 unclaimedTips, bool isRegistered, uint256 registrationTime)",
  "function getCreatorHandle(address, string) view returns (string)",
  "function getTip(uint256) view returns (tuple(address tipper, address recipient, uint256 amount, string platform, string contentId, string message, uint256 timestamp, bool claimed))",
  "function getLatestTips(uint256) view returns (tuple(address tipper, address recipient, uint256 amount, string platform, string contentId, string message, uint256 timestamp, bool claimed)[])",
  "function getContractBalance() view returns (uint256)",
  "function paused() view returns (bool)",
  "function owner() view returns (address)",
  
  // Write functions
  "function registerCreator(string[] platforms, string[] handles)",
  "function sendTip(string platform, string handle, string contentId, string message) payable",
  "function claimTips()",
  
  // Admin functions
  "function setPlatformFee(uint256 _feePercent)",
  "function setFeeRecipient(address _feeRecipient)",
  "function setMinimumTipAmount(uint256 _amount)",
  "function pause()",
  "function unpause()"
] as const;

// Contract configuration
export const CONTRACT_CONFIG = {
  // Deployed contract address
  address: '0xd9145CCE52D386f254917e481eB44e9943F39138',
  abi: TIPJAR_ABI,
  networks: {
    'base-sepolia': {
      chainId: 84532,
      rpcUrl: 'https://sepolia.base.org',
      blockExplorer: 'https://sepolia.basescan.org',
      isTestnet: true
    },
    'base-mainnet': {
      chainId: 8453,
      rpcUrl: 'https://mainnet.base.org',
      blockExplorer: 'https://basescan.org',
      isTestnet: false
    }
  }
};

export interface Creator {
  address: string;
  platforms: string[];
  handles: Record<string, string>;
  totalTipsReceived: bigint;
  unclaimedTips: bigint;
  isRegistered: boolean;
  registrationTime: bigint;
}

export interface Tip {
  id: number;
  tipper: string;
  recipient: string;
  amount: bigint;
  platform: string;
  contentId: string;
  message: string;
  timestamp: bigint;
  claimed: boolean;
}

export interface ContractStats {
  totalTips: number;
  totalFeesCollected: bigint;
  contractBalance: bigint;
  platformFeePercent: number;
  minimumTipAmount: bigint;
  isPaused: boolean;
}

export class BlockchainIntegration {
  private provider: ethers.Provider | null = null;
  private contract: ethers.Contract | null = null;
  private signer: ethers.Signer | null = null;
  
  constructor() {
    this.initializeProvider();
  }

  private async initializeProvider() {
    try {
      // Try to use window.ethereum if available (MetaMask, etc.)
      if (typeof window !== 'undefined' && window.ethereum) {
        this.provider = new ethers.BrowserProvider(window.ethereum);
      } else {
        // Fallback to RPC provider
        const network = process.env.REACT_APP_NETWORK || 'base-sepolia';
        const rpcUrl = CONTRACT_CONFIG.networks[network as keyof typeof CONTRACT_CONFIG.networks]?.rpcUrl;
        if (rpcUrl) {
          this.provider = new ethers.JsonRpcProvider(rpcUrl);
        }
      }
      
      if (this.provider && CONTRACT_CONFIG.address !== '0x0000000000000000000000000000000000000000') {
        this.contract = new ethers.Contract(CONTRACT_CONFIG.address, CONTRACT_CONFIG.abi, this.provider);
      }
    } catch (error) {
      console.error('Failed to initialize blockchain provider:', error);
    }
  }

  async connectWallet(): Promise<boolean> {
    try {
      if (typeof window !== 'undefined' && window.ethereum) {
        await window.ethereum.request({ method: 'eth_requestAccounts' });
        this.provider = new ethers.BrowserProvider(window.ethereum);
        this.signer = await this.provider.getSigner();
        
        if (CONTRACT_CONFIG.address !== '0x0000000000000000000000000000000000000000') {
          this.contract = new ethers.Contract(CONTRACT_CONFIG.address, CONTRACT_CONFIG.abi, this.signer);
        }
        
        return true;
      }
      return false;
    } catch (error) {
      console.error('Failed to connect wallet:', error);
      return false;
    }
  }

  // READ FUNCTIONS (Free to call)

  async getCreator(address: string): Promise<Creator | null> {
    try {
      if (!this.contract) return null;
      
      const result = await this.contract.getCreator(address);
      const [platforms, totalTipsReceived, unclaimedTips, isRegistered, registrationTime] = result;
      
      // Get handles for each platform
      const handles: Record<string, string> = {};
      for (const platform of platforms) {
        const handle = await this.contract.getCreatorHandle(address, platform);
        handles[platform] = handle;
      }
      
      return {
        address,
        platforms,
        handles,
        totalTipsReceived,
        unclaimedTips,
        isRegistered,
        registrationTime
      };
    } catch (error) {
      console.error('Failed to get creator:', error);
      return null;
    }
  }

  async getCreatorByHandle(platform: string, handle: string): Promise<string | null> {
    try {
      if (!this.contract) return null;
      
      const address = await this.contract.platformHandleToAddress(platform, handle);
      return address === '0x0000000000000000000000000000000000000000' ? null : address;
    } catch (error) {
      console.error('Failed to get creator by handle:', error);
      return null;
    }
  }

  async getTip(tipId: number): Promise<Tip | null> {
    try {
      if (!this.contract) return null;
      
      const tip = await this.contract.getTip(tipId);
      
      return {
        id: tipId,
        tipper: tip.tipper,
        recipient: tip.recipient,
        amount: tip.amount,
        platform: tip.platform,
        contentId: tip.contentId,
        message: tip.message,
        timestamp: tip.timestamp,
        claimed: tip.claimed
      };
    } catch (error) {
      console.error('Failed to get tip:', error);
      return null;
    }
  }

  async getLatestTips(count: number = 10): Promise<Tip[]> {
    try {
      if (!this.contract) return [];
      
      const tips = await this.contract.getLatestTips(Math.min(count, 100));
      
      return tips.map((tip: any, index: number) => ({
        id: index + 1,
        tipper: tip.tipper,
        recipient: tip.recipient,
        amount: tip.amount,
        platform: tip.platform,
        contentId: tip.contentId,
        message: tip.message,
        timestamp: tip.timestamp,
        claimed: tip.claimed
      }));
    } catch (error) {
      console.error('Failed to get latest tips:', error);
      return [];
    }
  }

  async getContractStats(): Promise<ContractStats | null> {
    try {
      if (!this.contract) return null;
      
      const [
        totalTips,
        totalFeesCollected,
        contractBalance,
        platformFeePercent,
        minimumTipAmount,
        isPaused
      ] = await Promise.all([
        this.contract.getTotalTips(),
        this.contract.getTotalFeesCollected(),
        this.contract.getContractBalance(),
        this.contract.platformFeePercent(),
        this.contract.minimumTipAmount(),
        this.contract.paused()
      ]);
      
      return {
        totalTips: Number(totalTips),
        totalFeesCollected,
        contractBalance,
        platformFeePercent: Number(platformFeePercent),
        minimumTipAmount,
        isPaused
      };
    } catch (error) {
      console.error('Failed to get contract stats:', error);
      return null;
    }
  }

  // WRITE FUNCTIONS (Require wallet connection and gas)

  async registerCreator(platforms: string[], handles: string[]): Promise<boolean> {
    try {
      if (!this.contract || !this.signer) {
        throw new Error('Wallet not connected');
      }
      
      const tx = await this.contract.registerCreator(platforms, handles);
      await tx.wait();
      
      return true;
    } catch (error) {
      console.error('Failed to register creator:', error);
      return false;
    }
  }

  async sendTip(
    platform: string,
    handle: string,
    contentId: string,
    message: string,
    amountInEther: string
  ): Promise<boolean> {
    try {
      if (!this.contract || !this.signer) {
        throw new Error('Wallet not connected');
      }
      
      const amount = ethers.parseEther(amountInEther);
      
      const tx = await this.contract.sendTip(platform, handle, contentId, message, {
        value: amount
      });
      
      await tx.wait();
      return true;
    } catch (error) {
      console.error('Failed to send tip:', error);
      return false;
    }
  }

  async claimTips(): Promise<boolean> {
    try {
      if (!this.contract || !this.signer) {
        throw new Error('Wallet not connected');
      }
      
      const tx = await this.contract.claimTips();
      await tx.wait();
      
      return true;
    } catch (error) {
      console.error('Failed to claim tips:', error);
      return false;
    }
  }

  // UTILITY FUNCTIONS

  formatEther(value: bigint): string {
    return ethers.formatEther(value);
  }

  formatDate(timestamp: bigint): string {
    return new Date(Number(timestamp) * 1000).toLocaleString();
  }

  getExplorerUrl(txHash: string): string {
    const network = process.env.REACT_APP_NETWORK || 'base-sepolia';
    const config = CONTRACT_CONFIG.networks[network as keyof typeof CONTRACT_CONFIG.networks];
    return `${config.blockExplorer}/tx/${txHash}`;
  }

  getAddressUrl(address: string): string {
    const network = process.env.REACT_APP_NETWORK || 'base-sepolia';
    const config = CONTRACT_CONFIG.networks[network as keyof typeof CONTRACT_CONFIG.networks];
    return `${config.blockExplorer}/address/${address}`;
  }

  // EVENT LISTENERS

  onTipSent(callback: (tip: any) => void) {
    if (!this.contract) return;
    
    this.contract.on('TipSent', (tipper, recipient, amount, platform, contentId, message, timestamp) => {
      callback({
        tipper,
        recipient,
        amount,
        platform,
        contentId,
        message,
        timestamp
      });
    });
  }

  onCreatorRegistered(callback: (creator: any) => void) {
    if (!this.contract) return;
    
    this.contract.on('CreatorRegistered', (creator, platform, handle, timestamp) => {
      callback({
        creator,
        platform,
        handle,
        timestamp
      });
    });
  }

  onTipClaimed(callback: (claim: any) => void) {
    if (!this.contract) return;
    
    this.contract.on('TipClaimed', (creator, amount, timestamp) => {
      callback({
        creator,
        amount,
        timestamp
      });
    });
  }
}

// Singleton instance
export const blockchain = new BlockchainIntegration();

// Helper functions for components
export const formatTipAmount = (amount: bigint): string => {
  const ether = ethers.formatEther(amount);
  return `${parseFloat(ether).toFixed(4)} ETH`;
};

export const formatUSD = (ethAmount: bigint, ethPrice: number = 2500): string => {
  const ether = parseFloat(ethers.formatEther(ethAmount));
  const usd = ether * ethPrice;
  return `$${usd.toFixed(2)}`;
};

export const shortenAddress = (address: string): string => {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};
