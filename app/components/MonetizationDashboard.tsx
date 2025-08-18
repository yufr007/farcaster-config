/**
 * MONETIZATION DASHBOARD
 * Comprehensive revenue analytics and business intelligence
 * Multiple revenue streams with growth projections
 */

"use client";

import { useState, useEffect } from "react";
import { MonetizationEngine } from "../../lib/monetizationEngine";
import { Button } from "./DemoComponents";

export function MonetizationDashboard() {
  const [isHydrated, setIsHydrated] = useState(false);
  const [selectedScenario, setSelectedScenario] = useState<'conservative' | 'optimistic' | 'exponential'>('optimistic');
  const [activeTab, setActiveTab] = useState<'overview' | 'streams' | 'projections' | 'strategy'>('overview');

  const [currentMetrics] = useState(() => 
    MonetizationEngine.calculateMonthlyRevenue(10000, 12, 15.75)
  );

  const revenueStreams = MonetizationEngine.getRevenueStreams();
  const growthProjections = MonetizationEngine.getGrowthProjections();
  const competitiveAdvantages = MonetizationEngine.getCompetitiveAdvantages();
  const roadmap = MonetizationEngine.getImplementationRoadmap();

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getScenarioColor = (scenario: string) => {
    switch (scenario) {
      case 'conservative': return 'text-blue-600';
      case 'optimistic': return 'text-green-600';
      case 'exponential': return 'text-purple-600';
      default: return 'text-gray-600';
    }
  };

  if (!isHydrated) {
    return <div className="loading">Loading monetization data...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
          💰 Monetization Dashboard
        </h1>
        <p className="text-[var(--text-secondary)]">
          Comprehensive revenue analytics and business intelligence
        </p>
      </div>

      {/* Navigation */}
      <div className="card p-2">
        <div className="grid grid-cols-4 gap-1">
          {(['overview', 'streams', 'projections', 'strategy'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`nav-tab ${activeTab === tab ? 'active' : ''}`}
            >
              {tab === 'overview' ? '📊 Overview' :
               tab === 'streams' ? '💸 Revenue' :
               tab === 'projections' ? '📈 Growth' : '🎯 Strategy'}
            </button>
          ))}
        </div>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="card p-4 text-center">
              <div className="text-2xl font-bold text-green-600">
                {formatCurrency(currentMetrics.totalMonthlyRevenue)}
              </div>
              <div className="text-sm text-gray-600">Monthly Revenue</div>
            </div>
            <div className="card p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">
                {formatCurrency(currentMetrics.revenuePerUser)}
              </div>
              <div className="text-sm text-gray-600">Revenue Per User</div>
            </div>
            <div className="card p-4 text-center">
              <div className="text-2xl font-bold text-purple-600">
                {formatCurrency(currentMetrics.userLifetimeValue)}
              </div>
              <div className="text-sm text-gray-600">User LTV</div>
            </div>
            <div className="card p-4 text-center">
              <div className="text-2xl font-bold text-orange-600">
                {(currentMetrics.conversionRate * 100).toFixed(1)}%
              </div>
              <div className="text-sm text-gray-600">Conversion Rate</div>
            </div>
          </div>

          {/* Revenue Breakdown */}
          <div className="card p-6">
            <h2 className="section-title">💸 Revenue Breakdown</h2>
            <div className="space-y-4">
              {revenueStreams.slice(0, 5).map((stream, index) => {
                const percentage = (stream.projectedMonthlyRevenue / revenueStreams.reduce((sum, s) => sum + s.projectedMonthlyRevenue, 0)) * 100;
                return (
                  <div key={stream.id} className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <div className="font-semibold">{stream.name}</div>
                        <span className="badge badge-primary text-xs">{stream.type}</span>
                      </div>
                      <div className="text-sm text-gray-600">{stream.description}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-green-600">
                        {formatCurrency(stream.projectedMonthlyRevenue)}
                      </div>
                      <div className="text-sm text-gray-600">{percentage.toFixed(1)}%</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Competitive Advantages */}
          <div className="card p-6">
            <h2 className="section-title">🏆 Competitive Advantages</h2>
            <div className="grid gap-4">
              {competitiveAdvantages.map((advantage, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="text-lg">✓</div>
                  <div>
                    <div className="font-semibold text-green-600">{advantage.advantage}</div>
                    <div className="text-sm text-gray-600">{advantage.description}</div>
                    <div className="text-xs text-blue-600 mt-1">Impact: {advantage.impact}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Revenue Streams Tab */}
      {activeTab === 'streams' && (
        <div className="space-y-4">
          <div className="card p-6">
            <h2 className="section-title">💸 All Revenue Streams</h2>
            <div className="space-y-4">
              {revenueStreams.map((stream) => (
                <div key={stream.id} className="card p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="font-semibold">{stream.name}</h3>
                        <span className={`badge text-xs ${
                          stream.type === 'transaction_fee' ? 'badge-primary' :
                          stream.type === 'subscription' ? 'badge-secondary' :
                          stream.type === 'yield_sharing' ? 'bg-green-100 text-green-800' :
                          stream.type === 'partnership' ? 'bg-purple-100 text-purple-800' :
                          'bg-orange-100 text-orange-800'
                        }`}>
                          {stream.type.replace('_', ' ')}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{stream.description}</p>
                      <div className="text-xs text-gray-500">
                        <span className="font-medium">Model:</span> {stream.revenueModel}
                      </div>
                      <div className="text-xs text-gray-500">
                        <span className="font-medium">Implementation:</span> {stream.timeToImplement}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-green-600">
                        {formatCurrency(stream.projectedMonthlyRevenue)}
                      </div>
                      <div className="text-sm text-gray-600">per month</div>
                      <div className={`text-xs mt-1 ${
                        stream.implementationComplexity === 'low' ? 'text-green-600' :
                        stream.implementationComplexity === 'medium' ? 'text-yellow-600' :
                        'text-red-600'
                      }`}>
                        {stream.implementationComplexity} complexity
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Growth Projections Tab */}
      {activeTab === 'projections' && (
        <div className="space-y-6">
          {/* Scenario Selector */}
          <div className="card p-4">
            <div className="flex items-center justify-between">
              <h2 className="section-title">📈 Growth Scenarios</h2>
              <select
                value={selectedScenario}
                onChange={(e) => setSelectedScenario(e.target.value as any)}
                className="input"
              >
                <option value="conservative">Conservative (15% monthly)</option>
                <option value="optimistic">Optimistic (35% monthly)</option>
                <option value="exponential">Exponential (60% monthly)</option>
              </select>
            </div>
          </div>

          {/* Growth Chart */}
          <div className="card p-6">
            <h3 className="font-semibold mb-4">
              Revenue Projection - {selectedScenario.charAt(0).toUpperCase() + selectedScenario.slice(1)} Scenario
            </h3>
            <div className="grid gap-3">
              {growthProjections[selectedScenario].slice(0, 6).map((month: any) => (
                <div key={month.month} className="flex items-center justify-between p-3 border border-gray-200 rounded">
                  <div className="flex items-center space-x-4">
                    <div className="font-semibold">Month {month.month}</div>
                    <div className="text-sm text-gray-600">
                      {month.users.toLocaleString()} users
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-lg font-bold ${getScenarioColor(selectedScenario)}`}>
                      {formatCurrency(month.totalMonthlyRevenue)}
                    </div>
                    <div className="text-sm text-gray-600">
                      {formatCurrency(month.revenuePerUser)}/user
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Year 1 Summary */}
          <div className="card p-6">
            <h3 className="section-title">📊 Year 1 Summary</h3>
            <div className="grid grid-cols-3 gap-4">
              {Object.entries(growthProjections).map(([scenario, data]: [string, any]) => (
                <div key={scenario} className="card p-4 text-center">
                  <div className="font-semibold mb-2 capitalize">{scenario}</div>
                  <div className={`text-xl font-bold ${getScenarioColor(scenario)}`}>
                    {formatCurrency(data[11]?.totalMonthlyRevenue || 0)}
                  </div>
                  <div className="text-sm text-gray-600">Month 12 Revenue</div>
                  <div className="text-xs text-gray-500 mt-1">
                    {data[11]?.users?.toLocaleString() || 0} users
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Strategy Tab */}
      {activeTab === 'strategy' && (
        <div className="space-y-6">
          {/* Implementation Roadmap */}
          <div className="card p-6">
            <h2 className="section-title">🗺️ Implementation Roadmap</h2>
            <div className="space-y-6">
              {roadmap.map((phase, index) => (
                <div key={index} className="relative">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{phase.phase}</h3>
                      <div className="grid grid-cols-3 gap-4 mt-2 mb-3">
                        <div>
                          <div className="text-sm font-medium text-green-600">{phase.revenue}</div>
                          <div className="text-xs text-gray-600">Projected Revenue</div>
                        </div>
                        <div>
                          <div className="text-sm font-medium text-blue-600">{phase.complexity}</div>
                          <div className="text-xs text-gray-600">Complexity</div>
                        </div>
                        <div>
                          <div className="text-sm font-medium text-purple-600">{phase.features.length} Features</div>
                          <div className="text-xs text-gray-600">Implementation</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {phase.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="text-sm bg-gray-50 p-2 rounded">
                            ✓ {feature}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  {index < roadmap.length - 1 && (
                    <div className="absolute left-4 top-10 w-0.5 h-6 bg-gray-300"></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Key Performance Indicators */}
          <div className="card p-6">
            <h2 className="section-title">📊 Key Performance Indicators</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-3">
                <h3 className="font-semibold">Financial KPIs</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Monthly Recurring Revenue (MRR)</span>
                    <span className="font-medium">{formatCurrency(currentMetrics.totalMonthlyRevenue)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Average Revenue Per User (ARPU)</span>
                    <span className="font-medium">{formatCurrency(currentMetrics.revenuePerUser)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Customer Lifetime Value (LTV)</span>
                    <span className="font-medium">{formatCurrency(currentMetrics.userLifetimeValue)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Monthly Churn Rate</span>
                    <span className="font-medium">{(currentMetrics.churnRate * 100).toFixed(1)}%</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <h3 className="font-semibold">Growth KPIs</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Monthly Active Users (MAU)</span>
                    <span className="font-medium">{currentMetrics.monthlyActiveUsers.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Conversion Rate</span>
                    <span className="font-medium">{(currentMetrics.conversionRate * 100).toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Average Transaction Value</span>
                    <span className="font-medium">{formatCurrency(currentMetrics.averageTransactionValue)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Net Promoter Score (NPS)</span>
                    <span className="font-medium">68</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Success Factors */}
          <div className="card p-6">
            <h2 className="section-title">🎯 Critical Success Factors</h2>
            <div className="grid gap-4">
              <div className="flex items-start space-x-3">
                <div className="text-lg">🚀</div>
                <div>
                  <div className="font-semibold">Base Pay Integration</div>
                  <div className="text-sm text-gray-600">
                    First-mover advantage with Base Pay APY sharing and cashback revenue
                  </div>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="text-lg">🌐</div>
                <div>
                  <div className="font-semibold">Multi-Platform Network Effects</div>
                  <div className="text-sm text-gray-600">
                    Value increases exponentially as more platforms and creators join
                  </div>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="text-lg">💰</div>
                <div>
                  <div className="font-semibold">Diversified Revenue Streams</div>
                  <div className="text-sm text-gray-600">
                    8 different revenue sources reduce risk and maximize profitability
                  </div>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="text-lg">⚡</div>
                <div>
                  <div className="font-semibold">Superior User Experience</div>
                  <div className="text-sm text-gray-600">
                    One-click tipping with Base Account beats all competition
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
