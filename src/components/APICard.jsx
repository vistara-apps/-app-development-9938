import React, { useState } from 'react';
import { Key, Copy, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';

const APICard = ({ userTier, onUpgrade, variant = 'default' }) => {
  const [showKey, setShowKey] = useState(false);
  const [apiKey] = useState('bg_sk_test_' + Math.random().toString(36).substr(2, 32));

  const tierLimits = {
    free: { calls: 0, period: 'month' },
    pro: { calls: 10000, period: 'month' },
    enterprise: { calls: 'Unlimited', period: 'month' }
  };

  const currentLimit = tierLimits[userTier];
  const usage = userTier === 'free' ? 0 : Math.floor(Math.random() * 3000); // Mock usage

  const copyToClipboard = () => {
    navigator.clipboard.writeText(apiKey);
    toast.success('API key copied to clipboard');
  };

  const isDense = variant === 'dense';

  if (userTier === 'free') {
    return (
      <div className="card border border-primary/20 bg-primary/5">
        <div className="text-center">
          <Key className="w-8 h-8 text-primary mx-auto mb-3" />
          <h3 className="text-lg font-semibold mb-2">API Access</h3>
          <p className="text-gray-400 text-sm mb-4">
            Upgrade to get API access for integrations
          </p>
          <button onClick={onUpgrade} className="btn-primary w-full">
            Upgrade for API Access
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className={`font-semibold ${isDense ? 'text-base' : 'text-lg'}`}>
          API Access
        </h3>
        <Key className="w-5 h-5 text-primary" />
      </div>

      {/* Usage Stats */}
      <div className="mb-6">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-gray-400">Usage this month</span>
          <span className="font-medium">
            {typeof currentLimit.calls === 'number' 
              ? `${usage.toLocaleString()} / ${currentLimit.calls.toLocaleString()}`
              : currentLimit.calls
            }
          </span>
        </div>
        {typeof currentLimit.calls === 'number' && (
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${Math.min((usage / currentLimit.calls) * 100, 100)}%` }}
            ></div>
          </div>
        )}
      </div>

      {/* API Key */}
      <div className="space-y-3">
        <div>
          <label className="text-sm text-gray-400 block mb-2">API Key</label>
          <div className="flex items-center gap-2">
            <div className="flex-1 bg-gray-800 rounded-md px-3 py-2 font-mono text-sm">
              {showKey ? apiKey : '•'.repeat(40)}
            </div>
            <button
              onClick={() => setShowKey(!showKey)}
              className="p-2 hover:bg-gray-700 rounded-md transition-colors"
              title={showKey ? 'Hide key' : 'Show key'}
            >
              {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
            <button
              onClick={copyToClipboard}
              className="p-2 hover:bg-gray-700 rounded-md transition-colors"
              title="Copy to clipboard"
            >
              <Copy className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="text-xs text-gray-500">
          Include this key in your API requests as a Bearer token.
        </div>
      </div>

      {/* Quick Actions */}
      {!isDense && (
        <div className="mt-6 space-y-2">
          <button className="w-full btn-secondary text-sm">
            View Documentation
          </button>
          <button className="w-full btn-secondary text-sm">
            Generate New Key
          </button>
        </div>
      )}
    </div>
  );
};

export default APICard;