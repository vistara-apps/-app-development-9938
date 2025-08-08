import React from 'react';
import { Shield, Zap, Eye, Users, CheckCircle } from 'lucide-react';
import { ConnectButton } from '@rainbow-me/rainbowkit';

const LandingPage = () => {
  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="text-center py-16">
        <div className="animate-fade-in">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Real-time, OpenSea-verified NFT insights on Base
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Connect your MetaMask wallet and get instant access to verified NFT data, 
            real-time monitoring, and professional-grade analytics for Base blockchain assets.
          </p>
          <div className="flex justify-center">
            <ConnectButton />
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="card animate-slide-up">
          <Zap className="w-12 h-12 text-primary mb-4" />
          <h3 className="text-lg font-semibold mb-3">Real-time Monitoring</h3>
          <p className="text-gray-400">
            Live dashboard updates with WebSocket connections for instant NFT verification status changes.
          </p>
        </div>

        <div className="card animate-slide-up" style={{ animationDelay: '100ms' }}>
          <Eye className="w-12 h-12 text-accent mb-4" />
          <h3 className="text-lg font-semibold mb-3">OpenSea Verified</h3>
          <p className="text-gray-400">
            Instant verification status from OpenSea API with comprehensive metadata and collection insights.
          </p>
        </div>

        <div className="card animate-slide-up" style={{ animationDelay: '200ms' }}>
          <Shield className="w-12 h-12 text-primary mb-4" />
          <h3 className="text-lg font-semibold mb-3">Base Network Focus</h3>
          <p className="text-gray-400">
            Specialized for Base blockchain with optimized RPC connections and chain-specific features.
          </p>
        </div>

        <div className="card animate-slide-up" style={{ animationDelay: '300ms' }}>
          <Users className="w-12 h-12 text-accent mb-4" />
          <h3 className="text-lg font-semibold mb-3">White-label Ready</h3>
          <p className="text-gray-400">
            Enterprise dashboards and API access for agencies, funds, and marketplaces.
          </p>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16">
        <h2 className="text-3xl font-semibold text-center mb-12">Choose Your Plan</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          
          {/* Free Tier */}
          <div className="card border border-gray-600">
            <div className="text-center mb-6">
              <h3 className="text-xl font-semibold mb-2">Hobbyist</h3>
              <div className="text-3xl font-bold text-primary mb-2">Free</div>
              <p className="text-gray-400">Perfect for individual collectors</p>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent" />
                <span>5 wallet scans/month</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent" />
                <span>Basic verification status</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent" />
                <span>Community support</span>
              </li>
            </ul>
            <button className="btn-secondary w-full">Current Plan</button>
          </div>

          {/* Pro Tier */}
          <div className="card border border-primary relative">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                Most Popular
              </span>
            </div>
            <div className="text-center mb-6">
              <h3 className="text-xl font-semibold mb-2">Professional</h3>
              <div className="text-3xl font-bold text-primary mb-2">$29/mo</div>
              <p className="text-gray-400">For serious traders & collectors</p>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent" />
                <span>Unlimited wallet scans</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent" />
                <span>Real-time alerts</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent" />
                <span>API access (10k calls/mo)</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent" />
                <span>Priority support</span>
              </li>
            </ul>
            <button className="btn-primary w-full">Upgrade to Pro</button>
          </div>

          {/* Enterprise Tier */}
          <div className="card border border-gray-600">
            <div className="text-center mb-6">
              <h3 className="text-xl font-semibold mb-2">Enterprise</h3>
              <div className="text-3xl font-bold text-primary mb-2">Custom</div>
              <p className="text-gray-400">For teams & organizations</p>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent" />
                <span>White-label dashboards</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent" />
                <span>Unlimited API calls</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent" />
                <span>Multi-tenant access</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent" />
                <span>Dedicated support</span>
              </li>
            </ul>
            <button className="btn-secondary w-full">Contact Sales</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;