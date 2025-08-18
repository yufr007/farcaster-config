/**
 * CREATOR LOYALTY REWARDS SYSTEM
 * Advanced supporter recognition and reward mechanics
 * The most sophisticated loyalty program in Web3 creator economy
 */

export interface LoyaltyTier {
  id: string;
  name: string;
  minTotalTipped: number;
  minTipCount: number;
  icon: string;
  color: string;
  benefits: string[];
  exclusivePerks: string[];
}

export interface LoyaltyReward {
  id: string;
  creatorAddress: string;
  type: 'nft' | 'token' | 'exclusive_content' | 'shoutout' | 'merch' | 'experience' | 'early_access';
  title: string;
  description: string;
  value: string; // ETH value or "Priceless"
  imageUrl?: string;
  requirement: {
    tier?: string;
    minTipped?: number;
    minTipCount?: number;
    timeframe?: number; // days
    specific?: string; // custom requirement
  };
  supply: {
    total: number;
    claimed: number;
    unlimited?: boolean;
  };
  isActive: boolean;
  expiresAt?: Date;
  claimableBy: string[]; // supporter addresses
}

export interface SupporterProfile {
  address: string;
  displayName?: string;
  totalTipped: number;
  tipCount: number;
  firstTipDate: Date;
  lastTipDate: Date;
  currentTier: LoyaltyTier;
  streakDays: number;
  avgTipAmount: number;
  favoritePlatform: string;
  loyaltyScore: number; // 0-1000
  badges: string[];
  rewardsEarned: LoyaltyReward[];
  rewardsClaimed: LoyaltyReward[];
  nextTierProgress: {
    tier: LoyaltyTier;
    progressPercentage: number;
    tippedNeeded: number;
    tipsNeeded: number;
  };
}

export interface RewardCampaign {
  id: string;
  creatorAddress: string;
  title: string;
  description: string;
  type: 'milestone' | 'limited_time' | 'ongoing' | 'achievement';
  startDate: Date;
  endDate?: Date;
  rewards: LoyaltyReward[];
  participants: string[];
  budget: number; // ETH allocated
  spent: number; // ETH spent
  isActive: boolean;
  rules: string[];
  successMetrics: {
    participantTarget: number;
    currentParticipants: number;
    engagementBoost: number; // %
    newSupportersGained: number;
  };
}

export const LOYALTY_TIERS: LoyaltyTier[] = [
  {
    id: 'supporter',
    name: 'Supporter',
    minTotalTipped: 0.001,
    minTipCount: 1,
    icon: '🌱',
    color: '#10b981',
    benefits: [
      'Supporter badge',
      'Basic analytics access',
      'Community access'
    ],
    exclusivePerks: []
  },
  {
    id: 'fan',
    name: 'Fan',
    minTotalTipped: 0.01,
    minTipCount: 5,
    icon: '⭐',
    color: '#3b82f6',
    benefits: [
      'All Supporter benefits',
      'Fan-only Discord channel',
      'Monthly thank you message',
      'Priority in Q&A sessions'
    ],
    exclusivePerks: [
      'Early content access (1 hour)',
      'Behind-the-scenes updates'
    ]
  },
  {
    id: 'super_fan',
    name: 'Super Fan',
    minTotalTipped: 0.05,
    minTipCount: 15,
    icon: '🔥',
    color: '#f59e0b',
    benefits: [
      'All Fan benefits',
      'Super Fan badge',
      'Monthly video call opportunity',
      'Custom shoutouts',
      'Exclusive merch discounts'
    ],
    exclusivePerks: [
      'Early content access (24 hours)',
      'Vote on content topics',
      'Limited edition NFTs'
    ]
  },
  {
    id: 'vip',
    name: 'VIP',
    minTotalTipped: 0.1,
    minTipCount: 30,
    icon: '💎',
    color: '#8b5cf6',
    benefits: [
      'All Super Fan benefits',
      'VIP Discord role',
      'Quarterly 1-on-1 calls',
      'Free merchandise',
      'Content collaboration opportunities'
    ],
    exclusivePerks: [
      'Week early access to all content',
      'Exclusive VIP-only content',
      'Input on major decisions',
      'Annual VIP meetup invitation'
    ]
  },
  {
    id: 'legend',
    name: 'Legend',
    minTotalTipped: 0.5,
    minTipCount: 100,
    icon: '👑',
    color: '#ef4444',
    benefits: [
      'All VIP benefits',
      'Legend status recognition',
      'Monthly 1-on-1 calls',
      'Co-creation opportunities',
      'Revenue sharing on special projects'
    ],
    exclusivePerks: [
      'Lifetime early access',
      'Personal thank you videos',
      'Influence on brand partnerships',
      'Exclusive Legend-only experiences',
      'Legacy recognition in all content'
    ]
  }
];

