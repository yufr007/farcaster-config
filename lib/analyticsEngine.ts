/**
 * ADVANCED ANALYTICS ENGINE WITH AI INSIGHTS
 * Real-time analytics, predictive modeling, and creator intelligence
 * The most sophisticated creator analytics platform in Web3
 */

import { platformManager, PlatformUser, ContentItem } from './platformAPIs';

export interface TipAnalytics {
  tipId: string;
  tipper: string;
  creator: string;
  amount: number;
  platform: string;
  contentId?: string;
  timestamp: Date;
  message?: string;
  tipperProfile?: {
    totalTipped: number;
    favoritePlatforms: string[];
    avgTipAmount: number;
    generosityScore: number;
  };
  contentMetrics?: {
    engagementAtTipTime: number;
    viralScore: number;
    contentAge: number;
  };
}

export interface CreatorInsights {
  creatorAddress: string;
  handle: string;
  platform: string;
  
  // Revenue Analytics
  totalEarned: number;
  tipCount: number;
  avgTipAmount: number;
  revenueGrowth: number; // % change from previous period
  topTippers: Array<{ address: string; totalTipped: number; tipCount: number }>;
  
  // Performance Metrics
  engagementScore: number; // 0-100
  viralityIndex: number; // How often content goes viral
  consistencyScore: number; // Regular content creation
  audienceGrowth: number; // Follower growth rate
  
  // Content Analytics
  topPerformingContent: ContentItem[];
  contentCategories: Array<{ category: string; tipCount: number; totalEarned: number }>;
  bestPostingTimes: Array<{ hour: number; avgTips: number }>;
  
  // Predictions
  predictedMonthlyEarnings: number;
  growthProjection: 'declining' | 'stable' | 'growing' | 'explosive';
  recommendedActions: string[];
  
  // Social Metrics
  crossPlatformReach: number;
  influenceScore: number; // Based on network effects
  collaborationPotential: PlatformUser[]; // Suggested collaborators
}

export interface MarketAnalytics {
  totalPlatformVolume: number;
  activeCreators: number;
  activeTippers: number;
  avgTipAmount: number;
  
  // Trending Data
  trendingCreators: Array<CreatorInsights & { momentumScore: number }>;
  trendingContent: ContentItem[];
  emergingPlatforms: Array<{ platform: string; growthRate: number }>;
  
  // Market Predictions
  volumeProjection: number;
  nextTrendingCreators: PlatformUser[];
  platformGrowthForecast: Array<{ platform: string; projectedGrowth: number }>;
}

export class AdvancedAnalyticsEngine {
  private tipData: TipAnalytics[] = [];
  private creatorProfiles: Map<string, CreatorInsights> = new Map();
  private marketCache: MarketAnalytics | null = null;
  private lastCacheUpdate = 0;
  
  // AI MODELS (Mock implementations - would use real ML models)
  private async predictCreatorGrowth(creator: CreatorInsights): Promise<{
    monthlyEarnings: number;
    growthProjection: 'declining' | 'stable' | 'growing' | 'explosive';
  }> {
    // Advanced ML model for growth prediction
    const recentGrowth = creator.revenueGrowth;
    const engagementTrend = creator.engagementScore;
    const consistencyFactor = creator.consistencyScore;
    
    // Weighted prediction algorithm
    const growthScore = (recentGrowth * 0.4) + (engagementTrend * 0.3) + (consistencyFactor * 0.3);
    
    let projection: 'declining' | 'stable' | 'growing' | 'explosive';
    if (growthScore > 80) projection = 'explosive';
    else if (growthScore > 60) projection = 'growing';
    else if (growthScore > 40) projection = 'stable';
    else projection = 'declining';
    
    const baseEarnings = creator.totalEarned / Math.max(this.getCreatorHistory(creator.creatorAddress).length, 1);
    const growthMultiplier = Math.max(0.5, 1 + (growthScore - 50) / 100);
    
    return {
      monthlyEarnings: baseEarnings * 30 * growthMultiplier,
      growthProjection: projection
    };
  }
  
