"use client";

import { useState, useEffect } from "react";
import { Button } from "./DemoComponents";
import { Icon } from "./DemoComponents";
import { useAccount, useReadContract, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { parseEther, formatEther } from "viem";
import { CONTRACT_CONFIG, TIPJAR_ABI } from "../../lib/blockchainIntegration";

// Real contract integration

const PLATFORMS = [
  { id: "twitter", name: "Twitter/X", icon: "🐦" },
  { id: "youtube", name: "YouTube", icon: "📺" },
  { id: "instagram", name: "Instagram", icon: "📷" },
  { id: "tiktok", name: "TikTok", icon: "🎵" },
  { id: "twitch", name: "Twitch", icon: "🎮" }
];

export function CreatorDashboard() {
  const { address } = useAccount();
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [handles, setHandles] = useState<{ [key: string]: string }>({});
  const [isRegistering, setIsRegistering] = useState(false);
  const [isClaiming, setIsClaiming] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  // Mock contract address - replace with actual deployed contract
  const contractAddress = CONTRACT_CONFIG.address;

  const { writeContract: writeRegister, data: registerHash } = useWriteContract();
  const { writeContract: writeClaim, data: claimHash } = useWriteContract();
  
  const { isLoading: isRegisteringConfirming, isSuccess: isRegisterSuccess } = useWaitForTransactionReceipt({
    hash: registerHash,
  });

  const { isLoading: isClaimingConfirming, isSuccess: isClaimSuccess } = useWaitForTransactionReceipt({
    hash: claimHash,
  });

  // Mock creator data - replace with actual contract calls
  const [creatorData, setCreatorData] = useState({
    isRegistered: false,
    totalTipsReceived: "0",
    unclaimedTips: "0",
    platforms: [] as string[],
    registrationTime: 0
  });

  // Handle hydration
  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (address) {
      // Mock data - replace with actual contract read
      setCreatorData({
        isRegistered: false,
        totalTipsReceived: "0.05",
        unclaimedTips: "0.02",
        platforms: ["twitter", "youtube"],
        registrationTime: Date.now() / 1000 - 86400 // 1 day ago
      });
    }
  }, [address]);

  const handlePlatformToggle = (platformId: string) => {
    setSelectedPlatforms(prev => 
      prev.includes(platformId) 
        ? prev.filter(p => p !== platformId)
        : [...prev, platformId]
    );
  };

  const handleRegister = async () => {
    if (!address || selectedPlatforms.length === 0) return;

    const platformsArray = selectedPlatforms;
    const handlesArray = selectedPlatforms.map(p => handles[p] || "");

    if (handlesArray.some(h => !h)) {
      alert("Please fill in all handle fields");
      return;
    }

    setIsRegistering(true);
    try {
      writeRegister({
        address: contractAddress as `0x${string}`,
        abi: TIPJAR_ABI,
        functionName: "registerCreator",
        args: [platformsArray, handlesArray],
      });
    } catch (error) {
      console.error("Error registering creator:", error);
    } finally {
      setIsRegistering(false);
    }
  };

  const handleClaimTips = async () => {
    if (!address) return;

    setIsClaiming(true);
    try {
      writeClaim({
        address: contractAddress as `0x${string}`,
        abi: TIPJAR_ABI,
        functionName: "claimTips",
        args: [],
      });
    } catch (error) {
      console.error("Error claiming tips:", error);
    } finally {
      setIsClaiming(false);
    }
  };

  // Don't render until hydrated
  if (!isHydrated) {
    return <div className="space-y-6">Loading...</div>;
  }

  if (!address) {
    return (
      <div className="p-4 bg-[var(--app-gray)] rounded-lg text-center">
        <p className="text-sm text-[var(--ock-text-foreground-muted)]">
          Connect your wallet to access creator dashboard
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Creator Stats */}
      <div className="bg-white rounded-lg p-4 border border-[var(--app-gray)]">
        <h3 className="text-lg font-semibold mb-4">💰 Creator Stats</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-[var(--app-accent)]">
              {parseFloat(creatorData.totalTipsReceived).toFixed(3)}
            </div>
            <div className="text-sm text-[var(--ock-text-foreground-muted)]">
              Total Tips Received
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {parseFloat(creatorData.unclaimedTips).toFixed(3)}
            </div>
            <div className="text-sm text-[var(--ock-text-foreground-muted)]">
              Unclaimed Tips
            </div>
          </div>
        </div>
      </div>

      {/* Registration Section */}
      {!creatorData.isRegistered ? (
        <div className="bg-white rounded-lg p-4 border border-[var(--app-gray)]">
          <h3 className="text-lg font-semibold mb-4">📝 Register as Creator</h3>
          
          {/* Platform Selection */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-3">
              Select Platforms
            </label>
            <div className="grid grid-cols-3 gap-2">
              {PLATFORMS.map((platform) => (
                <button
                  key={platform.id}
                  onClick={() => handlePlatformToggle(platform.id)}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    selectedPlatforms.includes(platform.id)
                      ? "border-[var(--app-accent)] bg-[var(--app-accent)]/10"
                      : "border-[var(--app-gray)] hover:border-[var(--app-accent)]/50"
                  }`}
                >
                  <div className="text-2xl mb-1">{platform.icon}</div>
                  <div className="text-xs font-medium">{platform.name}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Handle Inputs */}
          {selectedPlatforms.length > 0 && (
            <div className="space-y-3">
              <label className="block text-sm font-medium">
                Enter Your Handles
              </label>
              {selectedPlatforms.map((platformId) => (
                <div key={platformId}>
                  <label className="block text-xs text-[var(--ock-text-foreground-muted)] mb-1">
                    {PLATFORMS.find(p => p.id === platformId)?.name} Handle
                  </label>
                  <input
                    type="text"
                    value={handles[platformId] || ""}
                    onChange={(e) => setHandles(prev => ({ ...prev, [platformId]: e.target.value }))}
                    placeholder={`@username`}
                    className="w-full px-3 py-2 border border-[var(--app-gray)] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[var(--app-accent)]"
                  />
                </div>
              ))}
            </div>
          )}

          <Button
            onClick={handleRegister}
            disabled={selectedPlatforms.length === 0 || isRegistering || isRegisteringConfirming}
            className="w-full mt-4 py-3 bg-[var(--app-accent)] text-white font-medium rounded-lg hover:bg-[var(--app-accent)]/90 disabled:opacity-50 disabled:cursor-not-allowed"
            icon={<Icon name="user-plus" size="sm" />}
          >
            {isRegistering || isRegisteringConfirming ? "Registering..." : "Register as Creator"}
          </Button>
        </div>
      ) : (
        /* Registered Creator Section */
        <div className="space-y-4">
          {/* Claim Tips */}
          {parseFloat(creatorData.unclaimedTips) > 0 && (
            <div className="bg-white rounded-lg p-4 border border-[var(--app-gray)]">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-semibold">Claim Your Tips</h3>
                  <p className="text-sm text-[var(--ock-text-foreground-muted)]">
                    {creatorData.unclaimedTips} ETH available to claim
                  </p>
                </div>
                <Button
                  onClick={handleClaimTips}
                  disabled={isClaiming || isClaimingConfirming}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50"
                  icon={<Icon name="download" size="sm" />}
                >
                  {isClaiming || isClaimingConfirming ? "Claiming..." : "Claim"}
                </Button>
              </div>
            </div>
          )}

          {/* Registered Platforms */}
          <div className="bg-white rounded-lg p-4 border border-[var(--app-gray)]">
            <h3 className="font-semibold mb-3">📱 Registered Platforms</h3>
            <div className="flex flex-wrap gap-2">
              {creatorData.platforms.map((platformId) => (
                <div
                  key={platformId}
                  className="flex items-center space-x-2 px-3 py-2 bg-[var(--app-gray)] rounded-lg"
                >
                  <span className="text-lg">
                    {PLATFORMS.find(p => p.id === platformId)?.icon}
                  </span>
                  <span className="text-sm font-medium">
                    {PLATFORMS.find(p => p.id === platformId)?.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Success Messages */}
      {isRegisterSuccess && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center space-x-2">
            <Icon name="check" size="sm" className="text-green-600" />
            <span className="text-green-800 font-medium">
              Successfully registered as creator!
            </span>
          </div>
        </div>
      )}

      {isClaimSuccess && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center space-x-2">
            <Icon name="check" size="sm" className="text-green-600" />
            <span className="text-green-800 font-medium">
              Tips claimed successfully!
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
