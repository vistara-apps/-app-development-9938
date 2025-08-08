import React, { useState } from 'react';
import { X, CreditCard, Wallet } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const PaymentModal = ({ onClose, onSuccess }) => {
  const [selectedPlan, setSelectedPlan] = useState('pro');
  const [paymentMethod, setPaymentMethod] = useState('crypto'); // crypto or card
  const [processing, setProcessing] = useState(false);
  const { createSession } = usePaymentContext();

  const plans = {
    pro: {
      name: 'Professional',
      price: '$29',
      amount: '$29',
      features: ['Unlimited wallet scans', 'Real-time alerts', 'API access (10k calls/mo)', 'Priority support']
    },
    enterprise: {
      name: 'Enterprise',
      price: 'Custom',
      amount: '$99',
      features: ['White-label dashboards', 'Unlimited API calls', 'Multi-tenant access', 'Dedicated support']
    }
  };

  const handleCryptoPayment = async () => {
    try {
      setProcessing(true);
      await createSession();
      onSuccess(selectedPlan);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  const handleCardPayment = () => {
    // Mock card payment - in real app, integrate with Stripe
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      onSuccess(selectedPlan);
    }, 2000);
  };

  const currentPlan = plans[selectedPlan];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <h2 className="text-xl font-semibold">Upgrade Your Plan</h2>
          <button 
            onClick={onClose}
            className="p-1 hover:bg-gray-700 rounded transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Plan Selection */}
          <div>
            <label className="text-sm text-gray-400 block mb-3">Select Plan</label>
            <div className="space-y-3">
              {Object.entries(plans).map(([key, plan]) => (
                <div
                  key={key}
                  className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                    selectedPlan === key 
                      ? 'border-primary bg-primary/5' 
                      : 'border-gray-600 hover:border-gray-500'
                  }`}
                  onClick={() => setSelectedPlan(key)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">{plan.name}</h3>
                    <span className="text-lg font-bold text-primary">{plan.price}</span>
                  </div>
                  <ul className="text-sm text-gray-400 space-y-1">
                    {plan.features.map((feature, index) => (
                      <li key={index}>• {feature}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <label className="text-sm text-gray-400 block mb-3">Payment Method</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setPaymentMethod('crypto')}
                className={`p-4 rounded-lg border transition-colors ${
                  paymentMethod === 'crypto'
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-600 hover:border-gray-500'
                }`}
              >
                <Wallet className="w-6 h-6 mx-auto mb-2" />
                <div className="text-sm">Crypto</div>
                <div className="text-xs text-gray-400">USDC on Base</div>
              </button>
              
              <button
                onClick={() => setPaymentMethod('card')}
                className={`p-4 rounded-lg border transition-colors ${
                  paymentMethod === 'card'
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-600 hover:border-gray-500'
                }`}
              >
                <CreditCard className="w-6 h-6 mx-auto mb-2" />
                <div className="text-sm">Card</div>
                <div className="text-xs text-gray-400">Visa, Mastercard</div>
              </button>
            </div>
          </div>

          {/* Summary */}
          <div className="bg-bg rounded-lg p-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Total</span>
              <span className="text-xl font-bold">{currentPlan.amount}/month</span>
            </div>
          </div>

          {/* Payment Button */}
          <button
            onClick={paymentMethod === 'crypto' ? handleCryptoPayment : handleCardPayment}
            disabled={processing}
            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {processing ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Processing...
              </div>
            ) : (
              `Pay ${currentPlan.amount} with ${paymentMethod === 'crypto' ? 'Crypto' : 'Card'}`
            )}
          </button>

          <p className="text-xs text-gray-500 text-center">
            By upgrading, you agree to our Terms of Service and Privacy Policy.
            Cancel anytime from your account settings.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;