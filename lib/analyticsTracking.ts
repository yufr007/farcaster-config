/**
 * ANALYTICS TRACKING FOR MINI APP METRICS
 * Track all the metrics that Base will evaluate for the competition
 * Optimized for Onchain Summer Awards judging criteria
 */

interface AnalyticsEvent {
  event: string;
  properties: Record<string, any>;
  timestamp: number;
  userId?: string;
  sessionId: string;
}

interface UserSession {
  id: string;
  startTime: number;
  endTime?: number;
  pageViews: number;
  interactions: number;
  tipsSent: number;
  tipsReceived: number;
  userAgent: string;
  referrer: string;
}

class AnalyticsTracker {
  private sessionId: string;
  private userId?: string;
  private session: UserSession;
  private events: AnalyticsEvent[] = [];

  constructor() {
    this.sessionId = this.generateSessionId();
    this.session = {
      id: this.sessionId,
      startTime: Date.now(),
      pageViews: 0,
      interactions: 0,
      tipsSent: 0,
      tipsReceived: 0,
      userAgent: typeof window !== 'undefined' ? navigator.userAgent : '',
      referrer: typeof window !== 'undefined' ? document.referrer : ''
    };

    // Track session start
    // Start session tracking (only in browser)
    if (typeof window !== 'undefined') {
      this.track('session_start', {
        platform: 'web',
        miniApp: true,
        baseNetwork: true
      });
    }

    // Set up session end tracking
    if (typeof window !== 'undefined') {
      window.addEventListener('beforeunload', () => {
        this.endSession();
      });

      // Track page visibility for engagement
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          this.track('page_hidden');
        } else {
          this.track('page_visible');
        }
      });
    }
  }

  private generateSessionId(): string {
    return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  setUserId(userId: string) {
    this.userId = userId;
    this.track('user_identified', { userId });
  }

  track(event: string, properties: Record<string, any> = {}) {
    const analyticsEvent: AnalyticsEvent = {
      event,
      properties: {
        ...properties,
        sessionId: this.sessionId,
        timestamp: Date.now(),
        url: typeof window !== 'undefined' ? window.location.href : '',
        miniApp: true,
        baseNetwork: true
      },
      timestamp: Date.now(),
      userId: this.userId,
      sessionId: this.sessionId
    };

    this.events.push(analyticsEvent);
    
    // Update session stats
    this.session.interactions++;

    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.log('📊 Analytics:', event, properties);
    }

    // Send to analytics service (would be real service in production)
    this.sendToAnalytics(analyticsEvent);
  }

  private sendToAnalytics(event: AnalyticsEvent) {
    // In production, this would send to analytics service
    // For now, store in localStorage for demo (only in browser)
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem('onchaintipjar_analytics') || '[]';
        const events = JSON.parse(stored);
        events.push(event);
        
        // Keep only last 1000 events
        if (events.length > 1000) {
          events.splice(0, events.length - 1000);
        }
        
        localStorage.setItem('onchaintipjar_analytics', JSON.stringify(events));
      } catch (error) {
        console.error('Analytics storage error:', error);
      }
    }
  }

  // Mini App specific tracking methods
  trackPageView(page: string) {
    this.session.pageViews++;
    this.track('page_view', { page });
  }

  trackWalletConnect(address: string, network: string) {
    this.setUserId(address);
    this.track('wallet_connected', { 
      address: address.substring(0, 6) + '...' + address.substring(address.length - 4), // Privacy
      network,
      baseNetwork: network.includes('base')
    });
  }

  trackTipSent(amount: string, recipient: string, platform: string) {
    this.session.tipsSent++;
    this.track('tip_sent', {
      amount,
      platform,
      recipientType: recipient.startsWith('@') ? 'handle' : 'address',
      baseBlockspace: true // This generates demand for Base blockspace
    });
  }

  trackTipReceived(amount: string, sender: string, platform: string) {
    this.session.tipsReceived++;
    this.track('tip_received', {
      amount,
      platform,
      senderType: sender.startsWith('@') ? 'handle' : 'address',
      baseBlockspace: true
    });
  }

  trackCreatorRegistration(platforms: string[], handles: string[]) {
    this.track('creator_registered', {
      platformCount: platforms.length,
      platforms,
      baseNetwork: true
    });
  }

  trackExtensionInstall() {
    this.track('extension_installed', {
      source: 'mini_app',
      crossPlatform: true
    });
  }

  trackExtensionUsage(platform: string, action: string) {
    this.track('extension_used', {
      platform,
      action,
      crossPlatform: true
    });
  }

  trackSocialShare(platform: string, content: string) {
    this.track('social_share', {
      platform,
      contentType: content,
      viralMechanic: true
    });
  }

  trackOnboarding(step: string, completed: boolean) {
    this.track('onboarding_step', {
      step,
      completed,
      userAcquisition: true
    });
  }

  trackRetention(daysActive: number, sessionsTotal: number) {
    this.track('user_retention', {
      daysActive,
      sessionsTotal,
      retentionMetric: true
    });
  }

  trackTrustScore(score: number, factors: string[]) {
    this.track('trust_score_calculated', {
      score,
      factors,
      userTrust: true
    });
  }

  // Get analytics summary for Base evaluation
  getMetricsSummary() {
    const events = this.events;
    const now = Date.now();
    const last24h = now - (24 * 60 * 60 * 1000);
    const last7d = now - (7 * 24 * 60 * 60 * 1000);

    const recent24h = events.filter(e => e.timestamp > last24h);
    const recent7d = events.filter(e => e.timestamp > last7d);

    return {
      session: this.session,
      metrics: {
        // Base blockspace demand
        totalTransactions: events.filter(e => e.event === 'tip_sent' || e.event === 'tip_received').length,
        transactionsLast24h: recent24h.filter(e => e.event === 'tip_sent' || e.event === 'tip_received').length,
        transactionsLast7d: recent7d.filter(e => e.event === 'tip_sent' || e.event === 'tip_received').length,

        // User engagement
        totalSessions: events.filter(e => e.event === 'session_start').length,
        sessionsLast24h: recent24h.filter(e => e.event === 'session_start').length,
        avgSessionLength: this.session.endTime ? (this.session.endTime - this.session.startTime) / 1000 : 0,

        // Mini app specific
        farcasterSessions: events.filter(e => e.properties.farcaster).length,
        baseAppSessions: events.filter(e => e.properties.baseApp).length,
        
        // Viral metrics
        socialShares: events.filter(e => e.event === 'social_share').length,
        extensionInstalls: events.filter(e => e.event === 'extension_installed').length,
        crossPlatformUsage: events.filter(e => e.properties.crossPlatform).length,

        // Creator economy
        creatorsRegistered: events.filter(e => e.event === 'creator_registered').length,
        totalTipVolume: events
          .filter(e => e.event === 'tip_sent')
          .reduce((sum, e) => sum + parseFloat(e.properties.amount || '0'), 0),

        // User acquisition & retention
        newUsers: events.filter(e => e.event === 'user_identified').length,
        retentionRate: events.filter(e => e.event === 'user_retention').length,
        onboardingCompletion: events.filter(e => e.event === 'onboarding_step' && e.properties.completed).length
      }
    };
  }

  endSession() {
    this.session.endTime = Date.now();
    this.track('session_end', {
      duration: this.session.endTime - this.session.startTime,
      pageViews: this.session.pageViews,
      interactions: this.session.interactions,
      tipsSent: this.session.tipsSent,
      tipsReceived: this.session.tipsReceived
    });
  }

  // Export data for Base evaluation
  exportForBaseEvaluation() {
    return {
      appId: 'onchaintipjar',
      miniApp: true,
      baseNetwork: true,
      metrics: this.getMetricsSummary(),
      events: this.events.filter(e => e.timestamp > Date.now() - (30 * 24 * 60 * 60 * 1000)), // Last 30 days
      exportTime: Date.now()
    };
  }
}

// Singleton instance
export const analytics = new AnalyticsTracker();

// Helper functions for common tracking
export const trackPageView = (page: string) => analytics.trackPageView(page);
export const trackWalletConnect = (address: string, network: string) => analytics.trackWalletConnect(address, network);
export const trackTipSent = (amount: string, recipient: string, platform: string) => analytics.trackTipSent(amount, recipient, platform);
export const trackTipReceived = (amount: string, sender: string, platform: string) => analytics.trackTipReceived(amount, sender, platform);
export const trackCreatorRegistration = (platforms: string[], handles: string[]) => analytics.trackCreatorRegistration(platforms, handles);
export const trackExtensionInstall = () => analytics.trackExtensionInstall();
export const trackExtensionUsage = (platform: string, action: string) => analytics.trackExtensionUsage(platform, action);
export const trackSocialShare = (platform: string, content: string) => analytics.trackSocialShare(platform, content);
export const trackOnboarding = (step: string, completed: boolean) => analytics.trackOnboarding(step, completed);

export default analytics;