  private calculateEngagementScore(creator: CreatorInsights): number {
    // Sophisticated engagement calculation
    const tipFrequency = creator.tipCount / Math.max(creator.topPerformingContent.length, 1);
    const averageContentPerformance = creator.topPerformingContent.reduce(
      (sum, content) => sum + content.viralScore, 0
    ) / Math.max(creator.topPerformingContent.length, 1);
    
    const followerRatio = creator.totalEarned / Math.max(creator.audienceGrowth, 1);
    
    return Math.min(100, (tipFrequency * 30) + (averageContentPerformance * 0.4) + (followerRatio * 0.3));
  }
  
  private async generateRecommendedActions(creator: CreatorInsights): Promise<string[]> {
    const actions: string[] = [];
    
    if (creator.engagementScore < 40) {
      actions.push("🚀 Increase content frequency - post 2-3x more often");
      actions.push("💡 Try trending topics and hashtags in your niche");
    }
    
    if (creator.avgTipAmount < 0.01) {
      actions.push("💰 Create premium content worth higher tips");
      actions.push("🎯 Ask for specific tip amounts in your content");
    }
    
    if (creator.crossPlatformReach < 2) {
      actions.push("🌐 Expand to more platforms for broader reach");
      actions.push("🔗 Cross-promote your content across platforms");
    }
    
    if (creator.consistencyScore < 60) {
      actions.push("📅 Create a consistent posting schedule");
      actions.push("⏰ Use the best posting times: " + 
        creator.bestPostingTimes.slice(0, 2).map(t => `${t.hour}:00`).join(', '));
    }
    
    // AI-generated personalized recommendations
    if (creator.viralityIndex > 70) {
      actions.push("🔥 Your content goes viral often! Create a series to capitalize");
    }
    
    if (creator.collaborationPotential.length > 0) {
      actions.push(`🤝 Collaborate with ${creator.collaborationPotential[0].displayName} for mutual growth`);
    }
    
    return actions.slice(0, 5); // Top 5 recommendations
  }
  
  // PUBLIC METHODS
  
  async addTipData(tip: TipAnalytics): Promise<void> {
    this.tipData.push(tip);
    await this.updateCreatorInsights(tip.creator);
    this.invalidateCache();
  }
  
  async getCreatorInsights(creatorAddress: string): Promise<CreatorInsights | null> {
    let insights = this.creatorProfiles.get(creatorAddress);
    
    if (!insights) {
      insights = await this.generateCreatorInsights(creatorAddress);
      if (insights) {
        this.creatorProfiles.set(creatorAddress, insights);
      }
    }
    
    return insights || null;
  }
  
  private async generateCreatorInsights(creatorAddress: string): Promise<CreatorInsights | null> {
    const creatorTips = this.getCreatorHistory(creatorAddress);
    if (creatorTips.length === 0) return null;
    
    // Get creator's platform info
    const firstTip = creatorTips[0];
    let platformUser: PlatformUser | null = null;
    
    try {
      platformUser = await platformManager.verifyUser(firstTip.platform, firstTip.creator);
    } catch (error) {
      console.error('Failed to get platform user:', error);
    }
    
    // Calculate basic metrics
    const totalEarned = creatorTips.reduce((sum, tip) => sum + tip.amount, 0);
    const tipCount = creatorTips.length;
    const avgTipAmount = totalEarned / tipCount;
    
    // Calculate growth (compare last 30 days to previous 30 days)
    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - (30 * 24 * 60 * 60 * 1000));
    const sixtyDaysAgo = new Date(now.getTime() - (60 * 24 * 60 * 60 * 1000));
    
    const recentTips = creatorTips.filter(tip => tip.timestamp >= thirtyDaysAgo);
    const previousTips = creatorTips.filter(tip => 
      tip.timestamp >= sixtyDaysAgo && tip.timestamp < thirtyDaysAgo
    );
    
    const recentEarnings = recentTips.reduce((sum, tip) => sum + tip.amount, 0);
    const previousEarnings = previousTips.reduce((sum, tip) => sum + tip.amount, 0);
    const revenueGrowth = previousEarnings > 0 ? 
      ((recentEarnings - previousEarnings) / previousEarnings) * 100 : 100;
    
