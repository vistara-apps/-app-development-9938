import React from 'react';
import { Info, AlertTriangle, XCircle, CheckCircle } from 'lucide-react';

const AlertToast = ({ alert, variant = 'info' }) => {
  const { type, message, timestamp, nftDetails } = alert;

  const getIcon = () => {
    switch (type) {
      case 'verification_change':
        return <CheckCircle className="w-4 h-4" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4" />;
      case 'danger':
      case 'error':
        return <XCircle className="w-4 h-4" />;
      default:
        return <Info className="w-4 h-4" />;
    }
  };

  const getColors = () => {
    switch (type) {
      case 'verification_change':
        return 'bg-accent/20 text-accent border-accent/30';
      case 'warning':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'danger':
      case 'error':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      default:
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    }
  };

  return (
    <div className={`p-3 rounded-lg border ${getColors()}`}>
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 mt-0.5">
          {getIcon()}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium">{message}</p>
          {nftDetails && (
            <p className="text-xs opacity-80 mt-1">
              {nftDetails.collection} #{nftDetails.tokenId}
            </p>
          )}
          <p className="text-xs opacity-60 mt-1">
            {new Date(timestamp).toLocaleTimeString()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AlertToast;