export class LoyaltySystem {
  private supporterProfiles: Map<string, SupporterProfile> = new Map();
  private creatorRewards: Map<string, LoyaltyReward[]> = new Map();
  private activeCampaigns: Map<string, RewardCampaign[]> = new Map();

  // SUPPORTER MANAGEMENT
  
  async getSupporterProfile(supporterAddress: string, creatorAddress: string): Promise<SupporterProfile | null> {
    const key = `${supporterAddress}-${creatorAddress}`;
    let profile = this.supporterProfiles.get(key);
    
    if (!profile) {
      profile = await this.buildSupporterProfile(supporterAddress, creatorAddress);
      if (profile) {
        this.supporterProfiles.set(key, profile);
      }
    }
    
    return profile;
  }
  
  private async buildSupporterProfile(supporterAddress: string, creatorAddress: string): Promise<SupporterProfile | null> {
    // Get tipping history for this supporter-creator pair
    const tippingHistory = await this.getTippingHistory(supporterAddress, creatorAddress);
    
    if (tippingHistory.length === 0) return null;
    
    const totalTipped = tippingHistory.reduce((sum, tip) => sum + tip.amount, 0);
    const tipCount = tippingHistory.length;
    const firstTipDate = new Date(Math.min(...tippingHistory.map(tip => tip.timestamp.getTime())));
    const lastTipDate = new Date(Math.max(...tippingHistory.map(tip => tip.timestamp.getTime())));
    const avgTipAmount = totalTipped / tipCount;
    
    // Calculate current tier
    const currentTier = this.calculateTier(totalTipped, tipCount);
    
    // Calculate streak
    const streakDays = this.calculateStreak(tippingHistory);
    
    // Calculate loyalty score (0-1000)
    const loyaltyScore = this.calculateLoyaltyScore(totalTipped, tipCount, streakDays, firstTipDate);
    
    // Get favorite platform
    const platformCounts = tippingHistory.reduce((counts, tip) => {
      counts[tip.platform] = (counts[tip.platform] || 0) + 1;
      return counts;
    }, {} as Record<string, number>);
    const favoritePlatform = Object.entries(platformCounts)
      .sort((a, b) => b[1] - a[1])[0]?.[0] || 'unknown';
    
    // Calculate next tier progress
    const nextTier = this.getNextTier(currentTier);
    const nextTierProgress = nextTier ? {
      tier: nextTier,
      progressPercentage: Math.min(100, (totalTipped / nextTier.minTotalTipped) * 100),
      tippedNeeded: Math.max(0, nextTier.minTotalTipped - totalTipped),
      tipsNeeded: Math.max(0, nextTier.minTipCount - tipCount)
    } : {
      tier: currentTier,
      progressPercentage: 100,
      tippedNeeded: 0,
      tipsNeeded: 0
    };
    
    // Get badges
    const badges = this.calculateBadges(tippingHistory, totalTipped, tipCount, streakDays);
    
    // Get rewards
    const rewardsEarned = await this.getEligibleRewards(supporterAddress, creatorAddress, currentTier, totalTipped, tipCount);
    const rewardsClaimed = await this.getClaimedRewards(supporterAddress, creatorAddress);
    
    return {
      address: supporterAddress,
      displayName: `Supporter ${supporterAddress.slice(-4)}`,
      totalTipped,
      tipCount,
      firstTipDate,
      lastTipDate,
      currentTier,
      streakDays,
      avgTipAmount,
      favoritePlatform,
      loyaltyScore,
      badges,
      rewardsEarned,
      rewardsClaimed,
      nextTierProgress
    };
  }
  
