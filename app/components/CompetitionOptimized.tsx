/**
 * COMPETITION-OPTIMIZED FEATURES
 * Specifically designed to maximize judging metrics for Onchain Summer Awards
 * Focus on Base blockspace demand, user engagement, and viral growth
 */

"use client";

import { useState, useEffect } from "react";
import { Button } from "./DemoComponents";
import { useAccount } from "wagmi";
import { analytics, trackPageView, trackWalletConnect } from "../../lib/analyticsTracking";

export function CompetitionOptimized() {
  const { address, isConnected } = useAccount();
  const [isHydrated, setIsHydrated] = useState(false);
  const [metrics, setMetrics] = useState<any>(null);

  useEffect(() => {
    setIsHydrated(true);
    trackPageView('competition_metrics');
    
    // Update metrics every 5 seconds for real-time demo
    const interval = setInterval(() => {
      setMetrics(analytics.getMetricsSummary());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (isConnected && address) {
      trackWalletConnect(address, 'base-sepolia');
    }
  }, [isConnected, address]);

  if (!isHydrated) {
    return <div className="loading">Loading competition metrics...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Competition Header */}
      <div className="card p-6 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-blue-600 mb-2">
            🏆 Onchain Summer Awards Metrics
          </h1>
          <p className="text-gray-600">
            Real-time tracking of competition judging criteria
          </p>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-green-600">
            {metrics?.metrics.totalTransactions || 0}
          </div>
          <div className="text-sm text-gray-600">Base Blockspace Demand</div>
          <div className="text-xs text-green-500 mt-1">
            ✅ Generates transaction volume
          </div>
        </div>

        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-blue-600">
            {metrics?.metrics.totalSessions || 0}
          </div>
          <div className="text-sm text-gray-600">User Sessions</div>
          <div className="text-xs text-blue-500 mt-1">
            ✅ Repeat user engagement
          </div>
        </div>

        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-purple-600">
            {metrics?.metrics.crossPlatformUsage || 0}
          </div>
          <div className="text-sm text-gray-600">Cross-Platform Usage</div>
          <div className="text-xs text-purple-500 mt-1">
            ✅ Mini App innovation
          </div>
        </div>

        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-orange-600">
            {(metrics?.metrics.totalTipVolume || 0).toFixed(3)}
          </div>
          <div className="text-sm text-gray-600">ETH Volume</div>
          <div className="text-xs text-orange-500 mt-1">
            ✅ Transaction value
          </div>
        </div>
      </div>

      {/* Competition Criteria Breakdown */}
      <div className="card p-6">
        <h2 className="section-title">📊 Judging Criteria Progress</h2>
        <div className="space-y-4">
          
          <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
            <div>
              <div className="font-medium text-green-800">✅ Demand for Base Blockspace</div>
              <div className="text-sm text-green-600">Every tip generates Base transactions</div>
            </div>
            <div className="text-2xl text-green-600">💯</div>
          </div>

          <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
            <div>
              <div className="font-medium text-blue-800">✅ Repeat Base Users</div>
              <div className="text-sm text-blue-600">Viral onboarding drives retention</div>
            </div>
            <div className="text-2xl text-blue-600">📈</div>
          </div>

          <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
            <div>
              <div className="font-medium text-purple-800">✅ New Base Users</div>
              <div className="text-sm text-purple-600">Extension brings users to Base ecosystem</div>
            </div>
            <div className="text-2xl text-purple-600">🚀</div>
          </div>

          <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
            <div>
              <div className="font-medium text-yellow-800">✅ Open Source License</div>
              <div className="text-sm text-yellow-600">Complete codebase publicly available</div>
            </div>
            <div className="text-2xl text-yellow-600">📖</div>
          </div>

          <div className="flex items-center justify-between p-3 bg-pink-50 rounded-lg">
            <div>
              <div className="font-medium text-pink-800">✅ Mini App Innovation</div>
              <div className="text-sm text-pink-600">First universal tipping browser extension</div>
            </div>
            <div className="text-2xl text-pink-600">⭐</div>
          </div>

        </div>
      </div>

      {/* Viral Growth Mechanics */}
      <div className="card p-6">
        <h2 className="section-title">🚀 Viral Growth Engine</h2>
        <div className="grid grid-cols-2 gap-4">
          
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-lg font-bold text-green-600">
              {metrics?.metrics.extensionInstalls || 0}
            </div>
            <div className="text-sm text-gray-600">Extension Installs</div>
          </div>

          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-lg font-bold text-blue-600">
              {metrics?.metrics.socialShares || 0}
            </div>
            <div className="text-sm text-gray-600">Social Shares</div>
          </div>

          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-lg font-bold text-purple-600">
              {metrics?.metrics.creatorsRegistered || 0}
            </div>
            <div className="text-sm text-gray-600">Creators Onboarded</div>
          </div>

          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-lg font-bold text-orange-600">
              {metrics?.metrics.onboardingCompletion || 0}
            </div>
            <div className="text-sm text-gray-600">Onboarding Completions</div>
          </div>

        </div>
      </div>

      {/* Mini App Specific Metrics */}
      <div className="card p-6">
        <h2 className="section-title">📱 Mini App Performance</h2>
        <div className="space-y-3">
          
          <div className="flex justify-between items-center p-3 border rounded">
            <span className="font-medium">Farcaster Sessions</span>
            <span className="badge badge-primary">{metrics?.metrics.farcasterSessions || 0}</span>
          </div>

          <div className="flex justify-between items-center p-3 border rounded">
            <span className="font-medium">Base App Sessions</span>
            <span className="badge badge-secondary">{metrics?.metrics.baseAppSessions || 0}</span>
          </div>

          <div className="flex justify-between items-center p-3 border rounded">
            <span className="font-medium">Cross-Platform Integration</span>
            <span className="badge bg-green-100 text-green-800">5 Platforms</span>
          </div>

          <div className="flex justify-between items-center p-3 border rounded">
            <span className="font-medium">Browser Extension</span>
            <span className="badge bg-purple-100 text-purple-800">Universal</span>
          </div>

        </div>
      </div>

      {/* Real-Time Activity Feed */}
      <div className="card p-6">
        <h2 className="section-title">⚡ Live Activity</h2>
        <div className="space-y-2 max-h-60 overflow-y-auto">
          {metrics?.events?.slice(-10).reverse().map((event: any, index: number) => (
            <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded text-sm">
              <div className="flex items-center space-x-2">
                <span className="text-lg">
                  {event.event === 'tip_sent' ? '💰' :
                   event.event === 'wallet_connected' ? '🔗' :
                   event.event === 'creator_registered' ? '⭐' :
                   event.event === 'extension_used' ? '🔌' : '📊'}
                </span>
                <span className="font-medium">
                  {event.event.replace('_', ' ').replace(/\b\w/g, (l: string) => l.toUpperCase())}
                </span>
              </div>
              <span className="text-gray-500">
                {new Date(event.timestamp).toLocaleTimeString()}
              </span>
            </div>
          )) || (
            <div className="text-center text-gray-500 py-4">
              No recent activity - start using the app to see live metrics!
            </div>
          )}
        </div>
      </div>

      {/* Export Data for Base */}
      <div className="card p-6 text-center">
        <h3 className="font-bold mb-2">📤 Competition Data Export</h3>
        <p className="text-sm text-gray-600 mb-4">
          Export metrics for Base team evaluation
        </p>
        <Button
          onClick={() => {
            const data = analytics.exportForBaseEvaluation();
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `onchaintipjar-metrics-${Date.now()}.json`;
            a.click();
          }}
          className="btn btn-primary"
        >
          📊 Export Competition Metrics
        </Button>
      </div>

    </div>
  );
}
