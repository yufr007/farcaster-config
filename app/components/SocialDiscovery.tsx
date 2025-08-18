/**
 * SOCIAL DISCOVERY COMPONENT
 * Viral mechanics to drive user acquisition and engagement
 * Optimized for Mini App viral growth metrics
 */

"use client";

import { useState, useEffect } from "react";
import { Button } from "./DemoComponents";
import { useAccount } from "wagmi";

interface TrendingCreator {
  id: string;
  handle: string;
  platform: string;
  avatar: string;
  totalTips: number;
  tipCount: number;
  growth: number;
  category: string;
}

interface ViralTip {
  id: string;
  amount: string;
  from: string;
  to: string;
  platform: string;
  message: string;
  timestamp: Date;
  likes: number;
}

export function SocialDiscovery() {
  const { address, isConnected } = useAccount();
  const [isHydrated, setIsHydrated] = useState(false);
  const [activeTab, setActiveTab] = useState<'trending' | 'recent' | 'leaderboard'>('trending');

  // Mock trending creators (would be real data from contract)
  const [trendingCreators] = useState<TrendingCreator[]>([
    {
      id: '1',
      handle: '@mr_beast',
      platform: 'YouTube',
      avatar: '🎬',
      totalTips: 12.5,
      tipCount: 847,
      growth: 245,
      category: 'Entertainment'
    },
    {
      id: '2', 
      handle: '@pewdiepie',
      platform: 'YouTube',
      avatar: '🎮',
      totalTips: 8.3,
      tipCount: 623,
      growth: 189,
      category: 'Gaming'
    },
    {
      id: '3',
      handle: '@elonmusk',
      platform: 'Twitter',
      avatar: '🚀',
      totalTips: 15.7,
      tipCount: 1205,
      growth: 312,
      category: 'Tech'
    },
    {
      id: '4',
      handle: '@taylorswift',
      platform: 'Instagram',
      avatar: '🎵',
      totalTips: 9.8,
      tipCount: 756,
      growth: 203,
      category: 'Music'
    },
    {
      id: '5',
      handle: '@ninja',
      platform: 'Twitch',
      avatar: '🎯',
      totalTips: 6.4,
      tipCount: 445,
      growth: 156,
      category: 'Gaming'
    }
  ]);

  // Mock recent viral tips
  const [viralTips] = useState<ViralTip[]>([
    {
      id: '1',
      amount: '0.1 ETH',
      from: 'Anonymous Supporter',
      to: '@mr_beast',
      platform: 'YouTube',
      message: 'Amazing video! Keep changing the world! 🌍',
      timestamp: new Date(Date.now() - 5 * 60000),
      likes: 234
    },
    {
      id: '2',
      amount: '0.05 ETH',
      from: 'CryptoFan2024',
      to: '@elonmusk',
      platform: 'Twitter',
      message: 'Thanks for pushing crypto forward! 🚀',
      timestamp: new Date(Date.now() - 12 * 60000),
      likes: 156
    },
    {
      id: '3',
      amount: '0.025 ETH',
      from: 'SwiftieForever',
      to: '@taylorswift',
      platform: 'Instagram',
      message: 'New album is incredible! 💫',
      timestamp: new Date(Date.now() - 18 * 60000),
      likes: 89
    }
  ]);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const formatTimeAgo = (date: Date) => {
    const minutes = Math.floor((Date.now() - date.getTime()) / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'youtube': return '📺';
      case 'twitter': return '🐦';
      case 'instagram': return '📷';
      case 'tiktok': return '🎵';
      case 'twitch': return '🎮';
      default: return '🌐';
    }
  };

  const handleTipCreator = (creator: TrendingCreator) => {
    // This would open the tip modal with pre-filled creator data
    console.log('Tip creator:', creator);
    alert(`Opening tip flow for ${creator.handle} on ${creator.platform}!`);
  };

  const handleShareTip = (tip: ViralTip) => {
    // Social sharing functionality
    const shareText = `Just saw someone tip ${tip.amount} to ${tip.to} on OnchainTipJar! 🚀 #CryptoTipping #CreatorEconomy`;
    
    if (navigator.share) {
      navigator.share({
        title: 'OnchainTipJar - Viral Tip',
        text: shareText,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(shareText + ' ' + window.location.href);
      alert('Share link copied to clipboard!');
    }
  };

  if (!isHydrated) {
    return <div className="loading">Loading social discovery...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
          🌟 Discover & Support Creators
        </h1>
        <p className="text-[var(--text-secondary)]">
          Join the creator economy revolution - tip anyone, anywhere!
        </p>
      </div>

      {/* Stats Banner */}
      <div className="card p-4 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-blue-600">1,247</div>
            <div className="text-sm text-gray-600">Tips Today</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-600">52.3 ETH</div>
            <div className="text-sm text-gray-600">Volume 24h</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-600">892</div>
            <div className="text-sm text-gray-600">Active Creators</div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="card p-2">
        <div className="grid grid-cols-3 gap-1">
          {(['trending', 'recent', 'leaderboard'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`nav-tab ${activeTab === tab ? 'active' : ''}`}
            >
              {tab === 'trending' ? '🔥 Trending' :
               tab === 'recent' ? '⚡ Live Tips' : '🏆 Leaderboard'}
            </button>
          ))}
        </div>
      </div>

      {/* Trending Creators */}
      {activeTab === 'trending' && (
        <div className="space-y-4">
          <h2 className="section-title">🔥 Trending Creators</h2>
          <div className="space-y-3">
            {trendingCreators.map((creator, index) => (
              <div key={creator.id} className="card p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-bold text-gray-400">#{index + 1}</span>
                      <div className="text-2xl">{creator.avatar}</div>
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold">{creator.handle}</span>
                        <span className="text-lg">{getPlatformIcon(creator.platform)}</span>
                        <span className="badge badge-primary text-xs">{creator.category}</span>
                      </div>
                      <div className="text-sm text-gray-600">
                        {creator.totalTips} ETH from {creator.tipCount} tips
                      </div>
                      <div className="text-xs text-green-600">
                        📈 +{creator.growth}% this week
                      </div>
                    </div>
                  </div>
                  <Button
                    onClick={() => handleTipCreator(creator)}
                    className="btn btn-primary btn-sm"
                  >
                    💰 Tip
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Viral Tips */}
      {activeTab === 'recent' && (
        <div className="space-y-4">
          <h2 className="section-title">⚡ Live Tips Feed</h2>
          <div className="space-y-3">
            {viralTips.map((tip) => (
              <div key={tip.id} className="card p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="font-medium text-green-600">{tip.amount}</span>
                      <span className="text-gray-400">→</span>
                      <span className="font-semibold">{tip.to}</span>
                      <span className="text-lg">{getPlatformIcon(tip.platform)}</span>
                      <span className="text-sm text-gray-500">{formatTimeAgo(tip.timestamp)}</span>
                    </div>
                    <div className="text-sm text-gray-600 mb-2">
                      From: <span className="font-medium">{tip.from}</span>
                    </div>
                    <div className="bg-gray-50 p-2 rounded text-sm italic mb-2">
                      "{tip.message}"
                    </div>
                    <div className="flex items-center space-x-4 text-sm">
                      <button 
                        onClick={() => {/* Like functionality */}}
                        className="flex items-center space-x-1 text-gray-500 hover:text-red-500"
                      >
                        <span>❤️</span>
                        <span>{tip.likes}</span>
                      </button>
                      <button
                        onClick={() => handleShareTip(tip)}
                        className="flex items-center space-x-1 text-gray-500 hover:text-blue-500"
                      >
                        <span>🔗</span>
                        <span>Share</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Leaderboard */}
      {activeTab === 'leaderboard' && (
        <div className="space-y-4">
          <h2 className="section-title">🏆 Top Earners This Week</h2>
          <div className="space-y-3">
            {trendingCreators
              .sort((a, b) => b.totalTips - a.totalTips)
              .map((creator, index) => (
                <div key={creator.id} className="card p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                        index === 0 ? 'bg-yellow-500' :
                        index === 1 ? 'bg-gray-400' :
                        index === 2 ? 'bg-amber-600' : 'bg-blue-500'
                      }`}>
                        {index + 1}
                      </div>
                      <div className="text-xl">{creator.avatar}</div>
                      <div>
                        <div className="font-semibold">{creator.handle}</div>
                        <div className="text-sm text-gray-600">
                          {getPlatformIcon(creator.platform)} {creator.platform}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-green-600">
                        {creator.totalTips} ETH
                      </div>
                      <div className="text-sm text-gray-600">
                        {creator.tipCount} tips
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* Call to Action */}
      <div className="card p-6 text-center bg-gradient-to-r from-purple-50 to-blue-50">
        <h3 className="text-lg font-bold mb-2">Ready to Join the Revolution? 🚀</h3>
        <p className="text-gray-600 mb-4">
          Install our browser extension and start tipping creators across ALL platforms!
        </p>
        <div className="space-y-2">
          <Button className="btn btn-primary w-full">
            🔌 Install Browser Extension
          </Button>
          <Button className="btn btn-secondary w-full">
            ⭐ Register as Creator
          </Button>
        </div>
      </div>
    </div>
  );
}
