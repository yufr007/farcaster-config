/**
 * BASE SERVICES HUB INTEGRATION
 * Showcase strategic partnerships and cost savings
 * Professional ecosystem integrations for competitive advantage
 */

"use client";

import { useState, useEffect } from "react";
import { BaseServicesEngine } from "../../lib/baseServicesIntegration";
import { Button } from "./DemoComponents";

export function BaseServicesHub() {
  const [isHydrated, setIsHydrated] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'services' | 'roadmap' | 'actions'>('overview');

  const priorityServices = BaseServicesEngine.PRIORITY_SERVICES;
  const secondaryServices = BaseServicesEngine.SECONDARY_SERVICES;
  const securityServices = BaseServicesEngine.SECURITY_SERVICES;
  const roadmap = BaseServicesEngine.getImplementationRoadmap();
  const partnerships = BaseServicesEngine.getPartnershipOpportunities();
  const advantages = BaseServicesEngine.getCompetitiveAdvantages();
  const actionItems = BaseServicesEngine.getActionItems();
  const totalSavings = BaseServicesEngine.calculateTotalSavings();

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getPriorityColor = (priority: 'high' | 'medium' | 'low') => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (!isHydrated) {
    return <div className="loading">Loading Base Services...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
          🏗️ Base Services Hub Integration
        </h1>
        <p className="text-[var(--text-secondary)]">
          Strategic partnerships and ecosystem advantages for OnchainTipJar
        </p>
      </div>

      {/* Navigation */}
      <div className="card p-2">
        <div className="grid grid-cols-4 gap-1">
          {(['overview', 'services', 'roadmap', 'actions'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`nav-tab ${activeTab === tab ? 'active' : ''}`}
            >
              {tab === 'overview' ? '📊 Overview' :
               tab === 'services' ? '🛠️ Services' :
               tab === 'roadmap' ? '🗺️ Roadmap' : '⚡ Actions'}
            </button>
          ))}
        </div>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="card p-4 text-center">
              <div className="text-2xl font-bold text-green-600">
                {formatCurrency(totalSavings)}
              </div>
              <div className="text-sm text-gray-600">Total Savings</div>
            </div>
            <div className="card p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">
                {priorityServices.length + secondaryServices.length + securityServices.length}
              </div>
              <div className="text-sm text-gray-600">Available Services</div>
            </div>
            <div className="card p-4 text-center">
              <div className="text-2xl font-bold text-purple-600">
                {priorityServices.length}
              </div>
              <div className="text-sm text-gray-600">High Priority</div>
            </div>
            <div className="card p-4 text-center">
              <div className="text-2xl font-bold text-orange-600">
                10 weeks
              </div>
              <div className="text-sm text-gray-600">Full Integration</div>
            </div>
          </div>

          {/* Competitive Advantages */}
          <div className="card p-6">
            <h2 className="section-title">🏆 Competitive Advantages</h2>
            <div className="grid gap-4">
              {advantages.map((advantage, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="text-lg">✅</div>
                  <div>
                    <div className="font-semibold text-green-600">{advantage.advantage}</div>
                    <div className="text-sm text-gray-600">{advantage.description}</div>
                    <div className="text-xs text-blue-600 mt-1">Impact: {advantage.impact}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Partnership Opportunities */}
          <div className="card p-6">
            <h2 className="section-title">🤝 Strategic Partnerships</h2>
            <div className="space-y-4">
              {partnerships.map((partnership, index) => (
                <div key={index} className="card p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{partnership.partner}</h3>
                      <p className="text-sm text-gray-600 mb-2">{partnership.opportunity}</p>
                      {'requirements' in partnership && (
                        <div className="text-xs text-gray-500">
                          Requirements: {partnership.requirements}
                        </div>
                      )}
                    </div>
                    <div className="text-right">
                      {'revenueShare' in partnership && (
                        <div className="text-green-600 font-medium">
                          {partnership.revenueShare}
                        </div>
                      )}
                      {'potentialGrant' in partnership && (
                        <div className="text-purple-600 font-bold">
                          {formatCurrency(partnership.potentialGrant)}
                        </div>
                      )}
                      {'projectedMonthly' in partnership && (
                        <div className="text-blue-600 font-medium">
                          {formatCurrency(partnership.projectedMonthly)}/month
                        </div>
                      )}
                      {'projectedUsers' in partnership && (
                        <div className="text-orange-600 font-medium">
                          +{partnership.projectedUsers.toLocaleString()} users
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Services Tab */}
      {activeTab === 'services' && (
        <div className="space-y-6">
          {/* High Priority Services */}
          <div className="card p-6">
            <h2 className="section-title">🔥 High Priority Services</h2>
            <div className="space-y-4">
              {priorityServices.map((service, index) => (
                <div key={index} className="card p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="font-semibold">{service.name}</h3>
                        <span className={`badge text-xs ${getPriorityColor(service.integrationPriority)}`}>
                          {service.integrationPriority}
                        </span>
                        <span className="badge badge-secondary text-xs">
                          {service.category}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{service.description}</p>
                      <div className="text-sm text-green-600 font-medium mb-1">
                        💰 {service.discount}
                      </div>
                      <div className="text-xs text-gray-500">
                        Value: {service.value}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-green-600">
                        {formatCurrency(service.estimatedSavings)}
                      </div>
                      <div className="text-sm text-gray-600">savings</div>
                      <div className="text-xs text-blue-600 mt-1">
                        {service.implementationWeeks}w to implement
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Security Services */}
          <div className="card p-6">
            <h2 className="section-title">🔒 Security & Audit Services</h2>
            <div className="space-y-4">
              {securityServices.map((service, index) => (
                <div key={index} className="card p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="font-semibold">{service.name}</h3>
                        <span className="badge bg-red-100 text-red-800 text-xs">Security</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{service.description}</p>
                      <div className="text-sm text-green-600 font-medium">
                        🛡️ {service.discount}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-green-600">
                        {formatCurrency(service.estimatedSavings)}
                      </div>
                      <div className="text-sm text-gray-600">savings</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Secondary Services */}
          <div className="card p-6">
            <h2 className="section-title">⚙️ Supporting Services</h2>
            <div className="space-y-4">
              {secondaryServices.map((service, index) => (
                <div key={index} className="card p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="font-semibold">{service.name}</h3>
                        <span className={`badge text-xs ${getPriorityColor(service.integrationPriority)}`}>
                          {service.integrationPriority}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-1">{service.description}</p>
                      <div className="text-sm text-green-600 font-medium">
                        💼 {service.discount}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-green-600">
                        {formatCurrency(service.estimatedSavings)}
                      </div>
                      <div className="text-sm text-gray-600">value</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Roadmap Tab */}
      {activeTab === 'roadmap' && (
        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="section-title">🗺️ Implementation Roadmap</h2>
            <div className="space-y-6">
              {roadmap.map((phase, index) => (
                <div key={index} className="relative">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{phase.phase}</h3>
                      <div className="grid grid-cols-3 gap-4 mt-2 mb-3">
                        <div>
                          <div className="text-sm font-medium text-green-600">
                            {formatCurrency(phase.totalSavings)}
                          </div>
                          <div className="text-xs text-gray-600">Total Savings</div>
                        </div>
                        <div>
                          <div className="text-sm font-medium text-blue-600">{phase.timeToValue}</div>
                          <div className="text-xs text-gray-600">Time to Value</div>
                        </div>
                        <div>
                          <div className="text-sm font-medium text-purple-600">{phase.services.length} Services</div>
                          <div className="text-xs text-gray-600">Integration</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 gap-2">
                        {phase.services.map((service, serviceIndex) => (
                          <div key={serviceIndex} className="text-sm bg-gray-50 p-2 rounded">
                            ✓ {service}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  {index < roadmap.length - 1 && (
                    <div className="absolute left-4 top-10 w-0.5 h-6 bg-gray-300"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Actions Tab */}
      {activeTab === 'actions' && (
        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="section-title">⚡ Immediate Action Items</h2>
            <p className="text-[var(--text-secondary)] mb-4">
              Start claiming these benefits today - most take less than 30 minutes!
            </p>
            
            <div className="space-y-4">
              {actionItems.map((item, index) => (
                <div key={index} className="card p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                        {item.priority}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">{item.action}</h3>
                        <p className="text-sm text-gray-600 mb-2">{item.method}</p>
                        <div className="text-sm text-green-600 font-medium">
                          💰 {item.immediateValue}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-blue-600">
                        {item.timeRequired}
                      </div>
                      <div className="text-xs text-gray-600">time required</div>
                      <Button
                        className="btn btn-primary btn-sm mt-2"
                        onClick={() => {
                          // Open relevant links based on action
                          if (item.action.includes('Artemis')) {
                            window.open('https://forms.gle/ZDS9LkxSBJVJonR36', '_blank');
                          } else if (item.action.includes('Zapper')) {
                            window.open('https://protocol.zapper.xyz/', '_blank');
                          } else if (item.action.includes('Cantina')) {
                            window.open('https://cantina.xyz/introduction/base-cantina', '_blank');
                          }
                        }}
                      >
                        Start Now
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="card p-6">
            <h3 className="section-title">📈 Impact Summary</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {formatCurrency(totalSavings)}
                </div>
                <div className="text-sm text-gray-600">Total Cost Savings</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  2-3 months
                </div>
                <div className="text-sm text-gray-600">Faster Time to Market</div>
              </div>
            </div>
            <div className="mt-4 text-center">
              <div className="text-sm text-gray-600">
                These integrations give us <span className="font-semibold text-green-600">enterprise-grade infrastructure</span> at <span className="font-semibold text-blue-600">startup costs</span>, providing a massive competitive advantage in the Onchain Summer Awards!
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