  private calculateTier(totalTipped: number, tipCount: number): LoyaltyTier {
    // Find the highest tier the supporter qualifies for
    for (let i = LOYALTY_TIERS.length - 1; i >= 0; i--) {
      const tier = LOYALTY_TIERS[i];
      if (totalTipped >= tier.minTotalTipped && tipCount >= tier.minTipCount) {
        return tier;
      }
    }
    return LOYALTY_TIERS[0]; // Default to first tier
  }
  
  private getNextTier(currentTier: LoyaltyTier): LoyaltyTier | null {
    const currentIndex = LOYALTY_TIERS.findIndex(tier => tier.id === currentTier.id);
    return currentIndex < LOYALTY_TIERS.length - 1 ? LOYALTY_TIERS[currentIndex + 1] : null;
  }
  
  private calculateStreak(tippingHistory: any[]): number {
    // Calculate consecutive days with tips
    const sortedTips = tippingHistory.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
    const today = new Date();
    let streak = 0;
    let currentDate = new Date(today);
    
    for (let i = 0; i < 30; i++) { // Check last 30 days
      const dayStart = new Date(currentDate);
      dayStart.setHours(0, 0, 0, 0);
      const dayEnd = new Date(currentDate);
      dayEnd.setHours(23, 59, 59, 999);
      
      const hasTipOnDay = sortedTips.some(tip => 
        tip.timestamp >= dayStart && tip.timestamp <= dayEnd
      );
      
      if (hasTipOnDay) {
        streak++;
      } else if (i > 0) { // Allow skipping today if no tips yet
        break;
      }
      
      currentDate.setDate(currentDate.getDate() - 1);
    }
    
    return streak;
  }
  
  private calculateLoyaltyScore(totalTipped: number, tipCount: number, streakDays: number, firstTipDate: Date): number {
    const recencyScore = Math.min(200, totalTipped * 1000); // 0-200 points
    const frequencyScore = Math.min(200, tipCount * 10); // 0-200 points
    const consistencyScore = Math.min(200, streakDays * 20); // 0-200 points
    const longevityScore = Math.min(200, this.getDaysSince(firstTipDate) * 2); // 0-200 points
    const generosityScore = Math.min(200, (totalTipped / Math.max(tipCount, 1)) * 5000); // 0-200 points
    
    return Math.round(recencyScore + frequencyScore + consistencyScore + longevityScore + generosityScore);
  }
  
  private getDaysSince(date: Date): number {
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }
  
  private calculateBadges(tippingHistory: any[], totalTipped: number, tipCount: number, streakDays: number): string[] {
    const badges: string[] = [];
    
    // Tip amount badges
    if (totalTipped >= 1) badges.push('🐋 Whale Supporter');
    else if (totalTipped >= 0.5) badges.push('🦈 Big Supporter');
    else if (totalTipped >= 0.1) badges.push('🐠 Generous Supporter');
    
    // Frequency badges
    if (tipCount >= 100) badges.push('💯 Century Club');
    else if (tipCount >= 50) badges.push('⭐ Half Century');
    else if (tipCount >= 25) badges.push('🎯 Quarter Century');
    
    // Streak badges
    if (streakDays >= 30) badges.push('🔥 30-Day Streak');
    else if (streakDays >= 14) badges.push('⚡ 2-Week Streak');
    else if (streakDays >= 7) badges.push('📅 Week Warrior');
    
    // Special badges
    const isEarlySupporter = tippingHistory.length > 0 && 
      this.getDaysSince(tippingHistory[0].timestamp) > 30;
    if (isEarlySupporter) badges.push('🌟 Early Supporter');
    
    const hasLargeSingleTip = tippingHistory.some(tip => tip.amount >= 0.1);
    if (hasLargeSingleTip) badges.push('💎 Big Tipper');
    
    return badges;
  }
  
