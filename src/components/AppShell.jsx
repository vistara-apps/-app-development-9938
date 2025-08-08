import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Shield, Menu, Bell, Settings } from 'lucide-react';

const AppShell = ({ children, variant = 'default' }) => {
  const shellClasses = variant === 'glass' 
    ? 'min-h-screen glass' 
    : 'min-h-screen bg-bg';

  return (
    <div className={shellClasses}>
      {/* Header */}
      <header className="border-b border-gray-800 bg-surface/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-primary" />
            <h1 className="text-xl font-semibold">BaseGuard</h1>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <a href="#dashboard" className="text-gray-300 hover:text-white transition-colors">
              Dashboard
            </a>
            <a href="#analytics" className="text-gray-300 hover:text-white transition-colors">
              Analytics
            </a>
            <a href="#alerts" className="text-gray-300 hover:text-white transition-colors">
              Alerts
            </a>
            <a href="#api" className="text-gray-300 hover:text-white transition-colors">
              API
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-700 rounded-md transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-gray-700 rounded-md transition-colors">
              <Settings className="w-5 h-5" />
            </button>
            <ConnectButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {children}
      </main>
    </div>
  );
};

export default AppShell;