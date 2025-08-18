/**
 * BASE PAY INTEGRATION COMPONENT
 * USDC payments with 4.1% APY earning and 1% cashback
 * One-click checkout for the ultimate tipping experience
 */

"use client";

import { useState, useEffect } from "react";
import { useAccount, useBalance, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { Button } from "./DemoComponents";

// USDC contract address on Base
const USDC_CONTRACT_ADDRESS = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913";

interface BasePayTipData {
  platform: string;
  creatorHandle: string;
  contentId?: string;
  message?: string;
  usdcAmount: string;
  ethAmount?: string;
}

interface USDCEarnings {
  balance: string;
  apy: number;
  dailyEarnings: string;
  yearlyProjected: string;
  totalEarned: string;
}

export function BasePayIntegration() {
  const { address, isConnected } = useAccount();
  const [isHydrated, setIsHydrated] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'usdc' | 'eth'>('usdc');
  const [tipData, setTipData] = useState<BasePayTipData>({
    platform: 'twitter',
    creatorHandle: '',
    usdcAmount: '5.00',
    message: ''
  });

  // Mock USDC earnings data (would be fetched from Base Pay API)
  const [usdcEarnings, setUsdcEarnings] = useState<USDCEarnings>({
    balance: '125.43',
    apy: 4.1,
    dailyEarnings: '0.014',
    yearlyProjected: '5.14',
    totalEarned: '12.73'
  });

  // Get USDC balance
  const { data: usdcBalance } = useBalance({
    address: address,
    token: USDC_CONTRACT_ADDRESS as `0x${string}`,
  });

  // Get ETH balance
  const { data: ethBalance } = useBalance({
    address: address,
  });

  const { writeContract, data: hash } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const handleBasePayTip = async () => {
    if (!isConnected || !address) {
      alert('Please connect your wallet to use Base Pay');
      return;
    }

    if (paymentMethod === 'usdc') {
      await handleUSDCTip();
    } else {
      await handleETHTip();
    }
  };

  const handleUSDCTip = async () => {
    try {
      // Convert USD to USDC (1:1 for simplicity)
      const usdcAmount = parseFloat(tipData.usdcAmount) * 1000000; // USDC has 6 decimals
      
      // This would integrate with Base Pay SDK for USDC transfers
      console.log('Base Pay USDC Tip:', {
        amount: usdcAmount,
        creator: tipData.creatorHandle,
        platform: tipData.platform
      });
      
      // Mock success for demo
      alert(`Successfully tipped $${tipData.usdcAmount} USDC to ${tipData.creatorHandle}! 🎉\n\nYour remaining USDC continues earning 4.1% APY!`);
      
    } catch (error) {
      console.error('Base Pay tip failed:', error);
      alert('Tip failed. Please try again.');
    }
  };

  const handleETHTip = async () => {
    try {
      // Standard ETH tip through smart contract
      console.log('ETH Tip:', tipData);
      alert(`ETH tip functionality would be processed here`);
    } catch (error) {
      console.error('ETH tip failed:', error);
    }
  };

  // Calculate cashback (1% on all purchases)
  const calculateCashback = (amount: string) => {
    return (parseFloat(amount) * 0.01).toFixed(2);
  };

  // Calculate APY earnings
  const calculateAPYEarnings = (balance: string, days: number) => {
    const daily = (parseFloat(balance) * 0.041) / 365;
    return (daily * days).toFixed(4);
  };

  if (!isHydrated) {
    return <div className="loading">Loading Base Pay...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
          💳 Base Pay Integration
        </h1>
        <p className="text-[var(--text-secondary)]">
          Tip with USDC and earn 4.1% APY + 1% cashback
        </p>
      </div>

      {/* Base Pay Benefits Banner */}
      <div className="card p-6 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-blue-600">4.1%</div>
            <div className="text-sm text-gray-600">APY on USDC</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-600">1%</div>
            <div className="text-sm text-gray-600">Cashback</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-600">⚡</div>
            <div className="text-sm text-gray-600">Instant</div>
          </div>
        </div>
      </div>

      {/* Wallet Balance Overview */}
      <div className="card p-6">
        <h2 className="section-title">💰 Your Balance</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="card p-4 text-center">
            <div className="text-lg font-bold text-blue-600">
              ${usdcBalance ? parseFloat(usdcBalance.formatted).toFixed(2) : '0.00'} USDC
            </div>
            <div className="text-sm text-gray-600">
              Earning: +${usdcEarnings.dailyEarnings}/day
            </div>
            <div className="text-xs text-gray-500 mt-1">
              Projected yearly: +${usdcEarnings.yearlyProjected}
            </div>
          </div>
          <div className="card p-4 text-center">
            <div className="text-lg font-bold text-gray-600">
              {ethBalance ? parseFloat(ethBalance.formatted).toFixed(4) : '0.0000'} ETH
            </div>
            <div className="text-sm text-gray-600">
              ~${ethBalance ? (parseFloat(ethBalance.formatted) * 2500).toFixed(2) : '0.00'} USD
            </div>
          </div>
        </div>
      </div>

      {/* Payment Method Selection */}
      <div className="card p-6">
        <h2 className="section-title">💳 Payment Method</h2>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setPaymentMethod('usdc')}
            className={`card p-4 text-center transition-all ${
              paymentMethod === 'usdc' 
                ? 'border-2 border-blue-500 bg-blue-50' 
                : 'border border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="text-lg font-semibold">💰 Base Pay (USDC)</div>
            <div className="text-sm text-green-600 mt-1">✓ 4.1% APY + 1% cashback</div>
            <div className="text-xs text-gray-600 mt-1">Recommended</div>
          </button>
          
          <button
            onClick={() => setPaymentMethod('eth')}
            className={`card p-4 text-center transition-all ${
              paymentMethod === 'eth' 
                ? 'border-2 border-purple-500 bg-purple-50' 
                : 'border border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="text-lg font-semibold">⚡ ETH</div>
            <div className="text-sm text-gray-600 mt-1">Traditional crypto</div>
            <div className="text-xs text-gray-600 mt-1">Standard option</div>
          </button>
        </div>
      </div>

      {/* Tip Form */}
      <div className="card p-6">
        <h2 className="section-title">
          {paymentMethod === 'usdc' ? '💳 Base Pay Tip' : '⚡ ETH Tip'}
        </h2>
        
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Platform</label>
              <select
                value={tipData.platform}
                onChange={(e) => setTipData({...tipData, platform: e.target.value})}
                className="input"
              >
                <option value="twitter">🐦 Twitter/X</option>
                <option value="youtube">📺 YouTube</option>
                <option value="instagram">📷 Instagram</option>
                <option value="tiktok">🎵 TikTok</option>
                <option value="twitch">🎮 Twitch</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Creator Handle</label>
              <input
                type="text"
                value={tipData.creatorHandle}
                onChange={(e) => setTipData({...tipData, creatorHandle: e.target.value})}
                placeholder="@username"
                className="input"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Amount {paymentMethod === 'usdc' ? '(USD)' : '(ETH)'}
            </label>
            {paymentMethod === 'usdc' ? (
              <div>
                <div className="flex space-x-2 mb-3">
                  {['1.00', '5.00', '10.00', '25.00'].map((amount) => (
                    <button
                      key={amount}
                      onClick={() => setTipData({...tipData, usdcAmount: amount})}
                      className={`btn btn-sm ${
                        tipData.usdcAmount === amount ? 'btn-primary' : 'btn-secondary'
                      }`}
                    >
                      ${amount}
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  value={tipData.usdcAmount}
                  onChange={(e) => setTipData({...tipData, usdcAmount: e.target.value})}
                  placeholder="5.00"
                  step="0.01"
                  min="0.01"
                  className="input"
                />
              </div>
            ) : (
              <input
                type="number"
                value={tipData.ethAmount || '0.001'}
                onChange={(e) => setTipData({...tipData, ethAmount: e.target.value})}
                placeholder="0.001"
                step="0.001"
                min="0.001"
                className="input"
              />
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Message (Optional)</label>
            <textarea
              value={tipData.message}
              onChange={(e) => setTipData({...tipData, message: e.target.value})}
              placeholder="Great content! Keep it up! 🚀"
              rows={3}
              className="input resize-none"
            />
          </div>
        </div>
      </div>

      {/* Transaction Preview */}
      <div className="card p-6">
        <h2 className="section-title">📋 Transaction Preview</h2>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span>Tip Amount:</span>
            <span className="font-semibold">
              {paymentMethod === 'usdc' 
                ? `$${tipData.usdcAmount} USDC`
                : `${tipData.ethAmount || '0.001'} ETH`
              }
            </span>
          </div>
          
          {paymentMethod === 'usdc' && (
            <>
              <div className="flex justify-between text-green-600">
                <span>Cashback (1%):</span>
                <span>+${calculateCashback(tipData.usdcAmount)} USDC</span>
              </div>
              <div className="flex justify-between text-blue-600">
                <span>APY Earnings (30 days):</span>
                <span>+${calculateAPYEarnings(usdcEarnings.balance, 30)} USDC</span>
              </div>
            </>
          )}
          
          <div className="flex justify-between">
            <span>Platform Fee (2.5%):</span>
            <span>
              {paymentMethod === 'usdc' 
                ? `$${(parseFloat(tipData.usdcAmount) * 0.025).toFixed(2)} USDC`
                : `${((parseFloat(tipData.ethAmount || '0.001')) * 0.025).toFixed(6)} ETH`
              }
            </span>
          </div>
          
          <hr className="my-3" />
          
          <div className="flex justify-between font-bold">
            <span>Creator Receives:</span>
            <span>
              {paymentMethod === 'usdc' 
                ? `$${(parseFloat(tipData.usdcAmount) * 0.975).toFixed(2)} USDC`
                : `${((parseFloat(tipData.ethAmount || '0.001')) * 0.975).toFixed(6)} ETH`
              }
            </span>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="space-y-3">
        <Button
          onClick={handleBasePayTip}
          disabled={!isConnected || !tipData.creatorHandle}
          className={`btn w-full text-lg py-4 ${
            paymentMethod === 'usdc' 
              ? 'btn-primary bg-gradient-to-r from-blue-500 to-purple-500' 
              : 'btn-primary'
          }`}
        >
          {paymentMethod === 'usdc' ? (
            <>💳 Pay with Base Pay (${tipData.usdcAmount} USDC)</>
          ) : (
            <>⚡ Pay with ETH ({tipData.ethAmount || '0.001'} ETH)</>
          )}
        </Button>

        {paymentMethod === 'usdc' && (
          <div className="text-center text-sm text-gray-600">
            ✓ Earn 4.1% APY on remaining balance • ✓ 1% cashback • ✓ Instant settlement
          </div>
        )}
      </div>

      {/* Base Pay Benefits Details */}
      <div className="card p-6">
        <h2 className="section-title">🌟 Why Use Base Pay?</h2>
        <div className="grid gap-4">
          <div className="flex items-start space-x-3">
            <div className="text-lg">💰</div>
            <div>
              <div className="font-semibold">Earn While You Hold</div>
              <div className="text-sm text-gray-600">
                Your USDC automatically earns 4.1% APY until you spend it
              </div>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <div className="text-lg">🎁</div>
            <div>
              <div className="font-semibold">Instant Cashback</div>
              <div className="text-sm text-gray-600">
                Get 1% back in USDC on every tip you send
              </div>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <div className="text-lg">⚡</div>
            <div>
              <div className="font-semibold">Lightning Fast</div>
              <div className="text-sm text-gray-600">
                Tips arrive instantly, faster than any credit card
              </div>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <div className="text-lg">🔒</div>
            <div>
              <div className="font-semibold">Secure & Stable</div>
              <div className="text-sm text-gray-600">
                USDC is backed 1:1 by US dollars and highly regulated
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
