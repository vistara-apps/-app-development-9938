import React, { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { useAccount } from 'wagmi';
import AppShell from './components/AppShell';
import Dashboard from './components/Dashboard';
import LandingPage from './components/LandingPage';
import PaymentModal from './components/PaymentModal';

function App() {
  const { address, isConnected } = useAccount();
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [userTier, setUserTier] = useState('free'); // free, pro, enterprise

  return (
    <>
      <AppShell>
        {isConnected ? (
          <Dashboard 
            walletAddress={address}
            userTier={userTier}
            onUpgrade={() => setShowPaymentModal(true)}
          />
        ) : (
          <LandingPage />
        )}
      </AppShell>
      
      {showPaymentModal && (
        <PaymentModal
          onClose={() => setShowPaymentModal(false)}
          onSuccess={(tier) => {
            setUserTier(tier);
            setShowPaymentModal(false);
          }}
        />
      )}
      
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: 'hsl(235 50% 14%)',
            color: 'white',
            border: '1px solid hsl(240 30% 20%)',
          },
        }}
      />
    </>
  );
}

export default App;