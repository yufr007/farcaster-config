/**
 * VIRAL ONBOARDING COMPONENT
 * Designed to maximize user conversion and viral spread
 * Optimized for Mini App adoption metrics
 */

"use client";

import { useState, useEffect } from "react";
import { Button } from "./DemoComponents";
import { useAccount } from "wagmi";

interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  action: string;
  reward: string;
  icon: string;
}

export function ViralOnboarding() {
  const { address, isConnected } = useAccount();
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const [showRewards, setShowRewards] = useState(false);

  const onboardingSteps: OnboardingStep[] = [
    {
      id: "welcome",
      title: "Welcome to OnchainTipJar! 🎉",
      description: "The first universal crypto tipping platform that works on ANY social media site",
      action: "Get Started",
      reward: "Unlock universal tipping",
      icon: "🚀"
    },
    {
      id: "connect",
      title: "Connect Your Wallet",
      description: "Connect to Base network to start sending and receiving tips instantly",
      action: "Connect Wallet",
      reward: "Ready to tip creators",
      icon: "🔗"
    },
    {
      id: "install",
      title: "Install Browser Extension",
      description: "Get tip buttons on Twitter, YouTube, Instagram, TikTok, and Twitch",
      action: "Install Extension",
      reward: "Tip ANY creator, ANYWHERE",
      icon: "🔌"
    },
    {
      id: "firstTip",
      title: "Send Your First Tip",
      description: "Try tipping a creator to see the magic happen",
      action: "Send Test Tip",
      reward: "Join the creator economy revolution",
      icon: "💰"
    },
    {
      id: "creator",
      title: "Become a Creator",
      description: "Register your social handles to receive tips",
      action: "Register as Creator",
      reward: "Start earning from your content",
      icon: "⭐"
    }
  ];

  useEffect(() => {
    setIsHydrated(true);
    
    // Check completed steps from localStorage
    const saved = localStorage.getItem('onchaintipjar-onboarding');
    if (saved) {
      setCompletedSteps(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    if (isConnected && !completedSteps.includes('connect')) {
      completeStep('connect');
    }
  }, [isConnected, completedSteps]);

  const completeStep = (stepId: string) => {
    if (!completedSteps.includes(stepId)) {
      const newCompleted = [...completedSteps, stepId];
      setCompletedSteps(newCompleted);
      localStorage.setItem('onchaintipjar-onboarding', JSON.stringify(newCompleted));
      
      // Show rewards animation
      setShowRewards(true);
      setTimeout(() => setShowRewards(false), 3000);
    }
  };

  const getCurrentStep = () => {
    for (let i = 0; i < onboardingSteps.length; i++) {
      if (!completedSteps.includes(onboardingSteps[i].id)) {
        return i;
      }
    }
    return onboardingSteps.length - 1;
  };

  const getProgress = () => {
    return (completedSteps.length / onboardingSteps.length) * 100;
  };

  const isStepCompleted = (stepId: string) => {
    return completedSteps.includes(stepId);
  };

  const handleStepAction = (step: OnboardingStep) => {
    switch (step.id) {
      case 'welcome':
        completeStep('welcome');
        setCurrentStep(1);
        break;
      case 'connect':
        // Wallet connection handled by wagmi
        break;
      case 'install':
        // Open extension download
        window.open('https://github.com/your-username/onchaintipjar/releases', '_blank');
        completeStep('install');
        break;
      case 'firstTip':
        // Navigate to tip page
        completeStep('firstTip');
        break;
      case 'creator':
        // Navigate to creator registration
        completeStep('creator');
        break;
    }
  };

  const isAllCompleted = completedSteps.length === onboardingSteps.length;

  if (!isHydrated) {
    return <div className="loading">Loading onboarding...</div>;
  }

  // Don't show if all steps completed
  if (isAllCompleted) {
    return null;
  }

  const currentStepData = onboardingSteps[getCurrentStep()];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-6 max-w-md w-full mx-4 shadow-2xl">
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Progress</span>
            <span>{completedSteps.length}/{onboardingSteps.length}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${getProgress()}%` }}
            ></div>
          </div>
        </div>

        {/* Current Step */}
        <div className="text-center mb-6">
          <div className="text-4xl mb-3">{currentStepData.icon}</div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">
            {currentStepData.title}
          </h2>
          <p className="text-gray-600 mb-4">
            {currentStepData.description}
          </p>
          
          {/* Reward Preview */}
          <div className="bg-gradient-to-r from-green-50 to-blue-50 p-3 rounded-lg mb-4">
            <div className="text-sm text-green-700 font-medium">
              🎁 Reward: {currentStepData.reward}
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="mb-4">
          <Button
            onClick={() => handleStepAction(currentStepData)}
            className="w-full btn btn-primary text-lg py-3"
            disabled={isStepCompleted(currentStepData.id)}
          >
            {isStepCompleted(currentStepData.id) ? '✅ Completed' : currentStepData.action}
          </Button>
        </div>

        {/* Steps Overview */}
        <div className="space-y-2">
          {onboardingSteps.map((step, index) => (
            <div 
              key={step.id}
              className={`flex items-center space-x-3 p-2 rounded-lg transition-all ${
                isStepCompleted(step.id) 
                  ? 'bg-green-50 text-green-700' 
                  : index === getCurrentStep()
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-gray-400'
              }`}
            >
              <div className="text-lg">{step.icon}</div>
              <div className="flex-1 text-sm font-medium">{step.title}</div>
              <div className="text-lg">
                {isStepCompleted(step.id) ? '✅' : index === getCurrentStep() ? '👈' : '⭕'}
              </div>
            </div>
          ))}
        </div>

        {/* Skip Option */}
        <div className="mt-4 text-center">
          <button
            onClick={() => setCompletedSteps(onboardingSteps.map(s => s.id))}
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            Skip onboarding
          </button>
        </div>

        {/* Rewards Animation */}
        {showRewards && (
          <div className="fixed inset-0 pointer-events-none flex items-center justify-center z-60">
            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-6 py-3 rounded-full shadow-lg animate-bounce">
              🎉 Step Completed! 🎉
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