  // REWARD MANAGEMENT
  
  async createReward(creatorAddress: string, reward: Omit<LoyaltyReward, 'id' | 'creatorAddress' | 'claimableBy'>): Promise<LoyaltyReward> {
    const newReward: LoyaltyReward = {
      ...reward,
      id: Date.now().toString(),
      creatorAddress,
      claimableBy: []
    };
    
    const creatorRewards = this.creatorRewards.get(creatorAddress) || [];
    creatorRewards.push(newReward);
    this.creatorRewards.set(creatorAddress, creatorRewards);
    
    // Update eligible supporters
    await this.updateRewardEligibility(newReward);
    
    return newReward;
  }
  
  async getCreatorRewards(creatorAddress: string): Promise<LoyaltyReward[]> {
    return this.creatorRewards.get(creatorAddress) || [];
  }
  
  async getEligibleRewards(supporterAddress: string, creatorAddress: string, tier: LoyaltyTier, totalTipped: number, tipCount: number): Promise<LoyaltyReward[]> {
    const allRewards = await this.getCreatorRewards(creatorAddress);
    
    return allRewards.filter(reward => {
      if (!reward.isActive) return false;
      if (reward.expiresAt && reward.expiresAt < new Date()) return false;
      if (reward.supply.claimed >= reward.supply.total && !reward.supply.unlimited) return false;
      
      const req = reward.requirement;
      if (req.tier && !this.tierMeetsRequirement(tier, req.tier)) return false;
      if (req.minTipped && totalTipped < req.minTipped) return false;
      if (req.minTipCount && tipCount < req.minTipCount) return false;
      
      return true;
    });
  }
  
  private tierMeetsRequirement(currentTier: LoyaltyTier, requiredTierId: string): boolean {
    const currentIndex = LOYALTY_TIERS.findIndex(tier => tier.id === currentTier.id);
    const requiredIndex = LOYALTY_TIERS.findIndex(tier => tier.id === requiredTierId);
    return currentIndex >= requiredIndex;
  }
  
  async claimReward(supporterAddress: string, rewardId: string): Promise<boolean> {
    // Find the reward
    let targetReward: LoyaltyReward | null = null;
    for (const [creatorAddress, rewards] of this.creatorRewards.entries()) {
      const reward = rewards.find(r => r.id === rewardId);
      if (reward) {
        targetReward = reward;
        break;
      }
    }
    
    if (!targetReward) return false;
    
    // Check if supporter is eligible
    const profile = await this.getSupporterProfile(supporterAddress, targetReward.creatorAddress);
    if (!profile) return false;
    
    const eligibleRewards = await this.getEligibleRewards(
      supporterAddress, 
      targetReward.creatorAddress, 
      profile.currentTier, 
      profile.totalTipped, 
      profile.tipCount
    );
    
    if (!eligibleRewards.find(r => r.id === rewardId)) return false;
    
    // Check supply
    if (targetReward.supply.claimed >= targetReward.supply.total && !targetReward.supply.unlimited) {
      return false;
    }
    
    // Claim the reward
    targetReward.supply.claimed++;
    targetReward.claimableBy.push(supporterAddress);
    
    // Add to supporter's claimed rewards
    profile.rewardsClaimed.push(targetReward);
    
    return true;
  }
  
  // CAMPAIGN MANAGEMENT
  
