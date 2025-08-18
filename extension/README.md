# OnchainTipJar Browser Extension

The most advanced Web3 tipping browser extension. Tip any creator on any platform with crypto.

## Installation Instructions

### For Development:

1. **Open Chrome Extensions:**
   - Navigate to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top right)

2. **Load Extension:**
   - Click "Load unpacked"
   - Select the `onchaintipjar/extension` folder
   - The extension will appear in your browser

3. **Test on Supported Platforms:**
   - Visit Twitter/X, YouTube, Instagram, TikTok, or Twitch
   - Look for the 💰 tip buttons that appear on posts and profiles
   - Click the extension icon in your browser toolbar

### For Production:

1. **Zip the extension folder**
2. **Upload to Chrome Web Store**
3. **Submit for review**

## Features

### 🎯 **Universal Platform Support:**
- **Twitter/X** - Tip buttons on tweets and profiles
- **YouTube** - Tip buttons on videos and channels  
- **Instagram** - Tip buttons on posts and profiles
- **TikTok** - Tip buttons on videos and creators
- **Twitch** - Tip buttons on channels and streams

### 🚀 **Advanced Features:**
- **Smart Injection** - Automatically detects creators and content
- **Real-time Updates** - Dynamic content loading support
- **Analytics Tracking** - Tip click tracking and user stats
- **Secure Integration** - Opens OnchainTipJar app for secure transactions
- **Professional UI** - Clean, modern design that matches platform aesthetics

### 💎 **Technical Excellence:**
- **Manifest V3** - Latest Chrome extension standards
- **Content Scripts** - Non-intrusive platform integration
- **Service Worker** - Background processing and communication
- **Local Storage** - User analytics and preferences
- **Cross-Platform** - Works on all major social media sites

## File Structure

```
extension/
├── manifest.json          # Extension configuration
├── content.js            # Main injection script
├── background.js         # Service worker
├── popup.html           # Extension popup interface
├── popup.js             # Popup functionality
├── tipjar.css           # Injected styles
├── icons/               # Extension icons
└── README.md           # This file
```

## API Integration

The extension integrates with the OnchainTipJar web app:
- **App URL:** `http://localhost:3002` (development)
- **Production:** `https://onchaintipjar.com` (when deployed)

### Communication Flow:
1. User clicks tip button on any platform
2. Extension extracts creator and content information
3. Modal opens with tip interface
4. "Connect Wallet & Tip" opens OnchainTipJar app
5. User completes transaction in secure environment

## Platform Detection

The extension automatically detects and handles:

- **Twitter/X:** Posts, profiles, usernames, tweet IDs
- **YouTube:** Videos, channels, video IDs, channel names
- **Instagram:** Posts, profiles, usernames, post URLs
- **TikTok:** Videos, creators, usernames, video URLs  
- **Twitch:** Channels, streams, streamer names

## Security Features

- **Content Security Policy** - Prevents XSS attacks
- **Secure Communication** - All transactions via OnchainTipJar app
- **No Private Key Storage** - Extension never handles sensitive data
- **Permission Scoping** - Minimal required permissions
- **Sandbox Isolation** - Extension runs in isolated environment

## Analytics & Storage

The extension tracks (locally only):
- Tip button clicks
- Platform usage statistics  
- User engagement metrics
- Creator interaction data

All data stored locally using Chrome Storage API.

## Development

### Testing:
1. Load extension in Chrome
2. Visit supported platforms
3. Check console for debug messages
4. Test tip button injection and functionality

### Debugging:
- Open Developer Tools on any page
- Check Console for extension logs
- Use Chrome Extensions developer tools
- Test popup interface separately

## Version History

- **v1.0.0** - Initial release with full platform support

## Support

For issues or feature requests, visit the OnchainTipJar repository or app support.
