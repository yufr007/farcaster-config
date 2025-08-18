"use client";

import { useState, useEffect } from "react";
import {
  useMiniKit,
  useAddFrame,
  useOpenUrl,
} from "@coinbase/onchainkit/minikit";
import {
  Name,
  Identity,
  Address,
  Avatar,
  EthBalance,
} from "@coinbase/onchainkit/identity";
import {
  ConnectWallet,
  Wallet,
  WalletDropdown,
  WalletDropdownDisconnect,
} from "@coinbase/onchainkit/wallet";
import { Button } from "./components/DemoComponents";
import { Icon } from "./components/DemoComponents";
import { TipCreator } from "./components/TipCreator";
import { CreatorDashboard } from "./components/CreatorDashboard";
import { TipHistory } from "./components/TipHistory";
import { LeaderboardsHub } from "./components/LeaderboardsHub";
import { AdvancedTipping } from "./components/AdvancedTipping";
import { AIDiscovery } from "./components/AIDiscovery";
import { LoyaltyRewards } from "./components/LoyaltyRewards";
import { BaseAccountIntegration } from "./components/BaseAccountIntegration";
import { MonetizationDashboard } from "./components/MonetizationDashboard";
import { BaseServicesHub } from "./components/BaseServicesHub";
import { ViralOnboarding } from "./components/ViralOnboarding";
import { SocialDiscovery } from "./components/SocialDiscovery";
import { CompetitionOptimized } from "./components/CompetitionOptimized";

