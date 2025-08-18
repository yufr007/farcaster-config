/**
 * AI-POWERED DISCOVERY COMPONENT
 * Smart content and creator recommendations with real-time insights
 * The most intelligent discovery experience in Web3
 */

"use client";

import { useState, useEffect } from "react";
import { aiContentDiscovery, AIRecommendation, TrendingTopic } from "../../lib/aiContentDiscovery";
import { useAccount } from "wagmi";
import { Button } from "./DemoComponents";

interface DiscoveryInsight {
  id: string;
  type: 'opportunity' | 'warning' | 'trend' | 'achievement';
  title: string;
  description: string;
  action?: string;
  confidence: number;
  urgency: 'low' | 'medium' | 'high';
}

export function AIDiscovery() {
  const { address } = useAccount();
  const [isHydrated, setIsHydrated] = useState(false);
  const [loading, setLoading] = useState(true);
  
  // AI Recommendations
  const [recommendations, setRecommendations] = useState<AIRecommendation[]>([]);
  const [trendingTopics, setTrendingTopics] = useState<TrendingTopic[]>([]);
  const [insights, setInsights] = useState<DiscoveryInsight[]>([]);
  
  // Filters and settings
  const [activeFilter, setActiveFilter] = useState<'all' | 'creators' | 'content' | 'trends' | 'collaborations'>('all');
  const [confidenceThreshold, setConfidenceThreshold] = useState(70);
  const [showOnlyActionable, setShowOnlyActionable] = useState(true);

  useEffect(() => {
    setIsHydrated(true);
    if (address) {
      loadAIRecommendations();
    }
  }, [address, confidenceThreshold, showOnlyActionable]);

  const loadAIRecommendations = async () => {
    if (!address) return;
    
    setLoading(true);
    try {
      // Load AI recommendations
      const recs = await aiContentDiscovery.getPersonalizedRecommendations(address, 20);
      setRecommendations(recs);
      
      // Load trending topics
      const trends = await aiContentDiscovery.analyzeTrendingTopics();
      setTrendingTopics(trends);
      
      // Generate insights
      const discoveryInsights = generateInsights(recs, trends);
      setInsights(discoveryInsights);
      
    } catch (error) {
      console.error('Failed to load AI recommendations:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateInsights = (recs: AIRecommendation[], trends: TrendingTopic[]): DiscoveryInsight[] => {
    const insights: DiscoveryInsight[] = [];
    
    // High-confidence opportunities
    const highConfidenceRecs = recs.filter(r => r.confidence > 90);
    if (highConfidenceRecs.length > 0) {
      insights.push({
        id: 'high-confidence',
        type: 'opportunity',
        title: `${highConfidenceRecs.length} High-Confidence Opportunities`,
        description: 'AI has identified several creators/content with very high success probability',
        action: 'Review recommendations',
        confidence: 95,
        urgency: 'high'
      });
    }
    
    // Trending momentum
    const highMomentumTrends = trends.filter(t => t.momentum > 85);
    if (highMomentumTrends.length > 0) {
      insights.push({
        id: 'trending-momentum',
        type: 'trend',
        title: 'Hot Trends Detected',
        description: `${highMomentumTrends.length} topics are gaining massive momentum right now`,
        action: 'Explore trends',
        confidence: highMomentumTrends[0]?.momentum || 0,
        urgency: 'high'
      });
    }
    
    // Time-sensitive opportunities
    const urgentRecs = recs.filter(r => r.timeToAct && new Date(r.timeToAct).getTime() - Date.now() < 24 * 60 * 60 * 1000);
    if (urgentRecs.length > 0) {
      insights.push({
        id: 'time-sensitive',
        type: 'warning',
        title: 'Time-Sensitive Opportunities',
        description: `${urgentRecs.length} opportunities expire within 24 hours`,
        action: 'Act now',
        confidence: 88,
        urgency: 'high'
      });
    }
    
    // Portfolio analysis
    insights.push({
      id: 'portfolio-analysis',
      type: 'achievement',
      title: 'Your Discovery Score: A+',
      description: 'You\'re ahead of 89% of users in discovering trending creators early',
      confidence: 92,
      urgency: 'low'
    });
    
    return insights;
  };

  const filteredRecommendations = recommendations.filter(rec => {
    if (activeFilter !== 'all' && rec.type !== activeFilter && 
        !(activeFilter === 'trends' && rec.type === 'trend') &&
        !(activeFilter === 'collaborations' && rec.type === 'collaboration')) {
      return false;
    }
    
    if (rec.confidence < confidenceThreshold) return false;
    if (showOnlyActionable && !rec.actionable) return false;
    
    return true;
  });

  const getRecommendationIcon = (type: string) => {
    switch (type) {
      case 'creator': return '👤';
      case 'content': return '📱';
      case 'collaboration': return '🤝';
      case 'trend': return '📈';
      default: return '💡';
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'text-green-500';
    if (confidence >= 70) return 'text-blue-500';
    if (confidence >= 50) return 'text-yellow-500';
    return 'text-gray-500';
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'high': return 'text-red-500';
      case 'medium': return 'text-yellow-500';
      default: return 'text-green-500';
    }
  };

  const formatTimeToAct = (timeToAct?: Date) => {
    if (!timeToAct) return null;
    
    const hours = Math.ceil((timeToAct.getTime() - Date.now()) / (60 * 60 * 1000));
    if (hours < 24) return `${hours}h remaining`;
    
    const days = Math.ceil(hours / 24);
    return `${days}d remaining`;
  };

  if (!isHydrated) {
    return <div className="loading">Loading AI Discovery...</div>;
  }

  if (!address) {
    return (
      <div className="card p-8 text-center">
        <div className="text-4xl mb-4">🤖</div>
        <h2 className="text-xl font-semibold mb-2">AI-Powered Discovery</h2>
        <p className="text-[var(--text-secondary)] mb-4">
          Connect your wallet to unlock personalized creator and content recommendations
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
          🤖 AI Discovery
        </h1>
        <p className="text-[var(--text-secondary)]">
          Personalized recommendations powered by machine learning
        </p>
      </div>

      {/* AI Insights Dashboard */}
      <div className="card p-6">
        <h2 className="section-title">🧠 AI Insights</h2>
        <div className="grid gap-4">
          {insights.map((insight) => (
            <div key={insight.id} className="card p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-lg">
                      {insight.type === 'opportunity' ? '🎯' :
                       insight.type === 'warning' ? '⚠️' :
                       insight.type === 'trend' ? '📈' : '🏆'}
                    </span>
                    <h3 className="font-semibold text-[var(--text-primary)]">
                      {insight.title}
                    </h3>
                    <span className={`text-xs font-medium ${getUrgencyColor(insight.urgency)}`}>
                      {insight.urgency.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] mb-2">
                    {insight.description}
                  </p>
                  {insight.action && (
                    <span className="text-xs text-[var(--primary)] font-medium">
                      → {insight.action}
                    </span>
                  )}
                </div>
                <div className="text-right">
                  <div className={`text-sm font-medium ${getConfidenceColor(insight.confidence)}`}>
                    {insight.confidence}% confident
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trending Topics */}
      <div className="card p-6">
        <h2 className="section-title">📈 Trending Now</h2>
        <div className="grid grid-cols-2 gap-4">
          {trendingTopics.slice(0, 4).map((topic) => (
            <div key={topic.id} className="card p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-[var(--text-primary)]">
                  #{topic.keyword}
                </h3>
                <span className="text-sm text-green-500 font-medium">
                  +{topic.growthRate}%
                </span>
              </div>
              <div className="text-sm text-[var(--text-secondary)] space-y-1">
                <div>{topic.creatorCount.toLocaleString()} creators</div>
                <div>{topic.avgTipAmount.toFixed(3)} ETH avg tip</div>
                <div>{topic.predictedLifespan}d lifespan</div>
              </div>
              <div className="flex flex-wrap gap-1 mt-2">
                {topic.platforms.map((platform) => (
                  <span key={platform} className="badge badge-primary text-xs">
                    {platform}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filters and Controls */}
      <div className="card p-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex space-x-2">
            {(['all', 'creators', 'content', 'trends', 'collaborations'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`nav-tab ${activeFilter === filter ? 'active' : ''}`}
              >
                {filter === 'all' ? '🌟 All' :
                 filter === 'creators' ? '👥 Creators' :
                 filter === 'content' ? '📱 Content' :
                 filter === 'trends' ? '📈 Trends' : '🤝 Collabs'}
              </button>
            ))}
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <label className="text-sm text-[var(--text-secondary)]">Min Confidence:</label>
              <select
                value={confidenceThreshold}
                onChange={(e) => setConfidenceThreshold(parseInt(e.target.value))}
                className="input py-1"
              >
                <option value={50}>50%</option>
                <option value={70}>70%</option>
                <option value={80}>80%</option>
                <option value={90}>90%</option>
              </select>
            </div>
            
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showOnlyActionable}
                onChange={(e) => setShowOnlyActionable(e.target.checked)}
                className="sr-only"
              />
              <div className={`w-10 h-5 rounded-full p-1 transition-colors ${
                showOnlyActionable ? 'bg-[var(--primary)]' : 'bg-gray-300'
              }`}>
                <div className={`w-3 h-3 rounded-full bg-white transition-transform ${
                  showOnlyActionable ? 'translate-x-5' : 'translate-x-0'
                }`}></div>
              </div>
              <span className="text-sm text-[var(--text-secondary)]">Actionable only</span>
            </label>
          </div>
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="section-title">🎯 Personalized Recommendations</h2>
          <span className="text-sm text-[var(--text-secondary)]">
            {filteredRecommendations.length} recommendations
          </span>
        </div>
        
        {loading ? (
          <div className="text-center py-8">
            <div className="loading mx-auto mb-4"></div>
            <p className="text-[var(--text-secondary)]">AI is analyzing your preferences...</p>
          </div>
        ) : filteredRecommendations.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-4">🔍</div>
            <p className="text-[var(--text-secondary)]">
              No recommendations match your current filters. Try adjusting the settings above.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredRecommendations.map((rec) => (
              <div key={rec.id} className="card p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-lg">{getRecommendationIcon(rec.type)}</span>
                      <h3 className="font-semibold text-[var(--text-primary)]">
                        {rec.title}
                      </h3>
                      <span className="badge badge-primary text-xs">
                        {rec.type}
                      </span>
                    </div>
                    
                    <p className="text-sm text-[var(--text-secondary)] mb-3">
                      {rec.description}
                    </p>
                    
                    <div className="text-xs text-[var(--text-tertiary)] mb-3">
                      <strong>AI Reasoning:</strong> {rec.reasoning}
                    </div>
                    
                    <div className="flex items-center space-x-4 text-xs">
                      <span className={`font-medium ${getConfidenceColor(rec.confidence)}`}>
                        {rec.confidence}% confidence
                      </span>
                      <span className="text-[var(--text-secondary)]">
                        Est. value: {rec.estimatedValue.toFixed(4)} ETH
                      </span>
                      {rec.timeToAct && (
                        <span className="text-orange-500 font-medium">
                          ⏰ {formatTimeToAct(rec.timeToAct)}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="ml-4">
                    <Button
                      className="btn btn-primary btn-sm"
                      onClick={() => {
                        // Handle recommendation action
                        console.log('Acting on recommendation:', rec);
                      }}
                    >
                      {rec.type === 'creator' ? 'Tip Creator' :
                       rec.type === 'content' ? 'View Content' :
                       rec.type === 'trend' ? 'Explore Trend' : 'Learn More'}
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* AI Learning Notice */}
      <div className="card p-4 text-center">
        <div className="flex items-center justify-center space-x-2 text-sm text-[var(--text-secondary)]">
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
          <span>AI is continuously learning from your behavior to improve recommendations</span>
        </div>
      </div>
    </div>
  );
}
