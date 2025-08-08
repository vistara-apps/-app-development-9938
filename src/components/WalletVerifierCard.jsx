import React from 'react';
import { Shield, ShieldAlert, ExternalLink, Clock } from 'lucide-react';

const WalletVerifierCard = ({ nft, variant = 'compact' }) => {
  const {
    tokenAddress,
    tokenId,
    collection,
    metadata,
    openseaVerified,
    lastFetchedAt
  } = nft;

  const isExpanded = variant === 'expanded';

  return (
    <div className={`card ${openseaVerified ? 'border border-accent/30' : 'border border-gray-700'} hover:border-primary/50 transition-colors`}>
      <div className="flex items-start gap-4">
        {/* NFT Image */}
        <div className="flex-shrink-0">
          <div className={`${isExpanded ? 'w-20 h-20' : 'w-12 h-12'} bg-gray-700 rounded-lg flex items-center justify-center overflow-hidden`}>
            {metadata?.image ? (
              <img 
                src={metadata.image} 
                alt={metadata.name || `Token ${tokenId}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            ) : (
              <Shield className="w-6 h-6 text-gray-500" />
            )}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div>
              <h3 className={`font-semibold truncate ${isExpanded ? 'text-lg' : 'text-base'}`}>
                {metadata?.name || `${collection} #${tokenId}`}
              </h3>
              <p className="text-gray-400 text-sm truncate">
                {collection}
              </p>
              {isExpanded && metadata?.description && (
                <p className="text-gray-300 text-sm mt-2 line-clamp-2">
                  {metadata.description}
                </p>
              )}
            </div>

            {/* Verification Badge */}
            <div className="flex items-center gap-2 flex-shrink-0">
              {openseaVerified ? (
                <div className="flex items-center gap-1 bg-accent/20 text-accent px-2 py-1 rounded-full text-xs">
                  <Shield className="w-3 h-3" />
                  <span>Verified</span>
                </div>
              ) : (
                <div className="flex items-center gap-1 bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded-full text-xs">
                  <ShieldAlert className="w-3 h-3" />
                  <span>Unverified</span>
                </div>
              )}
            </div>
          </div>

          {/* Metadata */}
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-4 text-xs text-gray-400">
              <span>Token ID: {tokenId}</span>
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span>
                  {lastFetchedAt 
                    ? new Date(lastFetchedAt).toLocaleTimeString()
                    : 'Just now'
                  }
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => window.open(`https://opensea.io/assets/base/${tokenAddress}/${tokenId}`, '_blank')}
                className="p-1 hover:bg-gray-700 rounded transition-colors"
                title="View on OpenSea"
              >
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Additional Info for Expanded */}
          {isExpanded && (
            <div className="mt-4 pt-4 border-t border-gray-700">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-400">Contract:</span>
                  <span className="ml-2 font-mono text-xs">
                    {tokenAddress.slice(0, 6)}...{tokenAddress.slice(-4)}
                  </span>
                </div>
                <div>
                  <span className="text-gray-400">Network:</span>
                  <span className="ml-2">Base</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WalletVerifierCard;