export default function OnchainTipJar() {
  const { setFrameReady, isFrameReady, context } = useMiniKit();
  const [frameAdded, setFrameAdded] = useState(false);
  const [activeTab, setActiveTab] = useState("discover");
  
  // Handle URL parameters from extension
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const tab = urlParams.get('tab');
    const platform = urlParams.get('platform');
    const username = urlParams.get('username');
    const contentId = urlParams.get('contentId');
    
    if (tab) {
      setActiveTab(tab);
    }
    
    // If extension data is provided, pre-fill tip form
    if (platform && username) {
      // Store in sessionStorage for TipCreator component
      sessionStorage.setItem('extensionTipData', JSON.stringify({
        platform,
        username,
        contentId: contentId || ''
      }));
    }
  }, []);
  const [isHydrated, setIsHydrated] = useState(false);

  const addFrame = useAddFrame();
  const openUrl = useOpenUrl();

  // Handle hydration mismatch with browser extensions
  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady();
    }
  }, [setFrameReady, isFrameReady]);

  const handleAddFrame = async () => {
    const frameAdded = await addFrame();
    setFrameAdded(Boolean(frameAdded));
  };

  const saveFrameButton = () => {
    if (context && !context.client.added) {
      return (
        <Button
          variant="ghost"
          size="sm"
          onClick={handleAddFrame}
          className="btn btn-ghost"
          icon={<Icon name="plus" size="sm" />}
        >
          Save Frame
        </Button>
      );
    }

    if (frameAdded) {
      return (
        <div className="flex items-center space-x-1 text-sm font-medium text-[var(--success)]">
          <Icon name="check" size="sm" className="text-[var(--success)]" />
          <span>Saved</span>
        </div>
      );
    }

    return null;
  };

  // Don't render until hydrated to prevent mismatch
  if (!isHydrated) {
    return (
      <div className="mini-app">
        <div className="container">
          <div className="text-center py-8">
            <div className="loading mx-auto mb-4"></div>
            <h1 className="text-xl font-semibold text-[var(--text-primary)] mb-2">OnchainTipJar</h1>
            <p className="text-sm text-[var(--text-secondary)]">Loading...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mini-app">
      <div className="container">
        {/* Header */}
        <header className="header">
          <div className="flex items-center space-x-3">
            <Wallet className="z-10">
              <ConnectWallet>
                <Name className="text-inherit" />
              </ConnectWallet>
              <WalletDropdown>
                <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
                  <Avatar />
                  <Name />
                  <Address />
                  <EthBalance />
                </Identity>
                <WalletDropdownDisconnect />
              </WalletDropdown>
            </Wallet>
          </div>
          <div>{saveFrameButton()}</div>
        </header>

        {/* Hero Section */}
        <section className="section text-center">
          <div className="mb-6">
            <div className="w-16 h-16 bg-[var(--primary)] rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">💰</span>
            </div>
            <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
              OnchainTipJar
            </h1>
            <p className="text-[var(--text-secondary)] max-w-sm mx-auto">
              Tip any creator, anywhere on the internet with secure crypto payments
            </p>
          </div>
        </section>

        {/* Navigation Tabs */}
        <section className="section">
          <div className="card p-2">
            <div className="grid grid-cols-3 gap-1">
              <button
                onClick={() => setActiveTab("discover")}
                className={`nav-tab ${
                  activeTab === "discover" ? "active" : ""
                }`}
              >
                🌟 Discover
              </button>
              <button
                onClick={() => setActiveTab("tip")}
                className={`nav-tab ${
                  activeTab === "tip" ? "active" : ""
                }`}
              >
                💸 Tip
              </button>
              <button
                onClick={() => setActiveTab("advanced")}
                className={`nav-tab ${
                  activeTab === "advanced" ? "active" : ""
                }`}
              >
                🚀 Advanced
              </button>
            </div>
            <div className="grid grid-cols-3 gap-1 mt-2">
              <button
                onClick={() => setActiveTab("leaderboards")}
                className={`nav-tab ${
                  activeTab === "leaderboards" ? "active" : ""
                }`}
              >
                🏆 Rankings
              </button>
              <button
                onClick={() => setActiveTab("loyalty")}
                className={`nav-tab ${
                  activeTab === "loyalty" ? "active" : ""
                }`}
              >
                👑 Loyalty
              </button>
              <button
                onClick={() => setActiveTab("base")}
                className={`nav-tab ${
                  activeTab === "base" ? "active" : ""
                }`}
              >
                🔵 Base Account
              </button>
            </div>
            <div className="grid grid-cols-4 gap-1 mt-2">
              <button
                onClick={() => setActiveTab("competition")}
                className={`nav-tab ${
                  activeTab === "competition" ? "active" : ""
                }`}
              >
                🏆 Metrics
              </button>
              <button
                onClick={() => setActiveTab("monetization")}
                className={`nav-tab ${
                  activeTab === "monetization" ? "active" : ""
                }`}
              >
                💰 Revenue
              </button>
              <button
                onClick={() => setActiveTab("dashboard")}
                className={`nav-tab ${
                  activeTab === "dashboard" ? "active" : ""
                }`}
              >
                📊 Dashboard
              </button>
              <button
                onClick={() => setActiveTab("history")}
                className={`nav-tab ${
                  activeTab === "history" ? "active" : ""
                }`}
              >
                📜 History
              </button>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <main className="section">
          <div className="animate-fade-in">
            {activeTab === "discover" && <SocialDiscovery />}
            {activeTab === "tip" && <TipCreator />}
            {activeTab === "advanced" && <AdvancedTipping />}
            {activeTab === "ai" && <AIDiscovery />}
            {activeTab === "leaderboards" && <LeaderboardsHub />}
            {activeTab === "loyalty" && <LoyaltyRewards />}
            {activeTab === "base" && <BaseAccountIntegration />}
            {activeTab === "competition" && <CompetitionOptimized />}
            {activeTab === "monetization" && <MonetizationDashboard />}
            {activeTab === "services" && <BaseServicesHub />}
            {activeTab === "dashboard" && <CreatorDashboard />}
            {activeTab === "history" && <TipHistory />}
          </div>
        </main>

        {/* Viral Onboarding Overlay */}
        <ViralOnboarding />

        {/* Footer */}
        <footer className="footer">
          <Button
            variant="ghost"
            size="sm"
            className="btn btn-ghost btn-sm"
            onClick={() => openUrl("https://base.org/builders/minikit")}
          >
            Built on Base with MiniKit
          </Button>
        </footer>
      </div>
    </div>
  );
}


