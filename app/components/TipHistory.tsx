"use client";

import { useState, useEffect } from "react";
import { Button } from "./DemoComponents";
import { Icon } from "./DemoComponents";
import { useAccount } from "wagmi";

// Mock tip data - replace with actual contract calls
const MOCK_TIPS = [
  {
    id: 1,
    tipper: "0x1234...5678",
    recipient: "0x8765...4321",
    amount: "0.005",
    platform: "twitter",
    handle: "@cryptocreator",
    contentId: "123456789",
    message: "Amazing content! Keep it up! 🚀",
    timestamp: Date.now() - 3600000, // 1 hour ago
    claimed: false
  },
  {
    id: 2,
    tipper: "0x8765...4321",
    recipient: "0x1234...5678",
    amount: "0.01",
    platform: "youtube",
    handle: "@techreviewer",
    contentId: "yt_video_123",
    message: "Great tutorial, helped me a lot!",
    timestamp: Date.now() - 7200000, // 2 hours ago
    claimed: true
  },
  {
    id: 3,
    tipper: "0xabcd...efgh",
    recipient: "0x1234...5678",
    amount: "0.002",
    platform: "instagram",
    handle: "@artgallery",
    contentId: "ig_post_456",
    message: "Beautiful artwork! 💎",
    timestamp: Date.now() - 86400000, // 1 day ago
    claimed: false
  }
];

const PLATFORMS = [
  { id: "twitter", name: "Twitter/X", icon: "🐦" },
  { id: "youtube", name: "YouTube", icon: "📺" },
  { id: "instagram", name: "Instagram", icon: "📷" },
  { id: "tiktok", name: "TikTok", icon: "🎵" },
  { id: "twitch", name: "Twitch", icon: "🎮" }
];

export function TipHistory() {
  const { address } = useAccount();
  const [tips, setTips] = useState(MOCK_TIPS);
  const [filter, setFilter] = useState("all"); // all, sent, received
  const [selectedPlatform, setSelectedPlatform] = useState("all");
  const [isHydrated, setIsHydrated] = useState(false);

  // Handle hydration
  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const formatTime = (timestamp: number) => {
    const now = Date.now();
    const diff = now - timestamp;
    
    if (diff < 60000) return "Just now";
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    return `${Math.floor(diff / 86400000)}d ago`;
  };

  const getPlatformIcon = (platformId: string) => {
    return PLATFORMS.find(p => p.id === platformId)?.icon || "🌐";
  };

  const getPlatformName = (platformId: string) => {
    return PLATFORMS.find(p => p.id === platformId)?.name || "Unknown";
  };

  const filteredTips = tips.filter(tip => {
    const platformMatch = selectedPlatform === "all" || tip.platform === selectedPlatform;
    
    if (filter === "sent") {
      return platformMatch && tip.tipper === address;
    } else if (filter === "received") {
      return platformMatch && tip.recipient === address;
    }
    
    return platformMatch;
  });

  const stats = {
    totalSent: tips.filter(t => t.tipper === address).length,
    totalReceived: tips.filter(t => t.recipient === address).length,
    totalAmount: tips
      .filter(t => t.recipient === address)
      .reduce((sum, t) => sum + parseFloat(t.amount), 0)
      .toFixed(3)
  };

  // Don't render until hydrated
  if (!isHydrated) {
    return <div className="space-y-6">Loading...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="bg-white rounded-lg p-4 border border-[var(--app-gray)]">
        <h3 className="text-lg font-semibold mb-4">📊 Your Tip Stats</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-[var(--app-accent)]">
              {stats.totalSent}
            </div>
            <div className="text-sm text-[var(--ock-text-foreground-muted)]">
              Tips Sent
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {stats.totalReceived}
            </div>
            <div className="text-sm text-[var(--ock-text-foreground-muted)]">
              Tips Received
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">
              {stats.totalAmount}
            </div>
            <div className="text-sm text-[var(--ock-text-foreground-muted)]">
              Total Received
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="space-y-4">
        {/* Filter Tabs */}
        <div className="flex space-x-1 bg-[var(--app-gray)] rounded-lg p-1">
          <button
            onClick={() => setFilter("all")}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
              filter === "all"
                ? "bg-white text-[var(--app-accent)] shadow-sm"
                : "text-[var(--ock-text-foreground-muted)] hover:text-[var(--app-foreground)]"
            }`}
          >
            All Tips
          </button>
          <button
            onClick={() => setFilter("sent")}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
              filter === "sent"
                ? "bg-white text-[var(--app-accent)] shadow-sm"
                : "text-[var(--ock-text-foreground-muted)] hover:text-[var(--app-foreground)]"
            }`}
          >
            Sent
          </button>
          <button
            onClick={() => setFilter("received")}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
              filter === "received"
                ? "bg-white text-[var(--app-accent)] shadow-sm"
                : "text-[var(--ock-text-foreground-muted)] hover:text-[var(--app-foreground)]"
            }`}
          >
            Received
          </button>
        </div>

        {/* Platform Filter */}
        <div>
          <label className="block text-sm font-medium mb-2">Filter by Platform</label>
          <select
            value={selectedPlatform}
            onChange={(e) => setSelectedPlatform(e.target.value)}
            className="w-full px-3 py-2 border border-[var(--app-gray)] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[var(--app-accent)]"
          >
            <option value="all">All Platforms</option>
            {PLATFORMS.map((platform) => (
              <option key={platform.id} value={platform.id}>
                {platform.icon} {platform.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Tips List */}
      <div className="space-y-3">
        <h3 className="font-semibold">Recent Tips</h3>
        
        {filteredTips.length === 0 ? (
          <div className="text-center py-8 text-[var(--ock-text-foreground-muted)]">
            <Icon name="inbox" size="lg" className="mx-auto mb-2 opacity-50" />
            <p>No tips found with current filters</p>
          </div>
        ) : (
          filteredTips.map((tip) => (
            <div
              key={tip.id}
              className="bg-white rounded-lg p-4 border border-[var(--app-gray)]"
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-lg">{getPlatformIcon(tip.platform)}</span>
                  <div>
                    <div className="font-medium">
                      {tip.handle} ({getPlatformName(tip.platform)})
                    </div>
                    <div className="text-sm text-[var(--ock-text-foreground-muted)]">
                      {formatTime(tip.timestamp)}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-[var(--app-accent)]">
                    {tip.amount} ETH
                  </div>
                  <div className="text-xs text-[var(--ock-text-foreground-muted)]">
                    {tip.claimed ? "✅ Claimed" : "⏳ Pending"}
                  </div>
                </div>
              </div>

              {tip.message && (
                <div className="mb-3 p-3 bg-[var(--app-gray)] rounded-lg">
                  <p className="text-sm">{tip.message}</p>
                </div>
              )}

              <div className="flex justify-between items-center text-xs text-[var(--ock-text-foreground-muted)]">
                <span>From: {formatAddress(tip.tipper)}</span>
                <span>To: {formatAddress(tip.recipient)}</span>
              </div>

              {tip.contentId && (
                <div className="mt-2 text-xs text-[var(--ock-text-foreground-muted)]">
                  Content ID: {tip.contentId}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Connect Wallet Prompt */}
      {!address && (
        <div className="p-4 bg-[var(--app-gray)] rounded-lg text-center">
          <p className="text-sm text-[var(--ock-text-foreground-muted)]">
            Connect your wallet to view tip history
          </p>
        </div>
      )}
    </div>
  );
}