  async createCampaign(creatorAddress: string, campaign: Omit<RewardCampaign, 'id' | 'creatorAddress' | 'participants' | 'spent'>): Promise<RewardCampaign> {
    const newCampaign: RewardCampaign = {
      ...campaign,
      id: Date.now().toString(),
      creatorAddress,
      participants: [],
      spent: 0
    };
    
    const creatorCampaigns = this.activeCampaigns.get(creatorAddress) || [];
    creatorCampaigns.push(newCampaign);
    this.activeCampaigns.set(creatorAddress, creatorCampaigns);
    
    return newCampaign;
  }
  
  async getCreatorCampaigns(creatorAddress: string): Promise<RewardCampaign[]> {
    return this.activeCampaigns.get(creatorAddress) || [];
  }
  
  // ANALYTICS
  
  async getLoyaltyAnalytics(creatorAddress: string): Promise<{
    totalSupporters: number;
    tierDistribution: Record<string, number>;
    averageLoyaltyScore: number;
    retentionRate: number;
    topSupporters: SupporterProfile[];
    rewardRedemptionRate: number;
    campaignPerformance: any[];
  }> {
    const supporters = await this.getAllSupporters(creatorAddress);
    
    const tierDistribution = supporters.reduce((dist, supporter) => {
      dist[supporter.currentTier.id] = (dist[supporter.currentTier.id] || 0) + 1;
      return dist;
    }, {} as Record<string, number>);
    
    const averageLoyaltyScore = supporters.reduce((sum, s) => sum + s.loyaltyScore, 0) / Math.max(supporters.length, 1);
    
    const topSupporters = supporters
      .sort((a, b) => b.loyaltyScore - a.loyaltyScore)
      .slice(0, 10);
    
    const rewards = await this.getCreatorRewards(creatorAddress);
    const totalRewards = rewards.length;
    const claimedRewards = rewards.reduce((sum, r) => sum + r.supply.claimed, 0);
    const rewardRedemptionRate = totalRewards > 0 ? (claimedRewards / (totalRewards * 10)) * 100 : 0; // Assuming 10 avg supply per reward
    
    const campaigns = await this.getCreatorCampaigns(creatorAddress);
    
    return {
      totalSupporters: supporters.length,
      tierDistribution,
      averageLoyaltyScore,
      retentionRate: this.calculateRetentionRate(supporters),
      topSupporters,
      rewardRedemptionRate,
      campaignPerformance: campaigns.map(campaign => ({
        id: campaign.id,
        title: campaign.title,
        participationRate: (campaign.successMetrics.currentParticipants / campaign.successMetrics.participantTarget) * 100,
        budgetUtilization: (campaign.spent / campaign.budget) * 100,
        newSupportersGained: campaign.successMetrics.newSupportersGained
      }))
    };
  }
  
  private calculateRetentionRate(supporters: SupporterProfile[]): number {
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const activeSupporters = supporters.filter(s => s.lastTipDate >= thirtyDaysAgo);
    return supporters.length > 0 ? (activeSupporters.length / supporters.length) * 100 : 0;
  }
  
  // HELPER METHODS
  
  private async getTippingHistory(supporterAddress: string, creatorAddress: string): Promise<any[]> {
    // Mock implementation - would fetch from database/blockchain
    return [];
  }
  
  private async getClaimedRewards(supporterAddress: string, creatorAddress: string): Promise<LoyaltyReward[]> {
    // Mock implementation - would fetch from database
    return [];
  }
  
  private async getAllSupporters(creatorAddress: string): Promise<SupporterProfile[]> {
    // Mock implementation - would fetch all supporters for creator
    return [];
  }
  
  private async updateRewardEligibility(reward: LoyaltyReward): Promise<void> {
    // Update which supporters are eligible for this reward
    // Would scan all supporters and update eligibility
  }
}

export const loyaltySystem = new LoyaltySystem();
