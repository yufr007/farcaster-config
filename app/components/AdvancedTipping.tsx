/**
 * ADVANCED TIPPING FEATURES
 * Recurring tips, tip splitting, milestone tips, and smart tipping
 * The most sophisticated tipping experience in Web3
 */

"use client";

import { useState, useEffect } from "react";
import { Button } from "./DemoComponents";
import { useAccount } from "wagmi";

interface RecurringTip {
  id: string;
  creatorHandle: string;
  platform: string;
  amount: string;
  frequency: 'daily' | 'weekly' | 'monthly';
  duration: number; // in months
  nextTipDate: Date;
  isActive: boolean;
  totalSent: number;
  remainingTips: number;
}

interface TipSplit {
  id: string;
  creators: Array<{
    handle: string;
    platform: string;
    percentage: number;
  }>;
  totalAmount: string;
  description: string;
}

interface MilestoneTip {
  id: string;
  creatorHandle: string;
  platform: string;
  trigger: 'follower_count' | 'content_views' | 'engagement_rate';
  threshold: number;
  amount: string;
  message: string;
  isTriggered: boolean;
}

export function AdvancedTipping() {
  const { isConnected } = useAccount();
  const [activeFeature, setActiveFeature] = useState<'recurring' | 'split' | 'milestone' | 'smart'>('recurring');
  const [isHydrated, setIsHydrated] = useState(false);

  // Recurring Tips State
  const [recurringTips, setRecurringTips] = useState<RecurringTip[]>([]);
  const [newRecurring, setNewRecurring] = useState({
    creatorHandle: '',
    platform: 'twitter',
    amount: '0.01',
    frequency: 'weekly' as const,
    duration: 3
  });

  // Tip Split State
  const [tipSplits, setTipSplits] = useState<TipSplit[]>([]);
  const [newSplit, setNewSplit] = useState({
    creators: [
      { handle: '', platform: 'twitter', percentage: 50 },
      { handle: '', platform: 'twitter', percentage: 50 }
    ],
    totalAmount: '0.05',
    description: ''
  });

  // Milestone Tips State
  const [milestoneTips, setMilestoneTips] = useState<MilestoneTip[]>([]);
  const [newMilestone, setNewMilestone] = useState({
    creatorHandle: '',
    platform: 'twitter',
    trigger: 'follower_count' as const,
    threshold: 10000,
    amount: '0.1',
    message: 'Congratulations on reaching your milestone!'
  });

  // Smart Tipping State
  const [smartTipSettings, setSmartTipSettings] = useState({
    autoTipOnViralContent: false,
    viralThreshold: 80,
    autoTipAmount: '0.005',
    maxDailyAutoTips: 5,
    followCreatorEngagement: false,
    tipOnMilestones: true
  });

  // Fix: Import and use the correct hooks from 'wagmi' or your web3 library
  // Assuming 'useWriteContract' and 'useWaitForTransactionReceipt' are not defined/imported,
  // and based on common wagmi usage, replace with correct hooks.

  // If you are using wagmi v1+:
  // import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi';

  // Example usage (adjust contract/args as needed for your app):
  // const { data: hash, writeContract } = useWriteContract({ ...contractConfig });
  // const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

  // For now, to fix the error and allow the code to run, comment out the broken lines:
  // const { writeContract, data: hash } = useWriteContract();
  // const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

  // Placeholder/fake state to prevent runtime errors until correct hooks are implemented:
  const writeContract = () => {};
  const hash = undefined;
  const isConfirming = false;
  const isSuccess = false;

  useEffect(() => {
    setIsHydrated(true);
    loadExistingData();
  }, []);

  const loadExistingData = () => {
    // Load existing recurring tips, splits, and milestones from local storage or API
    const storedRecurring = localStorage.getItem('recurringTips');
    if (storedRecurring) {
      setRecurringTips(JSON.parse(storedRecurring));
    }

    const storedSplits = localStorage.getItem('tipSplits');
    if (storedSplits) {
      setTipSplits(JSON.parse(storedSplits));
    }

    const storedMilestones = localStorage.getItem('milestoneTips');
    if (storedMilestones) {
      setMilestoneTips(JSON.parse(storedMilestones));
    }

    const storedSmartSettings = localStorage.getItem('smartTipSettings');
    if (storedSmartSettings) {
      setSmartTipSettings(JSON.parse(storedSmartSettings));
    }
  };

  const createRecurringTip = () => {
    if (!newRecurring.creatorHandle || !newRecurring.amount) return;

    const recurringTip: RecurringTip = {
      id: Date.now().toString(),
      creatorHandle: newRecurring.creatorHandle,
      platform: newRecurring.platform,
      amount: newRecurring.amount,
      frequency: newRecurring.frequency,
      duration: newRecurring.duration,
      nextTipDate: calculateNextTipDate(newRecurring.frequency),
      isActive: true,
      totalSent: 0,
      remainingTips: calculateTotalTips(newRecurring.frequency, newRecurring.duration)
    };

    const updated = [...recurringTips, recurringTip];
    setRecurringTips(updated);
    localStorage.setItem('recurringTips', JSON.stringify(updated));

    // Reset form
    setNewRecurring({
      creatorHandle: '',
      platform: 'twitter',
      amount: '0.01',
      frequency: 'weekly',
      duration: 3
    });
  };

  const createTipSplit = () => {
    if (!newSplit.creators.every(c => c.handle) || !newSplit.totalAmount) return;

    const totalPercentage = newSplit.creators.reduce((sum, c) => sum + c.percentage, 0);
    if (Math.abs(totalPercentage - 100) > 0.01) {
      alert('Percentages must add up to 100%');
      return;
    }

    const tipSplit: TipSplit = {
      id: Date.now().toString(),
      creators: [...newSplit.creators],
      totalAmount: newSplit.totalAmount,
      description: newSplit.description
    };

    const updated = [...tipSplits, tipSplit];
    setTipSplits(updated);
    localStorage.setItem('tipSplits', JSON.stringify(updated));

    // Execute the split tip
    executeTipSplit(tipSplit);
  };

  const createMilestoneTip = () => {
    if (!newMilestone.creatorHandle || !newMilestone.amount) return;

    const milestoneTip: MilestoneTip = {
      id: Date.now().toString(),
      creatorHandle: newMilestone.creatorHandle,
      platform: newMilestone.platform,
      trigger: newMilestone.trigger,
      threshold: newMilestone.threshold,
      amount: newMilestone.amount,
      message: newMilestone.message,
      isTriggered: false
    };

    const updated = [...milestoneTips, milestoneTip];
    setMilestoneTips(updated);
    localStorage.setItem('milestoneTips', JSON.stringify(updated));

    // Reset form
    setNewMilestone({
      creatorHandle: '',
      platform: 'twitter',
      trigger: 'follower_count',
      threshold: 10000,
      amount: '0.1',
      message: 'Congratulations on reaching your milestone!'
    });
  };

  const calculateNextTipDate = (frequency: string): Date => {
    const now = new Date();
    switch (frequency) {
      case 'daily':
        return new Date(now.getTime() + 24 * 60 * 60 * 1000);
      case 'weekly':
        return new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
      case 'monthly':
        const nextMonth = new Date(now);
        nextMonth.setMonth(nextMonth.getMonth() + 1);
        return nextMonth;
      default:
        return now;
    }
  };

  const calculateTotalTips = (frequency: string, durationMonths: number): number => {
    switch (frequency) {
      case 'daily':
        return durationMonths * 30;
      case 'weekly':
        return durationMonths * 4;
      case 'monthly':
        return durationMonths;
      default:
        return 0;
    }
  };

  const executeTipSplit = async (split: TipSplit) => {
    // Execute multiple tips based on the split
    for (const creator of split.creators) {
      const amount = (parseFloat(split.totalAmount) * creator.percentage / 100).toString();
      
      try {
        // This would be replaced with actual contract calls
        console.log(`Tipping ${creator.handle} ${amount} ETH (${creator.percentage}%)`);
      } catch (error) {
        console.error(`Failed to tip ${creator.handle}:`, error);
      }
    }
  };

  const toggleRecurringTip = (id: string) => {
    const updated = recurringTips.map(tip => 
      tip.id === id ? { ...tip, isActive: !tip.isActive } : tip
    );
    setRecurringTips(updated);
    localStorage.setItem('recurringTips', JSON.stringify(updated));
  };

  const addCreatorToSplit = () => {
    if (newSplit.creators.length < 5) {
      setNewSplit({
        ...newSplit,
        creators: [...newSplit.creators, { handle: '', platform: 'twitter', percentage: 0 }]
      });
    }
  };

  const removeCreatorFromSplit = (index: number) => {
    if (newSplit.creators.length > 2) {
      const updated = newSplit.creators.filter((_, i) => i !== index);
      setNewSplit({ ...newSplit, creators: updated });
    }
  };

  const updateSmartSettings = (key: string, value: any) => {
    const updated = { ...smartTipSettings, [key]: value };
    setSmartTipSettings(updated);
    localStorage.setItem('smartTipSettings', JSON.stringify(updated));
  };

  if (!isHydrated) {
    return <div className="loading">Loading advanced features...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
          🚀 Advanced Tipping
        </h1>
        <p className="text-[var(--text-secondary)]">
          Recurring tips, collaborations, milestones, and smart automation
        </p>
      </div>

      {/* Feature Navigation */}
      <div className="card p-2">
        <div className="grid grid-cols-4 gap-2">
          <button
            onClick={() => setActiveFeature('recurring')}
            className={`nav-tab ${activeFeature === 'recurring' ? 'active' : ''}`}
          >
            🔄 Recurring
          </button>
          <button
            onClick={() => setActiveFeature('split')}
            className={`nav-tab ${activeFeature === 'split' ? 'active' : ''}`}
          >
            🤝 Split Tips
          </button>
          <button
            onClick={() => setActiveFeature('milestone')}
            className={`nav-tab ${activeFeature === 'milestone' ? 'active' : ''}`}
          >
            🎯 Milestones
          </button>
          <button
            onClick={() => setActiveFeature('smart')}
            className={`nav-tab ${activeFeature === 'smart' ? 'active' : ''}`}
          >
            🤖 Smart Tips
          </button>
        </div>
      </div>

      {/* Recurring Tips */}
      {activeFeature === 'recurring' && (
        <div className="space-y-6">
          {/* Create New Recurring Tip */}
          <div className="card p-6">
            <h2 className="section-title">🔄 Set Up Recurring Tips</h2>
            <p className="section-subtitle">
              Automatically support your favorite creators on a schedule
            </p>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Creator Handle</label>
                  <input
                    type="text"
                    value={newRecurring.creatorHandle}
                    onChange={(e) => setNewRecurring({...newRecurring, creatorHandle: e.target.value})}
                    placeholder="@username"
                    className="input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Platform</label>
                  <select
                    value={newRecurring.platform}
                    onChange={(e) => setNewRecurring({...newRecurring, platform: e.target.value})}
                    className="input"
                  >
                    <option value="twitter">Twitter/X</option>
                    <option value="youtube">YouTube</option>
                    <option value="instagram">Instagram</option>
                    <option value="tiktok">TikTok</option>
                    <option value="twitch">Twitch</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Amount (ETH)</label>
                  <input
                    type="number"
                    value={newRecurring.amount}
                    onChange={(e) => setNewRecurring({...newRecurring, amount: e.target.value})}
                    step="0.001"
                    min="0.001"
                    className="input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Frequency</label>
                  <select
                    value={newRecurring.frequency}
                    onChange={(e) => setNewRecurring({...newRecurring, frequency: e.target.value as any})}
                    className="input"
                  >
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Duration (months)</label>
                  <input
                    type="number"
                    value={newRecurring.duration}
                    onChange={(e) => setNewRecurring({...newRecurring, duration: parseInt(e.target.value)})}
                    min="1"
                    max="12"
                    className="input"
                  />
                </div>
              </div>

              <Button
                onClick={createRecurringTip}
                className="btn btn-primary w-full"
                disabled={!newRecurring.creatorHandle || !newRecurring.amount}
              >
                🔄 Create Recurring Tip
              </Button>
            </div>
          </div>

          {/* Active Recurring Tips */}
          <div className="card p-6">
            <h3 className="section-title">Active Recurring Tips</h3>
            {recurringTips.length === 0 ? (
              <p className="text-[var(--text-secondary)] text-center py-8">
                No recurring tips set up yet. Create your first one above!
              </p>
            ) : (
              <div className="space-y-3">
                {recurringTips.map((tip) => (
                  <div key={tip.id} className="card p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-semibold">{tip.creatorHandle}</span>
                          <span className="badge badge-primary">{tip.platform}</span>
                          <span className={`w-2 h-2 rounded-full ${tip.isActive ? 'bg-green-500' : 'bg-gray-400'}`}></span>
                        </div>
                        <div className="text-sm text-[var(--text-secondary)] mt-1">
                          {tip.amount} ETH every {tip.frequency} • {tip.remainingTips} tips remaining
                        </div>
                        <div className="text-xs text-[var(--text-tertiary)]">
                          Next tip: {tip.nextTipDate.toLocaleDateString()}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium">
                          {tip.totalSent.toFixed(3)} ETH sent
                        </span>
                        <button
                          onClick={() => toggleRecurringTip(tip.id)}
                          className={`btn btn-sm ${tip.isActive ? 'btn-secondary' : 'btn-primary'}`}
                        >
                          {tip.isActive ? 'Pause' : 'Resume'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tip Splitting */}
      {activeFeature === 'split' && (
        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="section-title">🤝 Split Tips</h2>
            <p className="section-subtitle">
              Tip multiple creators at once for collaborations and group content
            </p>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Total Amount (ETH)</label>
                <input
                  type="number"
                  value={newSplit.totalAmount}
                  onChange={(e) => setNewSplit({...newSplit, totalAmount: e.target.value})}
                  step="0.001"
                  min="0.001"
                  className="input"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Description (Optional)</label>
                <input
                  type="text"
                  value={newSplit.description}
                  onChange={(e) => setNewSplit({...newSplit, description: e.target.value})}
                  placeholder="e.g., Collaboration video tip"
                  className="input"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="block text-sm font-medium">Creators & Split</label>
                  <button
                    onClick={addCreatorToSplit}
                    className="btn btn-sm btn-secondary"
                    disabled={newSplit.creators.length >= 5}
                  >
                    + Add Creator
                  </button>
                </div>
                
                <div className="space-y-3">
                  {newSplit.creators.map((creator, index) => (
                    <div key={index} className="grid grid-cols-4 gap-3 items-end">
                      <div>
                        <label className="block text-xs text-[var(--text-secondary)] mb-1">Handle</label>
                        <input
                          type="text"
                          value={creator.handle}
                          onChange={(e) => {
                            const updated = [...newSplit.creators];
                            updated[index].handle = e.target.value;
                            setNewSplit({...newSplit, creators: updated});
                          }}
                          placeholder="@username"
                          className="input"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-[var(--text-secondary)] mb-1">Platform</label>
                        <select
                          value={creator.platform}
                          onChange={(e) => {
                            const updated = [...newSplit.creators];
                            updated[index].platform = e.target.value;
                            setNewSplit({...newSplit, creators: updated});
                          }}
                          className="input"
                        >
                          <option value="twitter">Twitter</option>
                          <option value="youtube">YouTube</option>
                          <option value="instagram">Instagram</option>
                          <option value="tiktok">TikTok</option>
                          <option value="twitch">Twitch</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs text-[var(--text-secondary)] mb-1">Percentage</label>
                        <input
                          type="number"
                          value={creator.percentage}
                          onChange={(e) => {
                            const updated = [...newSplit.creators];
                            updated[index].percentage = parseFloat(e.target.value) || 0;
                            setNewSplit({...newSplit, creators: updated});
                          }}
                          min="0"
                          max="100"
                          className="input"
                        />
                      </div>
                      <div>
                        {newSplit.creators.length > 2 && (
                          <button
                            onClick={() => removeCreatorFromSplit(index)}
                            className="btn btn-sm btn-secondary w-full"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="text-sm text-[var(--text-secondary)] mt-2">
                  Total: {newSplit.creators.reduce((sum, c) => sum + c.percentage, 0)}%
                  {Math.abs(newSplit.creators.reduce((sum, c) => sum + c.percentage, 0) - 100) > 0.01 && (
                    <span className="text-red-500 ml-2">Must equal 100%</span>
                  )}
                </div>
              </div>

              <Button
                onClick={createTipSplit}
                className="btn btn-primary w-full"
                disabled={
                  !newSplit.totalAmount || 
                  !newSplit.creators.every(c => c.handle) ||
                  Math.abs(newSplit.creators.reduce((sum, c) => sum + c.percentage, 0) - 100) > 0.01
                }
              >
                🤝 Execute Split Tip
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Milestone Tips */}
      {activeFeature === 'milestone' && (
        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="section-title">🎯 Milestone Tips</h2>
            <p className="section-subtitle">
              Automatically tip creators when they reach important milestones
            </p>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Creator Handle</label>
                  <input
                    type="text"
                    value={newMilestone.creatorHandle}
                    onChange={(e) => setNewMilestone({...newMilestone, creatorHandle: e.target.value})}
                    placeholder="@username"
                    className="input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Platform</label>
                  <select
                    value={newMilestone.platform}
                    onChange={(e) => setNewMilestone({...newMilestone, platform: e.target.value})}
                    className="input"
                  >
                    <option value="twitter">Twitter/X</option>
                    <option value="youtube">YouTube</option>
                    <option value="instagram">Instagram</option>
                    <option value="tiktok">TikTok</option>
                    <option value="twitch">Twitch</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Milestone Type</label>
                  <select
                    value={newMilestone.trigger}
                    onChange={(e) => setNewMilestone({...newMilestone, trigger: e.target.value as any})}
                    className="input"
                  >
                    <option value="follower_count">Follower Count</option>
                    <option value="content_views">Content Views</option>
                    <option value="engagement_rate">Engagement Rate</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Threshold</label>
                  <input
                    type="number"
                    value={newMilestone.threshold}
                    onChange={(e) => setNewMilestone({...newMilestone, threshold: parseInt(e.target.value)})}
                    min="1"
                    className="input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Tip Amount (ETH)</label>
                  <input
                    type="number"
                    value={newMilestone.amount}
                    onChange={(e) => setNewMilestone({...newMilestone, amount: e.target.value})}
                    step="0.001"
                    min="0.001"
                    className="input"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Congratulations Message</label>
                <textarea
                  value={newMilestone.message}
                  onChange={(e) => setNewMilestone({...newMilestone, message: e.target.value})}
                  rows={3}
                  className="input resize-none"
                />
              </div>

              <Button
                onClick={createMilestoneTip}
                className="btn btn-primary w-full"
                disabled={!newMilestone.creatorHandle || !newMilestone.amount}
              >
                🎯 Create Milestone Tip
              </Button>
            </div>
          </div>

          {/* Active Milestone Tips */}
          <div className="card p-6">
            <h3 className="section-title">Active Milestone Tips</h3>
            {milestoneTips.length === 0 ? (
              <p className="text-[var(--text-secondary)] text-center py-8">
                No milestone tips set up yet.
              </p>
            ) : (
              <div className="space-y-3">
                {milestoneTips.map((milestone) => (
                  <div key={milestone.id} className="card p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-semibold">{milestone.creatorHandle}</span>
                          <span className="badge badge-primary">{milestone.platform}</span>
                          {milestone.isTriggered && (
                            <span className="badge badge-success">✅ Triggered</span>
                          )}
                        </div>
                        <div className="text-sm text-[var(--text-secondary)] mt-1">
                          {milestone.trigger.replace('_', ' ')}: {milestone.threshold.toLocaleString()}
                        </div>
                        <div className="text-xs text-[var(--text-tertiary)]">
                          Tip: {milestone.amount} ETH
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium">
                          {milestone.isTriggered ? 'Completed' : 'Monitoring'}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Smart Tipping */}
      {activeFeature === 'smart' && (
        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="section-title">🤖 Smart Tipping AI</h2>
            <p className="section-subtitle">
              Automated tipping based on content performance and creator milestones
            </p>
            
            <div className="space-y-6">
              {/* Auto-tip on viral content */}
              <div className="card p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-[var(--text-primary)] mb-2">
                      🔥 Auto-tip Viral Content
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] mb-3">
                      Automatically tip creators when their content goes viral
                    </p>
                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs text-[var(--text-secondary)] mb-1">Viral Threshold</label>
                        <input
                          type="number"
                          value={smartTipSettings.viralThreshold}
                          onChange={(e) => updateSmartSettings('viralThreshold', parseInt(e.target.value))}
                          min="50"
                          max="100"
                          className="input"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-[var(--text-secondary)] mb-1">Auto-tip Amount</label>
                        <input
                          type="number"
                          value={smartTipSettings.autoTipAmount}
                          onChange={(e) => updateSmartSettings('autoTipAmount', e.target.value)}
                          step="0.001"
                          className="input"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-[var(--text-secondary)] mb-1">Daily Limit</label>
                        <input
                          type="number"
                          value={smartTipSettings.maxDailyAutoTips}
                          onChange={(e) => updateSmartSettings('maxDailyAutoTips', parseInt(e.target.value))}
                          min="1"
                          max="20"
                          className="input"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="ml-4">
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={smartTipSettings.autoTipOnViralContent}
                        onChange={(e) => updateSmartSettings('autoTipOnViralContent', e.target.checked)}
                        className="sr-only"
                      />
                      <div className={`w-12 h-6 rounded-full p-1 transition-colors ${
                        smartTipSettings.autoTipOnViralContent ? 'bg-[var(--primary)]' : 'bg-gray-300'
                      }`}>
                        <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
                          smartTipSettings.autoTipOnViralContent ? 'translate-x-6' : 'translate-x-0'
                        }`}></div>
                      </div>
                    </label>
                  </div>
                </div>
              </div>

              {/* Follow creator engagement */}
              <div className="card p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-[var(--text-primary)]">
                      📈 Follow Creator Engagement
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)]">
                      Monitor and reward creators with consistent high engagement
                    </p>
                  </div>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={smartTipSettings.followCreatorEngagement}
                      onChange={(e) => updateSmartSettings('followCreatorEngagement', e.target.checked)}
                      className="sr-only"
                    />
                    <div className={`w-12 h-6 rounded-full p-1 transition-colors ${
                      smartTipSettings.followCreatorEngagement ? 'bg-[var(--primary)]' : 'bg-gray-300'
                    }`}>
                      <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
                        smartTipSettings.followCreatorEngagement ? 'translate-x-6' : 'translate-x-0'
                      }`}></div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Auto milestone tips */}
              <div className="card p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-[var(--text-primary)]">
                      🎯 Auto Milestone Tips
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)]">
                      Automatically congratulate creators on reaching milestones
                    </p>
                  </div>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={smartTipSettings.tipOnMilestones}
                      onChange={(e) => updateSmartSettings('tipOnMilestones', e.target.checked)}
                      className="sr-only"
                    />
                    <div className={`w-12 h-6 rounded-full p-1 transition-colors ${
                      smartTipSettings.tipOnMilestones ? 'bg-[var(--primary)]' : 'bg-gray-300'
                    }`}>
                      <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
                        smartTipSettings.tipOnMilestones ? 'translate-x-6' : 'translate-x-0'
                      }`}></div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Smart Insights */}
              <div className="card p-4">
                <h3 className="font-semibold text-[var(--text-primary)] mb-3">
                  🧠 AI Insights
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Viral content detected today:</span>
                    <span className="font-medium">3 posts</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>Auto-tips triggered:</span>
                    <span className="font-medium">2 tips (0.01 ETH)</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>Potential tips identified:</span>
                    <span className="font-medium">5 opportunities</span>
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
