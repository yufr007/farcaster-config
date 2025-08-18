/**
 * OnchainTipJar Browser Extension - Content Script
 * Injects tipping functionality into social media platforms
 * The most advanced Web3 tipping experience across the internet
 */

class OnchainTipJarExtension {
  constructor() {
    this.platform = this.detectPlatform();
    this.tipButtons = new Map();
    this.observers = [];
    this.appUrl = 'http://localhost:3000'; // OnchainTipJar dev server
    this.analytics = {
      sessionId: this.generateSessionId(),
      installTime: Date.now(),
      platform: this.platform
    };
    this.init();
    this.trackInstall();
  }

  init() {
    console.log('🎯 OnchainTipJar Extension initialized on', this.platform);
    
    // Wait for page load
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.start());
    } else {
      this.start();
    }
  }

  start() {
    this.injectStyles();
    this.setupObservers();
    this.injectTipButtons();
    
    // Re-inject on dynamic content changes
    setInterval(() => this.injectTipButtons(), 2000);
  }

  detectPlatform() {
    const hostname = window.location.hostname;
    
    if (hostname.includes('twitter.com') || hostname.includes('x.com')) {
      return 'twitter';
    } else if (hostname.includes('youtube.com')) {
      return 'youtube';
    } else if (hostname.includes('instagram.com')) {
      return 'instagram';
    } else if (hostname.includes('tiktok.com')) {
      return 'tiktok';
    } else if (hostname.includes('twitch.tv')) {
      return 'twitch';
    }
    
    return 'unknown';
  }

  injectStyles() {
    if (document.getElementById('onchaintipjar-styles')) return;
    
    const styles = `
      .tipjar-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white !important;
        border: none;
        border-radius: 20px;
        padding: 6px 12px;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.2s ease;
        text-decoration: none !important;
        z-index: 10000;
        position: relative;
        margin: 0 4px;
        box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
      }
      
      .tipjar-button:hover {
        transform: translateY(-1px);
        box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
        background: linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%);
      }
      
      .tipjar-button:active {
        transform: translateY(0);
      }
      
      .tipjar-button-icon {
        margin-right: 4px;
        font-size: 14px;
      }
      
      .tipjar-floating-widget {
        position: fixed;
        top: 50%;
        right: 20px;
        transform: translateY(-50%);
        background: white;
        border-radius: 12px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        padding: 20px;
        z-index: 10001;
        width: 320px;
        border: 1px solid #e2e8f0;
      }
      
      .tipjar-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      
      .tipjar-modal {
        background: white;
        border-radius: 12px;
        padding: 24px;
        width: 90%;
        max-width: 480px;
        max-height: 80vh;
        overflow-y: auto;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
      }
      
      .tipjar-close {
        position: absolute;
        top: 12px;
        right: 12px;
        background: none;
        border: none;
        font-size: 20px;
        cursor: pointer;
        color: #64748b;
      }
      
      .tipjar-creator-info {
        display: flex;
        align-items: center;
        margin-bottom: 16px;
        padding: 12px;
        background: #f8fafc;
        border-radius: 8px;
      }
      
      .tipjar-creator-avatar {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        margin-right: 12px;
        background: #e2e8f0;
      }
      
      .tipjar-creator-name {
        font-weight: 600;
        color: #1e293b;
      }
      
      .tipjar-creator-handle {
        color: #64748b;
        font-size: 14px;
      }
      
      .tipjar-amount-selector {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 8px;
        margin: 16px 0;
      }
      
      .tipjar-amount-button {
        padding: 12px;
        border: 1px solid #e2e8f0;
        border-radius: 8px;
        background: white;
        cursor: pointer;
        text-align: center;
        font-weight: 500;
        transition: all 0.2s ease;
      }
      
      .tipjar-amount-button:hover {
        border-color: #667eea;
        background: #f1f5f9;
      }
      
      .tipjar-amount-button.selected {
        background: #667eea;
        color: white;
        border-color: #667eea;
      }
      
      .tipjar-tip-button {
        width: 100%;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        border-radius: 8px;
        padding: 12px 24px;
        font-size: 16px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.2s ease;
        margin-top: 16px;
      }
      
      .tipjar-tip-button:hover {
        transform: translateY(-1px);
        box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
      }
      
      .tipjar-tip-button:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        transform: none;
      }
      
      .tipjar-message-input {
        width: 100%;
        padding: 12px;
        border: 1px solid #e2e8f0;
        border-radius: 8px;
        resize: vertical;
        font-family: inherit;
        margin-top: 12px;
      }
      
      .tipjar-stats {
        display: flex;
        justify-content: space-between;
        margin-top: 12px;
        padding: 12px;
        background: #f8fafc;
        border-radius: 8px;
        font-size: 14px;
      }
      
      .tipjar-stat {
        text-align: center;
      }
      
      .tipjar-stat-value {
        font-weight: 600;
        color: #1e293b;
      }
      
      .tipjar-stat-label {
        color: #64748b;
        font-size: 12px;
      }
      
      /* Platform-specific adjustments */
      .tipjar-twitter-button {
        height: 32px;
        font-size: 13px;
      }
      
      .tipjar-youtube-button {
        height: 36px;
        font-size: 14px;
      }
      
      .tipjar-instagram-button {
        height: 30px;
        font-size: 12px;
      }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.id = 'onchaintipjar-styles';
    styleSheet.textContent = styles;
    document.head.appendChild(styleSheet);
  }

  setupObservers() {
    // Observe for dynamic content changes
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.addedNodes.length > 0) {
          setTimeout(() => this.injectTipButtons(), 500);
        }
      });
    });
    
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
    
    this.observers.push(observer);
  }

  injectTipButtons() {
    switch (this.platform) {
      case 'twitter':
        this.injectTwitterButtons();
        break;
      case 'youtube':
        this.injectYouTubeButtons();
        break;
      case 'instagram':
        this.injectInstagramButtons();
        break;
      case 'tiktok':
        this.injectTikTokButtons();
        break;
      case 'twitch':
        this.injectTwitchButtons();
        break;
    }
  }

  injectTwitterButtons() {
    // Twitter/X posts
    const tweets = document.querySelectorAll('[data-testid="tweet"]:not([data-tipjar-processed])');
    
    tweets.forEach((tweet) => {
      const actionBar = tweet.querySelector('[role="group"]');
      const userLink = tweet.querySelector('[data-testid="User-Name"] a');
      
      if (actionBar && userLink && !tweet.hasAttribute('data-tipjar-processed')) {
        const username = userLink.href.split('/').pop();
        const tweetId = this.extractTweetId(tweet);
        
        const tipButton = this.createTipButton('💰', 'Tip', () => {
          this.openTipModal({
            platform: 'twitter',
            username: `@${username}`,
            contentId: tweetId,
            contentUrl: `https://twitter.com/${username}/status/${tweetId}`
          });
        });
        
        tipButton.classList.add('tipjar-twitter-button');
        actionBar.appendChild(tipButton);
        tweet.setAttribute('data-tipjar-processed', 'true');
      }
    });
    
    // Profile pages
    const profileHeader = document.querySelector('[data-testid="UserProfileHeader_Items"]:not([data-tipjar-processed])');
    if (profileHeader) {
      const username = window.location.pathname.split('/')[1];
      
      const tipButton = this.createTipButton('💰', 'Tip Creator', () => {
        this.openTipModal({
          platform: 'twitter',
          username: `@${username}`,
          contentId: '',
          contentUrl: `https://twitter.com/${username}`
        });
      });
      
      tipButton.style.marginLeft = '12px';
      profileHeader.appendChild(tipButton);
      profileHeader.setAttribute('data-tipjar-processed', 'true');
    }
  }

  injectYouTubeButtons() {
    // Video pages
    const subscribeButton = document.querySelector('#subscribe-button:not([data-tipjar-processed])');
    if (subscribeButton) {
      const channelLink = document.querySelector('#owner-name a');
      const videoId = new URLSearchParams(window.location.search).get('v');
      
      if (channelLink) {
        const channelName = channelLink.textContent.trim();
        
        const tipButton = this.createTipButton('💰', 'Tip Creator', () => {
          this.openTipModal({
            platform: 'youtube',
            username: channelName,
            contentId: videoId || '',
            contentUrl: window.location.href
          });
        });
        
        tipButton.classList.add('tipjar-youtube-button');
        tipButton.style.marginLeft = '8px';
        subscribeButton.parentNode.insertBefore(tipButton, subscribeButton.nextSibling);
        subscribeButton.setAttribute('data-tipjar-processed', 'true');
      }
    }
    
    // Channel pages
    const channelHeader = document.querySelector('#channel-header-container:not([data-tipjar-processed])');
    if (channelHeader) {
      const channelName = document.querySelector('#channel-name')?.textContent?.trim();
      
      if (channelName) {
        const tipButton = this.createTipButton('💰', 'Tip Channel', () => {
          this.openTipModal({
            platform: 'youtube',
            username: channelName,
            contentId: '',
            contentUrl: window.location.href
          });
        });
        
        const subscribeContainer = channelHeader.querySelector('#subscribe-button');
        if (subscribeContainer) {
          tipButton.style.marginLeft = '12px';
          subscribeContainer.parentNode.insertBefore(tipButton, subscribeContainer.nextSibling);
        }
        
        channelHeader.setAttribute('data-tipjar-processed', 'true');
      }
    }
  }

  injectInstagramButtons() {
    // Posts
    const posts = document.querySelectorAll('article:not([data-tipjar-processed])');
    
    posts.forEach((post) => {
      const actionSection = post.querySelector('section[role="button"]')?.parentNode;
      const userLink = post.querySelector('header a');
      
      if (actionSection && userLink) {
        const username = userLink.href.split('/').filter(Boolean).pop();
        
        const tipButton = this.createTipButton('💰', 'Tip', () => {
          this.openTipModal({
            platform: 'instagram',
            username: `@${username}`,
            contentId: '',
            contentUrl: window.location.href
          });
        });
        
        tipButton.classList.add('tipjar-instagram-button');
        actionSection.appendChild(tipButton);
        post.setAttribute('data-tipjar-processed', 'true');
      }
    });
  }

  injectTikTokButtons() {
    // TikTok videos
    const videos = document.querySelectorAll('[data-e2e="video-feed-item"]:not([data-tipjar-processed])');
    
    videos.forEach((video) => {
      const actionBar = video.querySelector('[data-e2e="video-share-container"]');
      const userLink = video.querySelector('[data-e2e="video-author-uniqueid"]');
      
      if (actionBar && userLink) {
        const username = userLink.textContent.trim();
        
        const tipButton = this.createTipButton('💰', 'Tip', () => {
          this.openTipModal({
            platform: 'tiktok',
            username: `@${username}`,
            contentId: '',
            contentUrl: window.location.href
          });
        });
        
        actionBar.appendChild(tipButton);
        video.setAttribute('data-tipjar-processed', 'true');
      }
    });
  }

  injectTwitchButtons() {
    // Twitch channel pages
    const channelHeader = document.querySelector('[data-a-target="channel-header-right"]:not([data-tipjar-processed])');
    if (channelHeader) {
      const channelName = window.location.pathname.split('/')[1];
      
      const tipButton = this.createTipButton('💰', 'Tip Streamer', () => {
        this.openTipModal({
          platform: 'twitch',
          username: channelName,
          contentId: '',
          contentUrl: window.location.href
        });
      });
      
      tipButton.style.marginLeft = '8px';
      channelHeader.appendChild(tipButton);
      channelHeader.setAttribute('data-tipjar-processed', 'true');
    }
  }

  createTipButton(icon, text, onClick) {
    const button = document.createElement('button');
    button.className = 'tipjar-button';
    button.innerHTML = `<span class="tipjar-button-icon">${icon}</span>${text}`;
    button.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      onClick();
    });
    return button;
  }

  openTipModal(creatorData) {
    // Remove existing modal
    const existingModal = document.querySelector('.tipjar-overlay');
    if (existingModal) {
      existingModal.remove();
    }
    
    // Create modal
    const overlay = document.createElement('div');
    overlay.className = 'tipjar-overlay';
    
    const modal = document.createElement('div');
    modal.className = 'tipjar-modal';
    
    modal.innerHTML = `
      <button class="tipjar-close" onclick="this.closest('.tipjar-overlay').remove()">×</button>
      
      <div class="tipjar-creator-info">
        <div class="tipjar-creator-avatar"></div>
        <div>
          <div class="tipjar-creator-name">${creatorData.username}</div>
          <div class="tipjar-creator-handle">${creatorData.platform}</div>
        </div>
      </div>
      
      <h3 style="margin: 0 0 16px 0; color: #1e293b;">Send a Tip</h3>
      
      <div class="tipjar-amount-selector">
        <div class="tipjar-amount-button" data-amount="0.001">0.001 ETH<br><small>~$2</small></div>
        <div class="tipjar-amount-button" data-amount="0.005">0.005 ETH<br><small>~$10</small></div>
        <div class="tipjar-amount-button" data-amount="0.01">0.01 ETH<br><small>~$20</small></div>
        <div class="tipjar-amount-button" data-amount="0.02">0.02 ETH<br><small>~$40</small></div>
        <div class="tipjar-amount-button" data-amount="0.05">0.05 ETH<br><small>~$100</small></div>
        <div class="tipjar-amount-button" data-amount="custom">Custom</div>
      </div>
      
      <textarea class="tipjar-message-input" placeholder="Add a message (optional)" rows="3"></textarea>
      
      <div class="tipjar-stats">
        <div class="tipjar-stat">
          <div class="tipjar-stat-value">156</div>
          <div class="tipjar-stat-label">Tips Received</div>
        </div>
        <div class="tipjar-stat">
          <div class="tipjar-stat-value">2.34 ETH</div>
          <div class="tipjar-stat-label">Total Earned</div>
        </div>
        <div class="tipjar-stat">
          <div class="tipjar-stat-value">89%</div>
          <div class="tipjar-stat-label">Response Rate</div>
        </div>
      </div>
      
      <button class="tipjar-tip-button" onclick="window.open('${this.appUrl}?platform=${creatorData.platform}&username=${encodeURIComponent(creatorData.username)}&contentId=${creatorData.contentId || ''}', '_blank', 'width=480,height=720')">
        Connect Wallet & Tip
      </button>
      
      <div style="text-align: center; margin-top: 16px; font-size: 12px; color: #64748b;">
        Powered by <strong>OnchainTipJar</strong> • Secure Web3 Tipping
      </div>
    `;
    
    // Add amount selection logic
    modal.addEventListener('click', (e) => {
      if (e.target.classList.contains('tipjar-amount-button')) {
        modal.querySelectorAll('.tipjar-amount-button').forEach(btn => 
          btn.classList.remove('selected')
        );
        e.target.classList.add('selected');
      }
    });
    
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    
    // Close on overlay click
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.remove();
      }
    });
  }

  extractTweetId(tweetElement) {
    // Try to extract tweet ID from various possible sources
    const timeElement = tweetElement.querySelector('time');
    if (timeElement && timeElement.parentElement.href) {
      const match = timeElement.parentElement.href.match(/status\/(\d+)/);
      if (match) return match[1];
    }
    
    // Fallback: generate a unique identifier
    return Date.now().toString();
  }

  generateSessionId() {
    return 'ext_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  trackInstall() {
    // Track extension install for analytics
    localStorage.setItem('onchaintipjar_extension_installed', JSON.stringify({
      sessionId: this.analytics.sessionId,
      installTime: this.analytics.installTime,
      platform: this.platform,
      version: '1.0.0'
    }));
    
    console.log('📊 Extension installed on', this.platform);
  }

  trackButtonClick(creatorInfo) {
    // Track when tip button is clicked
    const clickData = {
      sessionId: this.analytics.sessionId,
      platform: this.platform,
      creator: creatorInfo.username,
      contentId: creatorInfo.contentId,
      timestamp: Date.now(),
      action: 'tip_button_click'
    };

    localStorage.setItem('onchaintipjar_last_click', JSON.stringify(clickData));
    console.log('📊 Tip button clicked:', clickData);
  }

  trackViralShare(shareData) {
    // Track social sharing for viral mechanics
    const viralData = {
      sessionId: this.analytics.sessionId,
      platform: this.platform,
      shareType: shareData.type,
      timestamp: Date.now(),
      action: 'viral_share'
    };

    // Send to analytics
    localStorage.setItem('onchaintipjar_viral_share', JSON.stringify(viralData));
    console.log('📊 Viral share tracked:', viralData);
  }
}

// Initialize the extension
if (typeof window !== 'undefined') {
  new OnchainTipJarExtension();
}
