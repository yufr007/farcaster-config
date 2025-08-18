/**
 * BASE ACCOUNT SDK INTEGRATION
 * Universal sign-on, one-tap payments, and cross-app identity
 * Revolutionary user experience with Base Account infrastructure
 */

"use client";

import { useState, useEffect } from "react";
import { useAccount } from "wagmi";
import { Button } from "./DemoComponents";

// Base Account features
interface BaseAccountFeatures {
  universalSignOn: boolean;
  oneTapPayments: boolean;
  privateProfileVault: boolean;
  multiChainSupport: boolean;
  passkeysEnabled: boolean;
  verifiedProfile: boolean;
}

interface UserProfile {
  email?: string;
  phone?: string;
  shippingAddress?: string;
  name?: string;
  avatar?: string;
  isVerified: boolean;
  createdAt: Date;
  lastSeen: Date;
}

interface PaymentMethod {
  id: string;
  type: 'usdc' | 'eth' | 'card';
  balance: string;
  isDefault: boolean;
  network: string;
  earningsAPY?: number;
}

export function BaseAccountIntegration() {
  const { address, isConnected } = useAccount();
  const [isHydrated, setIsHydrated] = useState(false);
  const [baseAccountConnected, setBaseAccountConnected] = useState(false);
  const [loading, setLoading] = useState(false);

  // Mock Base Account data (would be fetched from Base Account SDK)
  const [features, setFeatures] = useState<BaseAccountFeatures>({
    universalSignOn: true,
    oneTapPayments: true,
    privateProfileVault: true,
    multiChainSupport: true,
    passkeysEnabled: true,
    verifiedProfile: true
  });

  const [userProfile, setUserProfile] = useState<UserProfile>({
    email: 'creator@example.com',
    name: 'Alex Creator',
    isVerified: true,
    createdAt: new Date('2024-01-15'),
    lastSeen: new Date()
  });

  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
    {
      id: 'usdc-base',
      type: 'usdc',
      balance: '1,247.58',
      isDefault: true,
      network: 'Base',
      earningsAPY: 4.1
    },
    {
      id: 'eth-base',
      type: 'eth',
      balance: '0.5642',
      isDefault: false,
      network: 'Base'
    },
    {
      id: 'usdc-arbitrum',
      type: 'usdc',
      balance: '523.17',
      isDefault: false,
      network: 'Arbitrum',
      earningsAPY: 3.8
    }
  ]);

  const [supportedNetworks] = useState([
    { name: 'Base', icon: '🔵', isDefault: true },
    { name: 'Arbitrum', icon: '🔷', isDefault: false },
    { name: 'Optimism', icon: '🔴', isDefault: false },
    { name: 'Polygon', icon: '🟣', isDefault: false },
    { name: 'Ethereum', icon: '💎', isDefault: false },
    { name: 'Zora', icon: '⚡', isDefault: false },
    { name: 'BNB Chain', icon: '🟡', isDefault: false },
    { name: 'Avalanche', icon: '❄️', isDefault: false },
    { name: 'Lordchain', icon: '👑', isDefault: false }
  ]);

  useEffect(() => {
    setIsHydrated(true);
    if (isConnected) {
      // Simulate Base Account connection
      setBaseAccountConnected(true);
    }
  }, [isConnected]);

  const handleConnectBaseAccount = async () => {
    setLoading(true);
    try {
      // This would integrate with actual Base Account SDK
      // import { getProvider } from '@base/account-sdk';
      // const provider = getProvider();
      // await provider.connect();
      
      setTimeout(() => {
        setBaseAccountConnected(true);
        setLoading(false);
      }, 2000);
    } catch (error) {
      console.error('Base Account connection failed:', error);
      setLoading(false);
    }
  };

  const handleOneTapPayment = async (amount: string, recipient: string) => {
    try {
      // This would use Base Account SDK's pay() method
      console.log('One-tap payment:', { amount, recipient });
      alert(`One-tap payment of $${amount} USDC sent to ${recipient}! ⚡`);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const calculateTotalBalance = () => {
    return paymentMethods.reduce((total, method) => {
      if (method.type === 'usdc') {
        return total + parseFloat(method.balance.replace(',', ''));
      }
      return total;
    }, 0);
  };

  const calculateMonthlyEarnings = () => {
    return paymentMethods.reduce((total, method) => {
      if (method.earningsAPY) {
        const balance = parseFloat(method.balance.replace(',', ''));
        return total + (balance * method.earningsAPY / 100 / 12);
      }
      return total;
    }, 0);
  };

  if (!isHydrated) {
    return <div className="loading">Loading Base Account...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
          🔵 Base Account Integration
        </h1>
        <p className="text-[var(--text-secondary)]">
          Universal sign-on and one-tap payments for the ultimate tipping experience
        </p>
      </div>

      {/* Connection Status */}
      <div className="card p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`w-3 h-3 rounded-full ${baseAccountConnected ? 'bg-green-500' : 'bg-gray-400'}`}></div>
            <div>
              <h2 className="font-semibold">
                {baseAccountConnected ? 'Base Account Connected' : 'Connect Base Account'}
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">
                {baseAccountConnected 
                  ? 'Enjoying universal sign-on and one-tap payments'
                  : 'Enable enhanced features with Base Account'
                }
              </p>
            </div>
          </div>
          
          {!baseAccountConnected && (
            <Button
              onClick={handleConnectBaseAccount}
              disabled={loading}
              className="btn btn-primary"
            >
              {loading ? 'Connecting...' : 'Connect'}
            </Button>
          )}
        </div>
      </div>

      {baseAccountConnected && (
        <>
          {/* User Profile */}
          <div className="card p-6">
            <h2 className="section-title">👤 Verified Profile</h2>
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
                {userProfile.name?.charAt(0) || 'U'}
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2">
                  <h3 className="text-lg font-semibold">{userProfile.name}</h3>
                  {userProfile.isVerified && (
                    <span className="badge badge-primary">✓ Verified</span>
                  )}
                </div>
                <p className="text-sm text-[var(--text-secondary)]">{userProfile.email}</p>
                <p className="text-xs text-[var(--text-tertiary)]">
                  Member since {userProfile.createdAt.toLocaleDateString()}
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="card p-3 text-center">
                <div className="text-sm font-medium text-green-600">Profile Vault</div>
                <div className="text-xs text-[var(--text-secondary)]">Encrypted & Private</div>
              </div>
              <div className="card p-3 text-center">
                <div className="text-sm font-medium text-blue-600">Passkeys Enabled</div>
                <div className="text-xs text-[var(--text-secondary)]">Biometric Security</div>
              </div>
            </div>
          </div>

          {/* Multi-Chain Balance */}
          <div className="card p-6">
            <h2 className="section-title">💰 Multi-Chain Portfolio</h2>
            <div className="grid gap-3">
              {paymentMethods.map((method) => (
                <div key={method.id} className="card p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">
                        {method.type === 'usdc' ? '💰' : method.type === 'eth' ? '💎' : '💳'}
                      </div>
                      <div>
                        <div className="font-semibold">
                          {method.balance} {method.type.toUpperCase()}
                        </div>
                        <div className="text-sm text-[var(--text-secondary)]">
                          {method.network} Network
                          {method.isDefault && (
                            <span className="badge badge-primary ml-2">Default</span>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      {method.earningsAPY && (
                        <div className="text-green-600 font-medium">
                          {method.earningsAPY}% APY
                        </div>
                      )}
                      <div className="text-xs text-[var(--text-tertiary)]">
                        ${method.type === 'usdc' ? method.balance : 
                          (parseFloat(method.balance) * 2500).toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-4 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-lg font-bold text-green-600">
                    ${calculateTotalBalance().toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-600">Total USDC Balance</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-blue-600">
                    +${calculateMonthlyEarnings().toFixed(2)}
                  </div>
                  <div className="text-sm text-gray-600">Monthly Earnings</div>
                </div>
              </div>
            </div>
          </div>

          {/* Supported Networks */}
          <div className="card p-6">
            <h2 className="section-title">🌐 Supported Networks</h2>
            <div className="grid grid-cols-3 gap-3">
              {supportedNetworks.map((network) => (
                <div
                  key={network.name}
                  className={`card p-3 text-center transition-all ${
                    network.isDefault 
                      ? 'border-2 border-blue-500 bg-blue-50' 
                      : 'border border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-2xl mb-1">{network.icon}</div>
                  <div className="text-sm font-medium">{network.name}</div>
                  {network.isDefault && (
                    <div className="text-xs text-blue-600 mt-1">Primary</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* One-Tap Payment Demo */}
          <div className="card p-6">
            <h2 className="section-title">⚡ One-Tap Payment Demo</h2>
            <p className="text-[var(--text-secondary)] mb-4">
              Experience the fastest crypto payments with Base Account's one-tap system
            </p>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Recipient</label>
                  <input
                    type="text"
                    placeholder="@creator"
                    className="input"
                    defaultValue="@mr_beast"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Amount (USDC)</label>
                  <input
                    type="number"
                    placeholder="5.00"
                    className="input"
                    defaultValue="10.00"
                  />
                </div>
              </div>
              
              <Button
                onClick={() => handleOneTapPayment('10.00', '@mr_beast')}
                className="btn btn-primary w-full text-lg py-3"
              >
                ⚡ One-Tap Pay $10.00 USDC
              </Button>
              
              <div className="text-center text-sm text-[var(--text-secondary)]">
                ✓ No gas fees • ✓ Instant settlement • ✓ Biometric security
              </div>
            </div>
          </div>

          {/* Base Account Features */}
          <div className="card p-6">
            <h2 className="section-title">🌟 Base Account Benefits</h2>
            <div className="grid gap-4">
              <div className="flex items-start space-x-3">
                <div className="text-lg">🔐</div>
                <div>
                  <div className="font-semibold">Universal Sign-On</div>
                  <div className="text-sm text-gray-600">
                    One passkey works across every Base-enabled app - no more wallet management
                  </div>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="text-lg">⚡</div>
                <div>
                  <div className="font-semibold">One-Tap Payments</div>
                  <div className="text-sm text-gray-600">
                    Single pay() call handles gas and settlement - zero friction tipping
                  </div>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="text-lg">🔒</div>
                <div>
                  <div className="font-semibold">Private Profile Vault</div>
                  <div className="text-sm text-gray-600">
                    Verified email, phone, and address - enhanced creator verification
                  </div>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="text-lg">🌐</div>
                <div>
                  <div className="font-semibold">Multi-Chain Support</div>
                  <div className="text-sm text-gray-600">
                    One address works across 9+ EVM networks - ultimate flexibility
                  </div>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="text-lg">📱</div>
                <div>
                  <div className="font-semibold">Self-Custodial Security</div>
                  <div className="text-sm text-gray-600">
                    You hold the keys, we never touch your funds - maximum security
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
