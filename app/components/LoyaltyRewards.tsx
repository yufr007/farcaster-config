/**
 * CREATOR LOYALTY REWARDS COMPONENT
 * Comprehensive supporter recognition and reward system
 * The most advanced loyalty program interface in Web3
 */

"use client";

import { useState, useEffect } from "react";
import { useAccount } from "wagmi";
import { Button } from "./DemoComponents";
import { loyaltySystem, LoyaltyReward, SupporterProfile, RewardCampaign, LOYALTY_TIERS, LoyaltyTier } from "../../lib/loyaltySystem";

interface RewardFormData {
  type: 'nft' | 'token' | 'exclusive_content' | 'shoutout' | 'merch' | 'experience' | 'early_access';
  title: string;
  description: string;
  value: string;
  imageUrl: string;
  requirementTier: string;
  minTipped: string;
  minTipCount: string;
  totalSupply: string;
  unlimited: boolean;
  expiryDays: string;
}

export function LoyaltyRewards() {
  const { address } = useAccount();
  const [isHydrated, setIsHydrated] = useState(false);
  const [activeView, setActiveView] = useState<'overview' | 'supporters' | 'rewards' | 'campaigns' | 'analytics'>('overview');
  const [loading, setLoading] = useState(true);

  // Data state
  const [supporters, setSupporters] = useState<SupporterProfile[]>([]);
  const [rewards, setRewards] = useState<LoyaltyReward[]>([]);
  const [campaigns, setCampaigns] = useState<RewardCampaign[]>([]);
  const [analytics, setAnalytics] = useState<any>(null);

  // UI state
  const [showCreateReward, setShowCreateReward] = useState(false);
  const [showCreateCampaign, setShowCreateCampaign] = useState(false);
  const [selectedSupporter, setSelectedSupporter] = useState<SupporterProfile | null>(null);

  // Form state
  const [rewardForm, setRewardForm] = useState<RewardFormData>({
    type: 'nft',
    title: '',
    description: '',
    value: '0.01',
    imageUrl: '',
    requirementTier: 'fan',
    minTipped: '',
    minTipCount: '',
    totalSupply: '10',
    unlimited: false,
    expiryDays: '30'
  });

  useEffect(() => {
    setIsHydrated(true);
    if (address) {
      loadLoyaltyData();
    }
  }, [address]);

  const loadLoyaltyData = async () => {
    if (!address) return;
    
    setLoading(true);
    try {
      // Load analytics first
      const analyticsData = await loyaltySystem.getLoyaltyAnalytics(address);
      setAnalytics(analyticsData);
      setSupporters(analyticsData.topSupporters);

      // Load rewards and campaigns
      const rewardsData = await loyaltySystem.getCreatorRewards(address);
      setRewards(rewardsData);

      const campaignsData = await loyaltySystem.getCreatorCampaigns(address);
      setCampaigns(campaignsData);

    } catch (error) {
      console.error('Failed to load loyalty data:', error);
    } finally {
      setLoading(false);
    }
  };

  const createReward = async () => {
    if (!address) return;

    try {
      const reward = await loyaltySystem.createReward(address, {
        type: rewardForm.type,
        title: rewardForm.title,
        description: rewardForm.description,
        value: rewardForm.value,
        imageUrl: rewardForm.imageUrl || undefined,
        requirement: {
          tier: rewardForm.requirementTier,
          minTipped: rewardForm.minTipped ? parseFloat(rewardForm.minTipped) : undefined,
          minTipCount: rewardForm.minTipCount ? parseInt(rewardForm.minTipCount) : undefined
        },
        supply: {
          total: parseInt(rewardForm.totalSupply),
          claimed: 0,
          unlimited: rewardForm.unlimited
        },
        isActive: true,
        expiresAt: rewardForm.expiryDays ? 
          new Date(Date.now() + parseInt(rewardForm.expiryDays) * 24 * 60 * 60 * 1000) : 
          undefined
      });

      setRewards([...rewards, reward]);
      setShowCreateReward(false);
      
      // Reset form
      setRewardForm({
        type: 'nft',
        title: '',
        description: '',
        value: '0.01',
        imageUrl: '',
        requirementTier: 'fan',
        minTipped: '',
        minTipCount: '',
        totalSupply: '10',
        unlimited: false,
        expiryDays: '30'
      });
    } catch (error) {
      console.error('Failed to create reward:', error);
    }
  };

  const getTierIcon = (tier: LoyaltyTier) => tier.icon;
  const getTierColor = (tier: LoyaltyTier) => tier.color;

  const getRewardTypeIcon = (type: string) => {
    switch (type) {
      case 'nft': return '🖼️';
      case 'token': return '🪙';
      case 'exclusive_content': return '🔒';
      case 'shoutout': return '📢';
      case 'merch': return '👕';
      case 'experience': return '🎉';
      case 'early_access': return '⚡';
      default: return '🎁';
    }
  };

  if (!isHydrated) {
    return <div className="loading">Loading loyalty system...</div>;
  }

  if (!address) {
    return (
      <div className="card p-8 text-center">
        <div className="text-4xl mb-4">👑</div>
        <h2 className="text-xl font-semibold mb-2">Creator Loyalty Hub</h2>
        <p className="text-[var(--text-secondary)] mb-4">
          Connect your wallet to manage supporter rewards and loyalty programs
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
          👑 Loyalty Rewards
        </h1>
        <p className="text-[var(--text-secondary)]">
          Reward your most loyal supporters with exclusive perks and benefits
        </p>
      </div>

      {/* Navigation */}
      <div className="card p-2">
        <div className="grid grid-cols-5 gap-1">
          {(['overview', 'supporters', 'rewards', 'campaigns', 'analytics'] as const).map((view) => (
            <button
              key={view}
              onClick={() => setActiveView(view)}
              className={`nav-tab ${activeView === view ? 'active' : ''}`}
            >
              {view === 'overview' ? '📊 Overview' :
               view === 'supporters' ? '👥 Supporters' :
               view === 'rewards' ? '🎁 Rewards' :
               view === 'campaigns' ? '📢 Campaigns' : '📈 Analytics'}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="card p-8 text-center">
          <div className="loading mx-auto mb-4"></div>
          <p className="text-[var(--text-secondary)]">Loading loyalty data...</p>
        </div>
      ) : (
        <div className="animate-fade-in">
          {/* Overview */}
          {activeView === 'overview' && (
            <div className="space-y-6">
              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="card p-4 text-center">
                  <div className="text-2xl font-bold text-[var(--primary)] mb-1">
                    {analytics?.totalSupporters || 0}
                  </div>
                  <div className="text-sm text-[var(--text-secondary)]">Total Supporters</div>
                </div>
                <div className="card p-4 text-center">
                  <div className="text-2xl font-bold text-[var(--primary)] mb-1">
                    {analytics?.averageLoyaltyScore?.toFixed(0) || 0}
                  </div>
                  <div className="text-sm text-[var(--text-secondary)]">Avg Loyalty Score</div>
                </div>
                <div className="card p-4 text-center">
                  <div className="text-2xl font-bold text-[var(--primary)] mb-1">
                    {rewards.length}
                  </div>
                  <div className="text-sm text-[var(--text-secondary)]">Active Rewards</div>
                </div>
                <div className="card p-4 text-center">
                  <div className="text-2xl font-bold text-[var(--primary)] mb-1">
                    {analytics?.retentionRate?.toFixed(0) || 0}%
                  </div>
                  <div className="text-sm text-[var(--text-secondary)]">Retention Rate</div>
                </div>
              </div>

              {/* Loyalty Tiers Breakdown */}
              <div className="card p-6">
                <h2 className="section-title">Supporter Tiers</h2>
                <div className="grid gap-3">
                  {LOYALTY_TIERS.map((tier) => {
                    const count = analytics?.tierDistribution?.[tier.id] || 0;
                    const percentage = analytics?.totalSupporters > 0 ? 
                      (count / analytics.totalSupporters) * 100 : 0;
                    
                    return (
                      <div key={tier.id} className="card p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <span className="text-2xl">{tier.icon}</span>
                            <div>
                              <h3 className="font-semibold" style={{ color: tier.color }}>
                                {tier.name}
                              </h3>
                              <p className="text-sm text-[var(--text-secondary)]">
                                {tier.minTotalTipped} ETH • {tier.minTipCount} tips
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold">{count}</div>
                            <div className="text-sm text-[var(--text-secondary)]">
                              {percentage.toFixed(1)}%
                            </div>
                          </div>
                        </div>
                        
                        {/* Progress bar */}
                        <div className="mt-3">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="h-2 rounded-full transition-all"
                              style={{ 
                                width: `${percentage}%`,
                                backgroundColor: tier.color
                              }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 gap-4">
                <Button
                  onClick={() => setShowCreateReward(true)}
                  className="btn btn-primary"
                >
                  🎁 Create New Reward
                </Button>
                <Button
                  onClick={() => setShowCreateCampaign(true)}
                  className="btn btn-secondary"
                >
                  📢 Launch Campaign
                </Button>
              </div>
            </div>
          )}

          {/* Supporters View */}
          {activeView === 'supporters' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="section-title">Your Supporters</h2>
                <div className="text-sm text-[var(--text-secondary)]">
                  {supporters.length} supporters
                </div>
              </div>

              <div className="space-y-3">
                {supporters.map((supporter) => (
                  <div key={supporter.address} className="card p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="text-2xl">{getTierIcon(supporter.currentTier)}</div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2">
                            <h3 className="font-semibold">{supporter.displayName}</h3>
                            <span 
                              className="badge text-white text-xs"
                              style={{ backgroundColor: getTierColor(supporter.currentTier) }}
                            >
                              {supporter.currentTier.name}
                            </span>
                          </div>
                          <div className="text-sm text-[var(--text-secondary)] mt-1">
                            {supporter.address.slice(0, 8)}...{supporter.address.slice(-4)}
                          </div>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {supporter.badges.slice(0, 3).map((badge, index) => (
                              <span key={index} className="badge badge-primary text-xs">
                                {badge}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="font-bold text-[var(--primary)]">
                          {supporter.totalTipped.toFixed(3)} ETH
                        </div>
                        <div className="text-sm text-[var(--text-secondary)]">
                          {supporter.tipCount} tips
                        </div>
                        <div className="text-xs text-[var(--text-tertiary)]">
                          Loyalty: {supporter.loyaltyScore}/1000
                        </div>
                        <div className="text-xs text-[var(--text-tertiary)]">
                          🔥 {supporter.streakDays}d streak
                        </div>
                      </div>
                    </div>
                    
                    {/* Next tier progress */}
                    {supporter.nextTierProgress.progressPercentage < 100 && (
                      <div className="mt-3">
                        <div className="flex justify-between text-xs text-[var(--text-secondary)] mb-1">
                          <span>Progress to {supporter.nextTierProgress.tier.name}</span>
                          <span>{supporter.nextTierProgress.progressPercentage.toFixed(1)}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-[var(--primary)] h-2 rounded-full transition-all"
                            style={{ width: `${supporter.nextTierProgress.progressPercentage}%` }}
                          ></div>
                        </div>
                        <div className="text-xs text-[var(--text-tertiary)] mt-1">
                          Needs {supporter.nextTierProgress.tippedNeeded.toFixed(3)} ETH more
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Rewards View */}
          {activeView === 'rewards' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="section-title">Reward Management</h2>
                <Button
                  onClick={() => setShowCreateReward(true)}
                  className="btn btn-primary"
                >
                  + Create Reward
                </Button>
              </div>

              <div className="grid gap-4">
                {rewards.map((reward) => (
                  <div key={reward.id} className="card p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4">
                        <div className="text-3xl">{getRewardTypeIcon(reward.type)}</div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-[var(--text-primary)]">
                            {reward.title}
                          </h3>
                          <p className="text-sm text-[var(--text-secondary)] mt-1">
                            {reward.description}
                          </p>
                          <div className="flex items-center space-x-4 text-xs text-[var(--text-tertiary)] mt-2">
                            <span>Value: {reward.value} ETH</span>
                            <span>Type: {reward.type.replace('_', ' ')}</span>
                            {reward.requirement.tier && (
                              <span>Requires: {reward.requirement.tier} tier</span>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-sm font-medium">
                          {reward.supply.claimed}/{reward.supply.unlimited ? '∞' : reward.supply.total}
                        </div>
                        <div className="text-xs text-[var(--text-secondary)]">
                          {reward.isActive ? '✅ Active' : '❌ Inactive'}
                        </div>
                        {reward.expiresAt && (
                          <div className="text-xs text-orange-500">
                            Expires: {reward.expiresAt.toLocaleDateString()}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                
                {rewards.length === 0 && (
                  <div className="card p-8 text-center">
                    <div className="text-4xl mb-4">🎁</div>
                    <p className="text-[var(--text-secondary)]">
                      No rewards created yet. Create your first reward to start building loyalty!
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Create Reward Modal */}
          {showCreateReward && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="card p-6 max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
                <h2 className="section-title mb-4">Create New Reward</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Reward Type</label>
                    <select
                      value={rewardForm.type}
                      onChange={(e) => setRewardForm({...rewardForm, type: e.target.value as any})}
                      className="input"
                    >
                      <option value="nft">🖼️ NFT</option>
                      <option value="token">🪙 Token</option>
                      <option value="exclusive_content">🔒 Exclusive Content</option>
                      <option value="shoutout">📢 Shoutout</option>
                      <option value="merch">👕 Merchandise</option>
                      <option value="experience">🎉 Experience</option>
                      <option value="early_access">⚡ Early Access</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Title</label>
                    <input
                      type="text"
                      value={rewardForm.title}
                      onChange={(e) => setRewardForm({...rewardForm, title: e.target.value})}
                      placeholder="Limited Edition NFT"
                      className="input"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Description</label>
                    <textarea
                      value={rewardForm.description}
                      onChange={(e) => setRewardForm({...rewardForm, description: e.target.value})}
                      placeholder="Exclusive NFT for our most loyal supporters..."
                      rows={3}
                      className="input resize-none"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Value (ETH)</label>
                      <input
                        type="number"
                        value={rewardForm.value}
                        onChange={(e) => setRewardForm({...rewardForm, value: e.target.value})}
                        step="0.001"
                        className="input"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Required Tier</label>
                      <select
                        value={rewardForm.requirementTier}
                        onChange={(e) => setRewardForm({...rewardForm, requirementTier: e.target.value})}
                        className="input"
                      >
                        {LOYALTY_TIERS.map((tier) => (
                          <option key={tier.id} value={tier.id}>
                            {tier.icon} {tier.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Total Supply</label>
                      <input
                        type="number"
                        value={rewardForm.totalSupply}
                        onChange={(e) => setRewardForm({...rewardForm, totalSupply: e.target.value})}
                        disabled={rewardForm.unlimited}
                        className="input"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Expires (days)</label>
                      <input
                        type="number"
                        value={rewardForm.expiryDays}
                        onChange={(e) => setRewardForm({...rewardForm, expiryDays: e.target.value})}
                        className="input"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={rewardForm.unlimited}
                        onChange={(e) => setRewardForm({...rewardForm, unlimited: e.target.checked})}
                      />
                      <span className="text-sm">Unlimited supply</span>
                    </label>
                  </div>
                </div>
                
                <div className="flex space-x-3 mt-6">
                  <Button
                    onClick={createReward}
                    className="btn btn-primary flex-1"
                    disabled={!rewardForm.title || !rewardForm.description}
                  >
                    Create Reward
                  </Button>
                  <Button
                    onClick={() => setShowCreateReward(false)}
                    className="btn btn-secondary"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
