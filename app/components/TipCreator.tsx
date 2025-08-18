"use client";

import { useState, useEffect } from "react";
import { Button } from "./DemoComponents";
import { Icon } from "./DemoComponents";
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { parseEther } from "viem";
import { CONTRACT_CONFIG, TIPJAR_ABI } from "../../lib/blockchainIntegration";
import { trackTipSent, trackPageView } from "../../lib/analyticsTracking";

const PLATFORMS = [
  { id: "twitter", name: "Twitter/X", icon: "🐦" },
  { id: "youtube", name: "YouTube", icon: "📺" },
  { id: "instagram", name: "Instagram", icon: "📷" },
  { id: "tiktok", name: "TikTok", icon: "🎵" },
  { id: "twitch", name: "Twitch", icon: "🎮" }
];

export function TipCreator() {
  const { address } = useAccount();
  const [selectedPlatform, setSelectedPlatform] = useState("twitter");
  const [creatorHandle, setCreatorHandle] = useState("");
  const [tipAmount, setTipAmount] = useState("0.001");
  const [message, setMessage] = useState("");
  const [contentId, setContentId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  const { writeContract, data: hash } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  // Handle hydration
  useEffect(() => {
    setIsHydrated(true);
    trackPageView('tip_creator');
    
    // Check for extension data
    const extensionData = sessionStorage.getItem('extensionTipData');
    if (extensionData) {
      try {
        const data = JSON.parse(extensionData);
        setSelectedPlatform(data.platform);
        setCreatorHandle(data.username);
        setContentId(data.contentId || '');
        
        // Clear the data after using it
        sessionStorage.removeItem('extensionTipData');
      } catch (error) {
        console.error('Failed to parse extension data:', error);
      }
    }
  }, []);

  const handleTip = async () => {
    if (!address || !creatorHandle || !tipAmount) return;

    setIsLoading(true);
    try {
      // Mock contract address - replace with actual deployed contract
      const contractAddress = CONTRACT_CONFIG.address;
      
      writeContract({
        address: contractAddress as `0x${string}`,
        abi: TIPJAR_ABI,
        functionName: "sendTip",
        args: [selectedPlatform, creatorHandle, contentId, message],
        value: parseEther(tipAmount),
      });
      
      // Track the tip for analytics
      trackTipSent(tipAmount, creatorHandle, selectedPlatform);
    } catch (error) {
      console.error("Error sending tip:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const quickAmounts = ["0.001", "0.005", "0.01", "0.05"];

  // Don't render until hydrated
  if (!isHydrated) {
    return <div className="space-y-6">Loading...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Platform Selection */}
      <section className="section">
        <h2 className="section-title">Select Platform</h2>
        <div className="platform-grid">
          {PLATFORMS.map((platform) => (
            <button
              key={platform.id}
              onClick={() => setSelectedPlatform(platform.id)}
              className={`platform-item ${
                selectedPlatform === platform.id ? "active" : ""
              }`}
            >
              <div className="platform-icon">{platform.icon}</div>
              <div className="platform-name">{platform.name}</div>
            </button>
          ))}
        </div>
      </section>

      {/* Creator Handle */}
      <section className="section">
        <h2 className="section-title">Creator Handle</h2>
        <input
          type="text"
          value={creatorHandle}
          onChange={(e) => setCreatorHandle(e.target.value)}
          placeholder={`@username (${PLATFORMS.find(p => p.id === selectedPlatform)?.name})`}
          className="input"
        />
      </section>

      {/* Content ID (Optional) */}
      <section className="section">
        <h2 className="section-title">Content ID (Optional)</h2>
        <input
          type="text"
          value={contentId}
          onChange={(e) => setContentId(e.target.value)}
          placeholder="Post/video ID for specific content"
          className="input"
        />
      </section>

      {/* Tip Amount */}
      <section className="section">
        <h2 className="section-title">Tip Amount (ETH)</h2>
        <div className="space-y-4">
          <input
            type="number"
            value={tipAmount}
            onChange={(e) => setTipAmount(e.target.value)}
            step="0.001"
            min="0.001"
            className="input"
          />
          <div className="amount-grid">
            {quickAmounts.map((amount) => (
              <button
                key={amount}
                onClick={() => setTipAmount(amount)}
                className={`amount-button ${
                  tipAmount === amount ? "active" : ""
                }`}
              >
                {amount} ETH
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Message */}
      <section className="section">
        <h2 className="section-title">Message (Optional)</h2>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Leave a message with your tip..."
          rows={3}
          className="input resize-none"
        />
      </section>

      {/* Tip Button */}
      <section className="section">
        <Button
          onClick={handleTip}
          disabled={!address || !creatorHandle || isLoading || isConfirming}
          className="btn btn-primary btn-lg w-full disabled:opacity-50 disabled:cursor-not-allowed"
          icon={<Icon name="send" size="lg" />}
        >
          {isLoading || isConfirming ? (
            <span className="flex items-center">
              <div className="loading mr-2"></div>
              Processing...
            </span>
          ) : (
            `Tip ${tipAmount} ETH`
          )}
        </Button>
      </section>

      {/* Success Message */}
      {isSuccess && (
        <section className="section">
          <div className="status-success">
            <div className="flex items-center space-x-3">
              <div className="text-2xl">✅</div>
              <div>
                <div className="font-semibold">Tip sent successfully!</div>
                <p className="text-sm opacity-80 mt-1">
                  Transaction hash: {hash?.slice(0, 10)}...
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Connect Wallet Prompt */}
      {!address && (
        <section className="section">
          <div className="card p-6 text-center">
            <div className="text-4xl mb-4">🔗</div>
            <h3 className="font-semibold text-[var(--text-primary)] mb-2">
              Connect Your Wallet
            </h3>
            <p className="text-[var(--text-secondary)]">
              Connect your wallet to start tipping creators
            </p>
            <p className="text-sm text-[var(--text-tertiary)] mt-2">
              Your wallet connection will appear in the header above
            </p>
          </div>
        </section>
      )}

      {/* Info Section */}
      <section className="section">
        <div className="card p-4 text-center">
          <div className="text-2xl mb-2">💡</div>
          <p className="text-sm text-[var(--text-secondary)]">
            Every tip supports creators directly on the blockchain
          </p>
        </div>
      </section>
    </div>
  );
}