    // Get top tippers
    const tipperMap = new Map<string, { totalTipped: number; tipCount: number }>();
    creatorTips.forEach(tip => {
      const existing = tipperMap.get(tip.tipper) || { totalTipped: 0, tipCount: 0 };
      existing.totalTipped += tip.amount;
      existing.tipCount += 1;
      tipperMap.set(tip.tipper, existing);
    });
    
    const topTippers = Array.from(tipperMap.entries())
      .map(([address, data]) => ({ address, ...data }))
      .sort((a, b) => b.totalTipped - a.totalTipped)
      .slice(0, 10);
    
    // Mock content data (would be fetched from platforms)
    const topPerformingContent: ContentItem[] = [];
    for (let i = 0; i < Math.min(5, creatorTips.length); i++) {
      const tip = creatorTips[i];
      if (tip.contentId) {
        try {
          const content = await platformManager.getContent(tip.platform, tip.contentId);
          if (content) topPerformingContent.push(content);
        } catch (error) {
          console.error('Failed to get content:', error);
        }
      }
    }
    
    // Create base insights
    const insights: CreatorInsights = {
      creatorAddress,
      handle: firstTip.creator,
      platform: firstTip.platform,
      totalEarned,
      tipCount,
      avgTipAmount,
      revenueGrowth,
      topTippers,
      engagementScore: 0, // Will be calculated
      viralityIndex: Math.min(100, topPerformingContent.reduce((sum, c) => sum + c.viralScore, 0) / Math.max(topPerformingContent.length, 1)),
      consistencyScore: this.calculateConsistencyScore(creatorTips),
      audienceGrowth: platformUser?.followerCount || 0,
      topPerformingContent,
      contentCategories: this.analyzeContentCategories(creatorTips),
      bestPostingTimes: this.analyzeBestPostingTimes(creatorTips),
      predictedMonthlyEarnings: 0, // Will be calculated
      growthProjection: 'stable',
      recommendedActions: [],
      crossPlatformReach: this.calculateCrossPlatformReach(creatorAddress),
      influenceScore: this.calculateInfluenceScore(creatorTips, platformUser),
      collaborationPotential: await this.findCollaborationOpportunities(creatorAddress)
    };
    
    // Calculate derived metrics
    insights.engagementScore = this.calculateEngagementScore(insights);
    
    // Get AI predictions
    const predictions = await this.predictCreatorGrowth(insights);
    insights.predictedMonthlyEarnings = predictions.monthlyEarnings;
    insights.growthProjection = predictions.growthProjection;
    
    // Generate personalized recommendations
    insights.recommendedActions = await this.generateRecommendedActions(insights);
    
