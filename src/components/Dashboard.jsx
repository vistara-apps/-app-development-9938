import React, { useState, useEffect } from 'react';
import { Wallet, RefreshCw, TrendingUp, Shield, AlertTriangle } from 'lucide-react';
import WalletVerifierCard from './WalletVerifierCard';
import AlertToast from './AlertToast';
import APICard from './APICard';
import { useNFTData } from '../hooks/useNFTData';
import { useRealTimeUpdates } from '../hooks/useRealTimeUpdates';

const Dashboard = ({ walletAddress, userTier, onUpgrade }) => {
  const [selectedWallet, setSelectedWallet] = useState(walletAddress);
  const [refreshing, setRefreshing] = useState(false);
  const { nftData, loading, error, refetch } = useNFTData(selectedWallet);
  const { alerts } = useRealTimeUpdates(selectedWallet);

  const handleRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setTimeout(() => setRefreshing(false), 1000);
  };

  const stats = {
    totalNFTs: nftData?.length || 0,
    verifiedNFTs: nftData?.filter(nft => nft.openseaVerified).length || 0,
    collections: new Set(nftData?.map(nft => nft.collection)).size || 0,
    valueChange: '+12.5%', // Mock data
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Wallet Dashboard</h1>
          <p className="text-gray-400">
            Real-time NFT verification for {selectedWallet?.slice(0, 6)}...{selectedWallet?.slice(-4)}
          </p>
        </div>
        <div className="flex items-center gap-4">
          {userTier === 'free' && (
            <button 
              onClick={onUpgrade}
              className="btn-primary"
            >
              Upgrade for Real-time Alerts
            </button>
          )}
          <button 
            onClick={handleRefresh}
            className="btn-secondary flex items-center gap-2"
            disabled={refreshing}
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total NFTs</p>
              <p className="text-2xl font-semibold">{stats.totalNFTs}</p>
            </div>
            <Wallet className="w-8 h-8 text-primary" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Verified</p>
              <p className="text-2xl font-semibold">{stats.verifiedNFTs}</p>
            </div>
            <Shield className="w-8 h-8 text-accent" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Collections</p>
              <p className="text-2xl font-semibold">{stats.collections}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-primary" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">24h Change</p>
              <p className="text-2xl font-semibold text-accent">{stats.valueChange}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-accent" />
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* NFT Verification Cards */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">NFT Holdings</h2>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <div className="w-3 h-3 bg-accent rounded-full"></div>
              <span>Live updates {userTier !== 'free' ? 'enabled' : 'disabled'}</span>
            </div>
          </div>

          {loading && (
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="card animate-pulse">
                  <div className="h-6 bg-gray-700 rounded mb-3"></div>
                  <div className="h-4 bg-gray-700 rounded w-2/3 mb-2"></div>
                  <div className="h-4 bg-gray-700 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          )}

          {error && (
            <div className="card border border-red-500/20 bg-red-500/5">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 text-red-400" />
                <p className="text-red-400">Failed to load NFT data: {error.message}</p>
              </div>
            </div>
          )}

          {nftData && nftData.length > 0 && (
            <div className="space-y-4">
              {nftData.slice(0, userTier === 'free' ? 5 : 50).map((nft, index) => (
                <WalletVerifierCard
                  key={`${nft.tokenAddress}-${nft.tokenId}`}
                  nft={nft}
                  variant={index === 0 ? 'expanded' : 'compact'}
                />
              ))}
              
              {userTier === 'free' && nftData.length > 5 && (
                <div className="card border border-primary/20 bg-primary/5">
                  <div className="text-center">
                    <p className="text-primary mb-3">
                      {nftData.length - 5} more NFTs available
                    </p>
                    <button onClick={onUpgrade} className="btn-primary">
                      Upgrade to View All
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {nftData && nftData.length === 0 && (
            <div className="card text-center py-12">
              <Wallet className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No NFTs Found</h3>
              <p className="text-gray-400">
                This wallet doesn't contain any NFTs on Base network.
              </p>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* API Access */}
          <APICard 
            userTier={userTier}
            onUpgrade={onUpgrade}
          />

          {/* Recent Alerts */}
          <div className="card">
            <h3 className="text-lg font-semibold mb-4">Recent Alerts</h3>
            {alerts.length > 0 ? (
              <div className="space-y-3">
                {alerts.slice(0, 5).map((alert, index) => (
                  <AlertToast
                    key={index}
                    alert={alert}
                    variant="compact"
                  />
                ))}
              </div>
            ) : (
              <p className="text-gray-400 text-sm">
                {userTier === 'free' 
                  ? 'Upgrade to enable real-time alerts' 
                  : 'No recent alerts'
                }
              </p>
            )}
          </div>

          {/* Quick Actions */}
          <div className="card">
            <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full btn-secondary text-left">
                Export Wallet Report
              </button>
              <button className="w-full btn-secondary text-left">
                Set Alert Preferences
              </button>
              <button className="w-full btn-secondary text-left">
                View Analytics
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;