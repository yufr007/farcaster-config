/**
 * OnchainTipJar Browser Extension - Popup Script
 * Handles popup interactions and displays user stats
 */

class PopupController {
  constructor() {
    this.appUrl = 'http://localhost:3002';
    this.init();
  }

  async init() {
    await this.loadUserStats();
    this.setupEventListeners();
    this.updatePlatformStatus();
  }

  async loadUserStats() {
    try {
      // Load stats from storage
      const result = await chrome.storage.local.get(['tipStats', 'tipClicks']);
      
      const tipStats = result.tipStats || {
        totalTips: 0,
        totalAmount: '0.000',
        lastTipDate: null
      };
      
      const tipClicks = result.tipClicks || [];
      
      // Update UI
      document.getElementById('tip-count').textContent = tipStats.totalTips;
      document.getElementById('total-tipped').textContent = `${tipStats.totalAmount} ETH`;
      
      // Update with recent click data
      const recentClicks = tipClicks.filter(click => 
        click.timestamp > Date.now() - (7 * 24 * 60 * 60 * 1000)
      );
      
      if (recentClicks.length > 0) {
        document.getElementById('tip-count').textContent = recentClicks.length;
      }
      
    } catch (error) {
      console.error('Failed to load user stats:', error);
    }
  }

  setupEventListeners() {
    // Open main app
    document.getElementById('open-app').addEventListener('click', () => {
      chrome.tabs.create({ url: this.appUrl });
      window.close();
    });
    
    // View tip history
    document.getElementById('view-history').addEventListener('click', () => {
      chrome.tabs.create({ url: `${this.appUrl}?tab=history` });
      window.close();
    });
    
    // Platform icons - open respective platforms
    const platformIcons = document.querySelectorAll('.platform-icon');
    platformIcons.forEach((icon, index) => {
      const platforms = [
        'https://twitter.com',
        'https://youtube.com',
        'https://instagram.com',
        'https://tiktok.com',
        'https://twitch.tv'
      ];
      
      icon.addEventListener('click', () => {
        chrome.tabs.create({ url: platforms[index] });
        window.close();
      });
      
      icon.style.cursor = 'pointer';
    });
  }

  async updatePlatformStatus() {
    try {
      // Check which platforms are currently open
      const tabs = await chrome.tabs.query({});
      const supportedPlatforms = [
        'twitter.com', 'x.com', 'youtube.com', 
        'instagram.com', 'tiktok.com', 'twitch.tv'
      ];
      
      const activePlatforms = tabs.filter(tab => 
        supportedPlatforms.some(platform => 
          tab.url && tab.url.includes(platform)
        )
      );
      
      if (activePlatforms.length > 0) {
        // Show active status
        const statusIndicator = document.querySelector('.status-indicator');
        statusIndicator.style.background = '#10b981';
        statusIndicator.title = `Active on ${activePlatforms.length} platform(s)`;
      }
      
    } catch (error) {
      console.error('Failed to update platform status:', error);
    }
  }

  // Animate stats when updated
  animateStatUpdate(elementId, newValue) {
    const element = document.getElementById(elementId);
    element.style.transform = 'scale(1.1)';
    element.style.transition = 'transform 0.2s ease';
    
    setTimeout(() => {
      element.textContent = newValue;
      element.style.transform = 'scale(1)';
    }, 100);
  }
}

// Initialize popup when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new PopupController();
});

// Listen for storage changes to update stats in real-time
chrome.storage.onChanged.addListener((changes, namespace) => {
  if (namespace === 'local' && changes.tipStats) {
    const newStats = changes.tipStats.newValue;
    if (newStats) {
      const popup = new PopupController();
      popup.animateStatUpdate('tip-count', newStats.totalTips);
      popup.animateStatUpdate('total-tipped', `${newStats.totalAmount} ETH`);
    }
  }
});