    return insights;
  }
  
  private calculateConsistencyScore(tips: TipAnalytics[]): number {
    if (tips.length < 2) return 50;
    
    // Analyze tip frequency patterns
    const sortedTips = tips.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
    const intervals: number[] = [];
    
    for (let i = 1; i < sortedTips.length; i++) {
      const interval = sortedTips[i].timestamp.getTime() - sortedTips[i-1].timestamp.getTime();
      intervals.push(interval);
    }
    
    // Calculate variance in intervals (lower variance = more consistent)
    const avgInterval = intervals.reduce((sum, interval) => sum + interval, 0) / intervals.length;
    const variance = intervals.reduce((sum, interval) => sum + Math.pow(interval - avgInterval, 2), 0) / intervals.length;
    const coefficient = Math.sqrt(variance) / avgInterval;
    
    // Convert to 0-100 score (lower coefficient = higher consistency)
    return Math.max(0, Math.min(100, 100 - (coefficient * 50)));
  }
  
  private analyzeContentCategories(tips: TipAnalytics[]): Array<{ category: string; tipCount: number; totalEarned: number }> {
    // Mock categorization - would use AI to categorize content
    const categories = ['Entertainment', 'Educational', 'Gaming', 'Music', 'Tech', 'Lifestyle'];
    
    return categories.map(category => ({
      category,
      tipCount: Math.floor(Math.random() * tips.length),
      totalEarned: Math.random() * tips.reduce((sum, tip) => sum + tip.amount, 0)
    })).filter(cat => cat.tipCount > 0);
  }
  
  private analyzeBestPostingTimes(tips: TipAnalytics[]): Array<{ hour: number; avgTips: number }> {
    const hourMap = new Map<number, { tips: number; total: number }>();
    
    tips.forEach(tip => {
      const hour = tip.timestamp.getHours();
      const existing = hourMap.get(hour) || { tips: 0, total: 0 };
      existing.tips += 1;
      existing.total += tip.amount;
      hourMap.set(hour, existing);
    });
    
    return Array.from(hourMap.entries())
      .map(([hour, data]) => ({ hour, avgTips: data.total / data.tips }))
      .sort((a, b) => b.avgTips - a.avgTips)
      .slice(0, 5);
  }
  
  private calculateCrossPlatformReach(creatorAddress: string): number {
    const platforms = new Set(
      this.getCreatorHistory(creatorAddress).map(tip => tip.platform)
    );
    return platforms.size;
  }
  
  private calculateInfluenceScore(tips: TipAnalytics[], platformUser: PlatformUser | null): number {
    const networkEffect = tips.length * 2; // More tips = more influence
    const followerBonus = platformUser ? Math.log(platformUser.followerCount + 1) * 5 : 0;
    const engagementBonus = tips.reduce((sum, tip) => sum + (tip.contentMetrics?.engagementAtTipTime || 0), 0) / tips.length;
    
    return Math.min(100, networkEffect + followerBonus + engagementBonus);
  }
  
  private async findCollaborationOpportunities(creatorAddress: string): Promise<PlatformUser[]> {
    // AI-powered collaboration matching based on similar audience and content
    const creatorTips = this.getCreatorHistory(creatorAddress);
    const creatorPlatforms = [...new Set(creatorTips.map(tip => tip.platform))];
    
    // Find creators with similar metrics
    const similarCreators: PlatformUser[] = [];
    
    for (const platform of creatorPlatforms) {
      try {
        const trending = await platformManager.getAPI(platform)?.searchTrendingCreators(5);
        if (trending) {
          similarCreators.push(...trending);
        }
      } catch (error) {
        console.error('Failed to get trending creators:', error);
      }
    }
    
    return similarCreators.slice(0, 3);
  }
  
  private getCreatorHistory(creatorAddress: string): TipAnalytics[] {
    return this.tipData.filter(tip => tip.creator === creatorAddress);
  }
  
  private async updateCreatorInsights(creatorAddress: string): Promise<void> {
    const insights = await this.generateCreatorInsights(creatorAddress);
    if (insights) {
      this.creatorProfiles.set(creatorAddress, insights);
    }
  }
  
  private invalidateCache(): void {
    this.marketCache = null;
  }
  
  // MARKET ANALYTICS
  
  async getMarketAnalytics(): Promise<MarketAnalytics> {
    const now = Date.now();
    
    // Cache for 5 minutes
    if (this.marketCache && (now - this.lastCacheUpdate) < 300000) {
      return this.marketCache;
    }
    
    const totalPlatformVolume = this.tipData.reduce((sum, tip) => sum + tip.amount, 0);
    const activeCreators = new Set(this.tipData.map(tip => tip.creator)).size;
    const activeTippers = new Set(this.tipData.map(tip => tip.tipper)).size;
    const avgTipAmount = totalPlatformVolume / Math.max(this.tipData.length, 1);
    
    // Get trending creators with momentum scores
    const allCreators = await Promise.all(
      Array.from(new Set(this.tipData.map(tip => tip.creator)))
        .map(async (creator) => {
          const insights = await this.getCreatorInsights(creator);
          if (!insights) return null;
          
          // Calculate momentum score based on recent activity
          const recentTips = this.getCreatorHistory(creator)
            .filter(tip => tip.timestamp.getTime() > Date.now() - (7 * 24 * 60 * 60 * 1000));
          const momentumScore = (recentTips.length * insights.avgTipAmount * insights.engagementScore) / 100;
          
          return { ...insights, momentumScore };
        })
    );
    
    const trendingCreators = allCreators
      .filter(creator => creator !== null)
      .sort((a, b) => b!.momentumScore - a!.momentumScore)
      .slice(0, 10) as Array<CreatorInsights & { momentumScore: number }>;
    
    // Get trending content
    const trendingContent = await this.getTrendingContent();
    
    // Platform growth analysis
    const platformGrowthForecast = await this.analyzePlatformGrowth();
    
    this.marketCache = {
      totalPlatformVolume,
      activeCreators,
      activeTippers,
      avgTipAmount,
      trendingCreators,
      trendingContent,
      emergingPlatforms: platformGrowthForecast.filter(p => p.projectedGrowth > 20),
      volumeProjection: totalPlatformVolume * 1.5, // Simple 50% growth projection
      nextTrendingCreators: await platformManager.getAllTrendingCreators(),
      platformGrowthForecast
    };
    
    this.lastCacheUpdate = now;
    return this.marketCache;
  }
  
  private async getTrendingContent(): Promise<ContentItem[]> {
    const contentWithTips = this.tipData
      .filter(tip => tip.contentId)
      .reduce((map, tip) => {
        const key = `${tip.platform}:${tip.contentId}`;
        if (!map.has(key)) {
          map.set(key, { tip, tipCount: 0, totalTipped: 0 });
        }
        const existing = map.get(key)!;
        existing.tipCount += 1;
        existing.totalTipped += tip.amount;
        return map;
      }, new Map());
    
    const trending: ContentItem[] = [];
    
    for (const [key, data] of contentWithTips.entries()) {
      const [platform, contentId] = key.split(':');
      try {
        const content = await platformManager.getContent(platform, contentId);
        if (content) {
          // Boost viral score based on tips received
          content.viralScore += (data.tipCount * 10);
          trending.push(content);
        }
      } catch (error) {
        console.error('Failed to get trending content:', error);
      }
    }
    
    return trending
      .sort((a, b) => b.viralScore - a.viralScore)
      .slice(0, 10);
  }
  
  private async analyzePlatformGrowth(): Promise<Array<{ platform: string; projectedGrowth: number }>> {
    const platformData = new Map<string, { tips: number; volume: number }>();
    
    this.tipData.forEach(tip => {
      const existing = platformData.get(tip.platform) || { tips: 0, volume: 0 };
      existing.tips += 1;
      existing.volume += tip.amount;
      platformData.set(tip.platform, existing);
    });
    
    return Array.from(platformData.entries()).map(([platform, data]) => ({
      platform,
      projectedGrowth: Math.min(100, (data.tips * data.volume) / 100) // Simplified growth calculation
    }));
  }
  
  // LEADERBOARDS
  
  async getTopCreators(limit = 10): Promise<CreatorInsights[]> {
    const allCreators = await Promise.all(
      Array.from(new Set(this.tipData.map(tip => tip.creator)))
        .map(creator => this.getCreatorInsights(creator))
    );
    
    return allCreators
      .filter(creator => creator !== null)
      .sort((a, b) => b!.totalEarned - a!.totalEarned)
      .slice(0, limit) as CreatorInsights[];
  }
  
  async getTopTippers(limit = 10): Promise<Array<{ address: string; totalTipped: number; tipCount: number; generosityScore: number }>> {
    const tipperMap = new Map<string, { totalTipped: number; tipCount: number; uniqueCreators: Set<string> }>();
    
    this.tipData.forEach(tip => {
      const existing = tipperMap.get(tip.tipper) || { 
        totalTipped: 0, 
        tipCount: 0, 
        uniqueCreators: new Set() 
      };
      existing.totalTipped += tip.amount;
      existing.tipCount += 1;
      existing.uniqueCreators.add(tip.creator);
      tipperMap.set(tip.tipper, existing);
    });
    
    return Array.from(tipperMap.entries())
      .map(([address, data]) => ({
        address,
        totalTipped: data.totalTipped,
        tipCount: data.tipCount,
        generosityScore: Math.min(100, (data.uniqueCreators.size * 20) + (data.totalTipped * 10))
      }))
      .sort((a, b) => b.generosityScore - a.generosityScore)
      .slice(0, limit);
  }
}

export const analyticsEngine = new AdvancedAnalyticsEngine();
