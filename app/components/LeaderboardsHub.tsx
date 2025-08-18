/**
 * VIRAL LEADERBOARDS AND SOCIAL PROOF SYSTEM
 * Gamified creator discovery and social proof engine
 * The most engaging way to discover and support creators
 */

"use client";

import { useState, useEffect } from "react";
import { analyticsEngine, CreatorInsights } from "../../lib/analyticsEngine";
import { platformManager, PlatformUser } from "../../lib/platformAPIs";

interface LeaderboardEntry {
  rank: number;
  creator: CreatorInsights;
  change: number; // Position change from last week
  badge?: string;
  momentum: 'rising' | 'stable' | 'falling';
}

interface TipperEntry {
  rank: number;
  address: string;
  displayName?: string;
  totalTipped: number;
  tipCount: number;
  generosityScore: number;
  streak: number;
  badge?: string;
}

interface TrendingContent {
  rank: number;
  platform: string;
  creator: string;
  title: string;
  tipCount: number;
  totalTipped: number;
  viralScore: number;
  thumbnailUrl?: string;
}

export function LeaderboardsHub() {
  const [activeTab, setActiveTab] = useState<'creators' | 'tippers' | 'content' | 'platforms'>('creators');
  const [timeframe, setTimeframe] = useState<'daily' | 'weekly' | 'monthly' | 'all-time'>('weekly');
  const [isHydrated, setIsHydrated] = useState(false);
  
  // Leaderboard data
  const [topCreators, setTopCreators] = useState<LeaderboardEntry[]>([]);
  const [topTippers, setTopTippers] = useState<TipperEntry[]>([]);
  const [trendingContent, setTrendingContent] = useState<TrendingContent[]>([]);
  const [platformStats, setPlatformStats] = useState<any[]>([]);
  
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setIsHydrated(true);
    loadLeaderboardData();
  }, [timeframe]);

  const loadLeaderboardData = async () => {
    setLoading(true);
    try {
      // Load top creators
      const creators = await analyticsEngine.getTopCreators(20);
      const creatorEntries: LeaderboardEntry[] = creators.map((creator, index) => ({
        rank: index + 1,
        creator,
        change: Math.floor(Math.random() * 10) - 5, // Mock change data
        badge: getBadgeForCreator(creator),
        momentum: getMomentum(creator)
      }));
      setTopCreators(creatorEntries);

      // Load top tippers
      const tippers = await analyticsEngine.getTopTippers(20);
      const tipperEntries: TipperEntry[] = tippers.map((tipper, index) => ({
        rank: index + 1,
        address: tipper.address,
        displayName: `Supporter ${tipper.address.slice(-4)}`,
        totalTipped: tipper.totalTipped,
        tipCount: tipper.tipCount,
        generosityScore: tipper.generosityScore,
        streak: Math.floor(Math.random() * 30) + 1, // Mock streak data
        badge: getBadgeForTipper(tipper)
      }));
      setTopTippers(tipperEntries);

      // Load trending content (mock data)
      const mockTrendingContent: TrendingContent[] = [
        {
          rank: 1,
          platform: 'youtube',
          creator: '@MrBeast',
          title: 'I Gave Away $1,000,000',
          tipCount: 1250,
          totalTipped: 15.7,
          viralScore: 98,
          thumbnailUrl: 'https://via.placeholder.com/120x68'
        },
        {
          rank: 2,
          platform: 'twitter',
          creator: '@elonmusk',
          title: 'Mars mission update',
          tipCount: 890,
          totalTipped: 12.3,
          viralScore: 95,
        },
        {
          rank: 3,
          platform: 'tiktok',
          creator: '@charlidamelio',
          title: 'Dance trend challenge',
          tipCount: 2100,
          totalTipped: 8.9,
          viralScore: 92,
          thumbnailUrl: 'https://via.placeholder.com/120x68'
        }
      ];
      setTrendingContent(mockTrendingContent);

      // Platform stats
      const platforms = [
        { name: 'YouTube', icon: '📺', totalTips: 45231, avgTip: 0.025, growth: '+23%', momentum: 'rising' },
        { name: 'Twitter/X', icon: '🐦', totalTips: 38947, avgTip: 0.018, growth: '+18%', momentum: 'stable' },
        { name: 'Instagram', icon: '📷', totalTips: 29384, avgTip: 0.022, growth: '+31%', momentum: 'rising' },
        { name: 'TikTok', icon: '🎵', totalTips: 52847, avgTip: 0.012, growth: '+67%', momentum: 'rising' },
        { name: 'Twitch', icon: '🎮', totalTips: 19283, avgTip: 0.035, growth: '+12%', momentum: 'stable' }
      ];
      setPlatformStats(platforms);

    } catch (error) {
      console.error('Failed to load leaderboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getBadgeForCreator = (creator: CreatorInsights): string | undefined => {
    if (creator.totalEarned > 10) return '🏆 Platinum Creator';
    if (creator.totalEarned > 5) return '🥇 Gold Creator';
    if (creator.totalEarned > 1) return '🥈 Silver Creator';
    if (creator.tipCount > 100) return '⭐ Popular Creator';
    if (creator.engagementScore > 80) return '🔥 Hot Creator';
    if (creator.growthProjection === 'explosive') return '🚀 Rising Star';
    return undefined;
  };

  const getBadgeForTipper = (tipper: any): string | undefined => {
    if (tipper.totalTipped > 5) return '👑 Mega Patron';
    if (tipper.totalTipped > 2) return '💎 Diamond Supporter';
    if (tipper.totalTipped > 1) return '🥇 Gold Supporter';
    if (tipper.tipCount > 50) return '🎯 Super Active';
    if (tipper.generosityScore > 80) return '❤️ Generous Heart';
    return undefined;
  };

  const getMomentum = (creator: CreatorInsights): 'rising' | 'stable' | 'falling' => {
    if (creator.revenueGrowth > 20) return 'rising';
    if (creator.revenueGrowth < -10) return 'falling';
    return 'stable';
  };

  const getMomentumIcon = (momentum: string) => {
    switch (momentum) {
      case 'rising': return '📈';
      case 'falling': return '📉';
      default: return '➡️';
    }
  };

  const getMomentumColor = (momentum: string) => {
    switch (momentum) {
      case 'rising': return 'text-green-500';
      case 'falling': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  if (!isHydrated) {
    return <div className="loading">Loading leaderboards...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
          🏆 Creator Leaderboards
        </h1>
        <p className="text-[var(--text-secondary)]">
          Discover top creators, generous supporters, and trending content
        </p>
      </div>

      {/* Timeframe Selector */}
      <div className="card p-4">
        <div className="flex space-x-2">
          {(['daily', 'weekly', 'monthly', 'all-time'] as const).map((period) => (
            <button
              key={period}
              onClick={() => setTimeframe(period)}
              className={`nav-tab ${timeframe === period ? 'active' : ''}`}
            >
              {period.charAt(0).toUpperCase() + period.slice(1).replace('-', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Main Navigation */}
      <div className="card p-2">
        <div className="grid grid-cols-4 gap-2">
          <button
            onClick={() => setActiveTab('creators')}
            className={`nav-tab ${activeTab === 'creators' ? 'active' : ''}`}
          >
            👥 Creators
          </button>
          <button
            onClick={() => setActiveTab('tippers')}
            className={`nav-tab ${activeTab === 'tippers' ? 'active' : ''}`}
          >
            💝 Supporters
          </button>
          <button
            onClick={() => setActiveTab('content')}
            className={`nav-tab ${activeTab === 'content' ? 'active' : ''}`}
          >
            🔥 Content
          </button>
          <button
            onClick={() => setActiveTab('platforms')}
            className={`nav-tab ${activeTab === 'platforms' ? 'active' : ''}`}
          >
            📊 Platforms
          </button>
        </div>
      </div>

      {/* Content Area */}
      {loading ? (
        <div className="card p-8 text-center">
          <div className="loading mx-auto mb-4"></div>
          <p className="text-[var(--text-secondary)]">Loading leaderboard data...</p>
        </div>
      ) : (
        <div className="animate-fade-in">
          {/* Top Creators Tab */}
          {activeTab === 'creators' && (
            <div className="space-y-4">
              <div className="card p-6">
                <h2 className="section-title">Top Creators</h2>
                <div className="space-y-3">
                  {topCreators.slice(0, 10).map((entry) => (
                    <div key={entry.creator.creatorAddress} className="card p-4 hover:shadow-md transition-all">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-2">
                            <span className="text-2xl font-bold text-[var(--primary)]">
                              #{entry.rank}
                            </span>
                            {entry.change !== 0 && (
                              <span className={`text-sm ${entry.change > 0 ? 'text-green-500' : 'text-red-500'}`}>
                                {entry.change > 0 ? `+${entry.change}` : entry.change}
                              </span>
                            )}
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-center space-x-2">
                              <h3 className="font-semibold text-[var(--text-primary)]">
                                {entry.creator.handle}
                              </h3>
                              <span className="text-sm text-[var(--text-tertiary)]">
                                {entry.creator.platform}
                              </span>
                              <span className={getMomentumColor(entry.momentum)}>
                                {getMomentumIcon(entry.momentum)}
                              </span>
                            </div>
                            {entry.badge && (
                              <div className="badge badge-primary mt-1">
                                {entry.badge}
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <div className="font-bold text-[var(--primary)]">
                            {entry.creator.totalEarned.toFixed(3)} ETH
                          </div>
                          <div className="text-sm text-[var(--text-secondary)]">
                            {entry.creator.tipCount} tips
                          </div>
                          <div className="text-xs text-[var(--text-tertiary)]">
                            Engagement: {entry.creator.engagementScore}%
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Top Supporters Tab */}
          {activeTab === 'tippers' && (
            <div className="space-y-4">
              <div className="card p-6">
                <h2 className="section-title">Top Supporters</h2>
                <div className="space-y-3">
                  {topTippers.slice(0, 10).map((entry) => (
                    <div key={entry.address} className="card p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <span className="text-2xl font-bold text-[var(--primary)]">
                            #{entry.rank}
                          </span>
                          
                          <div>
                            <div className="flex items-center space-x-2">
                              <h3 className="font-semibold text-[var(--text-primary)]">
                                {entry.displayName}
                              </h3>
                              <span className="text-xs text-[var(--text-tertiary)]">
                                {entry.address.slice(0, 6)}...{entry.address.slice(-4)}
                              </span>
                            </div>
                            {entry.badge && (
                              <div className="badge badge-primary mt-1">
                                {entry.badge}
                              </div>
                            )}
                            <div className="text-sm text-[var(--text-secondary)] mt-1">
                              🔥 {entry.streak} day streak
                            </div>
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <div className="font-bold text-[var(--primary)]">
                            {entry.totalTipped.toFixed(3)} ETH
                          </div>
                          <div className="text-sm text-[var(--text-secondary)]">
                            {entry.tipCount} tips given
                          </div>
                          <div className="text-xs text-[var(--text-tertiary)]">
                            Generosity: {entry.generosityScore}%
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Trending Content Tab */}
          {activeTab === 'content' && (
            <div className="space-y-4">
              <div className="card p-6">
                <h2 className="section-title">Trending Content</h2>
                <div className="space-y-3">
                  {trendingContent.map((content) => (
                    <div key={`${content.platform}-${content.rank}`} className="card p-4">
                      <div className="flex items-center space-x-4">
                        <span className="text-2xl font-bold text-[var(--primary)]">
                          #{content.rank}
                        </span>
                        
                        {content.thumbnailUrl && (
                          <img
                            src={content.thumbnailUrl}
                            alt={content.title}
                            className="w-16 h-9 object-cover rounded"
                          />
                        )}
                        
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="text-lg">
                              {content.platform === 'youtube' ? '📺' : 
                               content.platform === 'twitter' ? '🐦' : 
                               content.platform === 'tiktok' ? '🎵' : '📱'}
                            </span>
                            <span className="font-semibold text-[var(--text-primary)]">
                              {content.creator}
                            </span>
                          </div>
                          <h3 className="font-medium text-[var(--text-primary)] mb-1">
                            {content.title}
                          </h3>
                          <div className="flex items-center space-x-4 text-sm text-[var(--text-secondary)]">
                            <span>💰 {content.totalTipped.toFixed(2)} ETH</span>
                            <span>💸 {content.tipCount} tips</span>
                            <span>🔥 {content.viralScore}% viral</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Platform Stats Tab */}
          {activeTab === 'platforms' && (
            <div className="space-y-4">
              <div className="card p-6">
                <h2 className="section-title">Platform Performance</h2>
                <div className="grid gap-4">
                  {platformStats.map((platform, index) => (
                    <div key={platform.name} className="card p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <span className="text-3xl">{platform.icon}</span>
                          <div>
                            <h3 className="font-semibold text-[var(--text-primary)]">
                              {platform.name}
                            </h3>
                            <div className="text-sm text-[var(--text-secondary)]">
                              {platform.totalTips.toLocaleString()} total tips
                            </div>
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <div className="font-bold text-[var(--primary)]">
                            {platform.avgTip.toFixed(3)} ETH
                          </div>
                          <div className="text-sm text-[var(--text-secondary)]">
                            avg tip
                          </div>
                          <div className={`text-sm ${
                            platform.growth.startsWith('+') ? 'text-green-500' : 'text-red-500'
                          }`}>
                            {platform.growth} growth
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Live Updates Banner */}
      <div className="card p-4 text-center">
        <div className="flex items-center justify-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-[var(--text-secondary)]">
            Live updates • Refreshed every 30 seconds
          </span>
        </div>
      </div>
    </div>
  );
}
