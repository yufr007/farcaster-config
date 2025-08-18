/**
 * OnchainTipJar Browser Extension - Background Service Worker
 * Handles extension lifecycle and communication
 */

// Extension installation
chrome.runtime.onInstalled.addListener((details) => {
  console.log('🎯 OnchainTipJar Extension installed:', details.reason);
  
  if (details.reason === 'install') {
    // Open welcome page
    chrome.tabs.create({
      url: 'http://localhost:3002?welcome=extension'
    });
  }
});

// Handle extension icon click
chrome.action.onClicked.addListener((tab) => {
  // Open OnchainTipJar app in new tab
  chrome.tabs.create({
    url: 'http://localhost:3002'
  });
});

// Handle messages from content scripts
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('📨 Background received message:', request);
  
  switch (request.action) {
    case 'getTipData':
      // Fetch tip data for creator
      handleGetTipData(request.data)
        .then(response => sendResponse(response))
        .catch(error => sendResponse({ error: error.message }));
      return true; // Will respond asynchronously
      
    case 'trackTipClick':
      // Track tip button clicks for analytics
      trackTipClick(request.data);
      sendResponse({ success: true });
      break;
      
    case 'updateBadge':
      // Update extension badge with tip count
      updateBadge(request.data);
      sendResponse({ success: true });
      break;
      
    default:
      sendResponse({ error: 'Unknown action' });
  }
});

// Handle tab updates to refresh content scripts
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url) {
    const supportedSites = [
      'twitter.com', 'x.com', 'youtube.com', 'instagram.com', 
      'tiktok.com', 'twitch.tv'
    ];
    
    const isSupportedSite = supportedSites.some(site => 
      tab.url.includes(site)
    );
    
    if (isSupportedSite) {
      // Inject content script if not already injected
      chrome.scripting.executeScript({
        target: { tabId: tabId },
        function: checkTipJarInjection
      });
    }
  }
});

// Helper function to check if content script is already injected
function checkTipJarInjection() {
  if (!window.onchainTipJarInjected) {
    window.onchainTipJarInjected = true;
    console.log('🎯 OnchainTipJar content script reinjected');
  }
}

// Get tip data for a creator
async function handleGetTipData(data) {
  try {
    // In a real implementation, this would fetch from your API
    const mockData = {
      creator: data.username,
      platform: data.platform,
      totalTips: Math.floor(Math.random() * 500) + 50,
      totalEarned: (Math.random() * 10).toFixed(3),
      responseRate: Math.floor(Math.random() * 40) + 60,
      recentTips: [
        { amount: '0.01', message: 'Love your content!', time: '2 hours ago' },
        { amount: '0.005', message: 'Keep it up! 🚀', time: '1 day ago' },
        { amount: '0.02', message: 'Amazing work', time: '3 days ago' }
      ]
    };
    
    return { success: true, data: mockData };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// Track tip button clicks for analytics
function trackTipClick(data) {
  // Store analytics data
  chrome.storage.local.get(['tipClicks'], (result) => {
    const tipClicks = result.tipClicks || [];
    tipClicks.push({
      ...data,
      timestamp: Date.now(),
      url: data.url
    });
    
    // Keep only last 1000 clicks
    if (tipClicks.length > 1000) {
      tipClicks.splice(0, tipClicks.length - 1000);
    }
    
    chrome.storage.local.set({ tipClicks });
  });
}

// Update extension badge
function updateBadge(data) {
  if (data.count > 0) {
    chrome.action.setBadgeText({
      text: data.count.toString()
    });
    chrome.action.setBadgeBackgroundColor({
      color: '#667eea'
    });
  } else {
    chrome.action.setBadgeText({ text: '' });
  }
}

// Periodic cleanup of stored data
setInterval(() => {
  chrome.storage.local.get(['tipClicks'], (result) => {
    if (result.tipClicks) {
      const oneWeekAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);
      const recentClicks = result.tipClicks.filter(
        click => click.timestamp > oneWeekAgo
      );
      chrome.storage.local.set({ tipClicks: recentClicks });
    }
  });
}, 24 * 60 * 60 * 1000); // Daily cleanup
