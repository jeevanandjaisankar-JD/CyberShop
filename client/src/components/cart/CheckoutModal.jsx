import React, { useEffect, useState } from 'react';
import {
  X,
  CreditCard,
  Truck,
  CheckCircle2,
  Shield,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Lock,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import api from '../../api/client';

const CheckoutModal = ({ isOpen, onClose, onOrderSuccess }) => {
  const { user } = useAuth();
  const {
    cartItems,
    itemsPrice,
    shippingPrice,
    taxPrice,
    totalPrice,
    clearCart,
  } = useCart();
  const { showToast } = useToast();

  const [step, setStep] = useState(1); // 1: Address, 2: Payment, 3: Review, 4: Success
  const [loading, setLoading] = useState(false);
  const [createdOrder, setCreatedOrder] = useState(null);

  // Address State
  const [shippingAddress, setShippingAddress] = useState({
    street: user?.shippingAddress?.street || '101 Cyberpunk Plaza',
    city: user?.shippingAddress?.city || 'Neo-Tokyo',
    state: user?.shippingAddress?.state || 'Kanto',
    postalCode: user?.shippingAddress?.postalCode || '100-0001',
    country: user?.shippingAddress?.country || 'Japan',
  });

  // Payment State
  const [paymentMethod, setPaymentMethod] = useState('Stripe');

  useEffect(() => {
    if (!isOpen) return;

    setStep(1);
    setCreatedOrder(null);
    setPaymentMethod('Stripe');
    setShippingAddress({
      street: user?.shippingAddress?.street || '',
      city: user?.shippingAddress?.city || '',
      state: user?.shippingAddress?.state || '',
      postalCode: user?.shippingAddress?.postalCode || '',
      country: user?.shippingAddress?.country || '',
    });
  }, [isOpen, user]);

  const continueToPayment = () => {
    if (Object.values(shippingAddress).some((value) => !value.trim())) {
      showToast('Complete every delivery coordinate before continuing.', 'error');
      return;
    }
    setStep(2);
  };

  if (!isOpen) return null;

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      // 1. Create order
      const orderPayload = {
        orderItems: cartItems.map((item) => ({
          product: item.product,
          title: item.title,
          qty: item.qty,
          price: item.price,
          image: item.image,
        })),
        shippingAddress,
        paymentMethod,
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice,
      };

      const response = await api.post('/orders', orderPayload);
      const order = response.data.data;

      // 2. Mark order as paid immediately (Simulated payment processing)
      await api.put(`/orders/${order._id}/pay`, {
        id: `CYBER_PAY_${Date.now()}`,
        status: 'COMPLETED',
        update_time: new Date().toISOString(),
        email_address: user?.email,
      });

      setCreatedOrder(order);
      clearCart();
      showToast('Cyber Order Placed & Payment Settled!', 'success');
      setStep(4);
      if (onOrderSuccess) onOrderSuccess();
    } catch (error) {
      const message =
        error.response?.data?.message || 'Failed to place order. Check inventory.';
      showToast(message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cyber-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-2xl bg-cyber-900 border border-cyber-700 rounded-3xl shadow-2xl overflow-hidden z-10 p-6 md:p-8 text-slate-200 cyber-grid"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        {step !== 4 && (
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-xl bg-cyber-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* Multi-step Header Indicator */}
        {step !== 4 && (
          <div className="mb-8">
            <div className="flex items-center justify-between max-w-md mx-auto mb-2">
              {[
                { num: 1, label: 'Delivery' },
                { num: 2, label: 'Payment' },
                { num: 3, label: 'Confirm' },
              ].map((s) => (
                <div key={s.num} className="flex flex-col items-center">
                  <div
                    className={`w-8 h-8 rounded-full font-mono text-xs font-bold flex items-center justify-center border transition-all ${
                      step >= s.num
                        ? 'bg-cyber-cyan text-cyber-950 border-cyber-cyan shadow-glow-cyan'
                        : 'bg-cyber-800 border-cyber-700 text-slate-400'
                    }`}
                  >
                    {s.num}
                  </div>
                  <span className="text-[11px] font-mono mt-1 text-slate-400 uppercase">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
            <div className="h-1 bg-cyber-800 rounded-full max-w-md mx-auto overflow-hidden">
              <div
                className="h-full bg-cyber-cyan transition-all duration-300"
                style={{ width: `${((step - 1) / 2) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Step 1: Shipping Address */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Truck className="w-5 h-5 text-cyber-cyan" />
              <h3 className="font-orbitron font-bold text-lg text-white">
                Delivery Coordinates
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-mono text-slate-400 mb-1">
                  Street Address
                </label>
                <input
                  type="text"
                  value={shippingAddress.street}
                  onChange={(e) =>
                    setShippingAddress({ ...shippingAddress, street: e.target.value })
                  }
                  required
                  className="w-full bg-cyber-950 border border-cyber-700 rounded-xl p-3 text-xs text-white focus:border-cyber-cyan focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1">
                  City / Sector
                </label>
                <input
                  type="text"
                  value={shippingAddress.city}
                  onChange={(e) =>
                    setShippingAddress({ ...shippingAddress, city: e.target.value })
                  }
                  required
                  className="w-full bg-cyber-950 border border-cyber-700 rounded-xl p-3 text-xs text-white focus:border-cyber-cyan focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1">
                  State / Province
                </label>
                <input
                  type="text"
                  value={shippingAddress.state}
                  onChange={(e) =>
                    setShippingAddress({ ...shippingAddress, state: e.target.value })
                  }
                  required
                  className="w-full bg-cyber-950 border border-cyber-700 rounded-xl p-3 text-xs text-white focus:border-cyber-cyan focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1">
                  Postal Code
                </label>
                <input
                  type="text"
                  value={shippingAddress.postalCode}
                  onChange={(e) =>
                    setShippingAddress({
                      ...shippingAddress,
                      postalCode: e.target.value,
                    })
                  }
                  required
                  className="w-full bg-cyber-950 border border-cyber-700 rounded-xl p-3 text-xs text-white focus:border-cyber-cyan focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1">
                  Country
                </label>
                <input
                  type="text"
                  value={shippingAddress.country}
                  onChange={(e) =>
                    setShippingAddress({
                      ...shippingAddress,
                      country: e.target.value,
                    })
                  }
                  required
                  className="w-full bg-cyber-950 border border-cyber-700 rounded-xl p-3 text-xs text-white focus:border-cyber-cyan focus:outline-none"
                />
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button
                onClick={continueToPayment}
                className="flex items-center space-x-2 px-6 py-3 rounded-xl bg-cyber-cyan text-cyber-950 font-orbitron font-bold text-xs uppercase tracking-wider hover:shadow-glow-cyan transition-all"
              >
                <span>Continue to Payment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Payment Method */}
        {step === 2 && (
          <div className="space-y-5">
            <div className="flex items-center space-x-2">
              <CreditCard className="w-5 h-5 text-cyber-cyan" />
              <h3 className="font-orbitron font-bold text-lg text-white">
                Select Settlement Method
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { id: 'Stripe', label: 'Credit Card (Stripe)', desc: 'Instant 256-bit encryption' },
                { id: 'Razorpay', label: 'Razorpay UPI / NetBanking', desc: 'Fast UPI QR & Cards' },
                { id: 'Crypto', label: 'Crypto (BTC / ETH / SOL)', desc: 'Zero-knowledge transaction' },
                { id: 'COD', label: 'Cash on Drone Drop', desc: 'Settle upon biometric handoff' },
              ].map((m) => (
                <div
                  key={m.id}
                  onClick={() => setPaymentMethod(m.id)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    paymentMethod === m.id
                      ? 'bg-cyber-cyan/10 border-cyber-cyan shadow-glow-cyan text-white'
                      : 'bg-cyber-950 border-cyber-800 text-slate-400 hover:border-cyber-700'
                  }`}
                >
                  <p className="font-orbitron font-bold text-xs uppercase text-slate-200">
                    {m.label}
                  </p>
                  <p className="text-[11px] font-mono text-slate-500 mt-1">
                    {m.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex justify-between pt-4">
              <button
                onClick={() => setStep(1)}
                className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-cyber-800 text-slate-300 text-xs font-mono hover:text-white"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                onClick={() => setStep(3)}
                className="flex items-center space-x-2 px-6 py-3 rounded-xl bg-cyber-cyan text-cyber-950 font-orbitron font-bold text-xs uppercase tracking-wider hover:shadow-glow-cyan transition-all"
              >
                <span>Review Order</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Review & Place Order */}
        {step === 3 && (
          <div className="space-y-5">
            <div className="flex items-center space-x-2">
              <Lock className="w-5 h-5 text-cyber-cyan" />
              <h3 className="font-orbitron font-bold text-lg text-white">
                Final Cyber Order Review
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              {/* Delivery info */}
              <div className="p-4 rounded-2xl bg-cyber-950 border border-cyber-800 space-y-1">
                <span className="text-slate-500 uppercase tracking-widest text-[10px]">
                  Shipping Target
                </span>
                <p className="text-slate-200 font-bold">{user?.name}</p>
                <p className="text-slate-400">
                  {shippingAddress.street}, {shippingAddress.city}, {shippingAddress.state} {shippingAddress.postalCode}
                </p>
                <p className="text-slate-400">{shippingAddress.country}</p>
              </div>

              {/* Payment info */}
              <div className="p-4 rounded-2xl bg-cyber-950 border border-cyber-800 space-y-1">
                <span className="text-slate-500 uppercase tracking-widest text-[10px]">
                  Settlement Method
                </span>
                <p className="text-slate-200 font-bold">{paymentMethod}</p>
                <p className="text-cyber-neon text-[11px]">Ready for simulated settlement</p>
              </div>
            </div>

            {/* Price breakdown */}
            <div className="p-4 rounded-2xl bg-cyber-950 border border-cyber-800 space-y-2 text-xs font-mono">
              <div className="flex justify-between text-slate-400">
                <span>Items ({cartItems.length} units)</span>
                <span>${itemsPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Shipping</span>
                <span>{shippingPrice === 0 ? 'FREE' : `$${shippingPrice.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Cyber Grid Tax (10%)</span>
                <span>${taxPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-cyber-800 text-sm font-orbitron font-bold text-white">
                <span>Grand Total</span>
                <span className="text-cyber-cyan text-base">${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <button
                onClick={() => setStep(2)}
                className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-cyber-800 text-slate-300 text-xs font-mono hover:text-white"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                onClick={handlePlaceOrder}
                disabled={loading}
                className="flex items-center space-x-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyber-cyan to-blue-500 text-cyber-950 font-orbitron font-bold text-xs uppercase tracking-wider hover:shadow-glow-cyan disabled:opacity-50 transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span>{loading ? 'Authorizing Quantum Node...' : 'Authorize & Pay Order'}</span>
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Success Screen */}
        {step === 4 && (
          <div className="text-center py-8 space-y-5 animate-in zoom-in-95 duration-200">
            <div className="w-20 h-20 rounded-3xl bg-cyber-neon/15 border-2 border-cyber-neon flex items-center justify-center mx-auto text-cyber-neon shadow-glow-neon">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-cyber-neon">
                TRANSACTION SETTLED // STATUS: PLACED
              </span>
              <h2 className="font-orbitron font-extrabold text-2xl text-white mt-1">
                CYBERNETIC GEAR IS ON ROUTE
              </h2>
              <p className="text-xs font-mono text-slate-400 mt-2">
                Order ID: <span className="text-cyber-cyan font-bold">{createdOrder?._id || 'ORD_SUCCESS'}</span>
              </p>
            </div>

            <p className="text-sm text-slate-300 max-w-md mx-auto">
              Your telemetry coordinates have been transmitted to the drone dispatch grid. You can monitor live tracking under My Orders.
            </p>

            <div className="flex justify-center pt-4">
              <button
                onClick={onClose}
                className="px-8 py-3.5 rounded-xl bg-cyber-cyan text-cyber-950 font-orbitron font-bold text-xs uppercase tracking-wider hover:shadow-glow-cyan transition-all"
              >
                Return to Matrix Shop
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckoutModal;
