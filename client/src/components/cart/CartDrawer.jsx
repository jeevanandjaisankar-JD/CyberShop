import React from 'react';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

const CartDrawer = ({ onProceedToCheckout }) => {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateQty,
    removeFromCart,
    itemsCount,
    itemsPrice,
    shippingPrice,
    taxPrice,
    totalPrice,
  } = useCart();
  const { isAuthenticated, openLoginModal } = useAuth();

  if (!isCartOpen) return null;

  const handleCheckoutClick = () => {
    if (!isAuthenticated) {
      openLoginModal();
      return;
    }
    setIsCartOpen(false);
    onProceedToCheckout();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-cyber-950/80 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-cyber-900 border-l border-cyber-700 shadow-2xl flex flex-col justify-between cyber-grid">
          {/* Header */}
          <div className="p-6 border-b border-cyber-800 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-cyber-cyan/20 border border-cyber-cyan flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-cyber-cyan" />
              </div>
              <div>
                <h2 className="font-orbitron font-bold text-lg text-white">
                  CYBER CART
                </h2>
                <p className="text-[11px] font-mono text-slate-400">
                  {itemsCount} ITEM{itemsCount !== 1 ? 'S' : ''} QUEUED
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-xl bg-cyber-800 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="py-20 text-center space-y-3">
                <div className="w-16 h-16 rounded-2xl bg-cyber-800 flex items-center justify-center mx-auto text-slate-500">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <p className="font-orbitron font-bold text-slate-300">
                  YOUR DECK IS EMPTY
                </p>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">
                  Browse the matrix catalog and add quantum or cyber gear to initiate checkout.
                </p>
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.product}
                  className="flex items-center space-x-4 p-3.5 rounded-2xl bg-cyber-950/80 border border-cyber-800 hover:border-cyber-700 transition-all"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 rounded-xl object-cover border border-cyber-800 flex-shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <h4 className="font-orbitron font-bold text-xs text-white truncate">
                      {item.title}
                    </h4>
                    <p className="font-mono text-xs text-cyber-cyan font-semibold mt-0.5">
                      ${item.price.toFixed(2)}
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center space-x-2 mt-2">
                      <div className="flex items-center bg-cyber-900 border border-cyber-700 rounded-lg p-0.5">
                        <button
                          onClick={() => updateQty(item.product, item.qty - 1)}
                          className="p-1 text-slate-400 hover:text-white"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-mono font-bold text-slate-200">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => updateQty(item.product, item.qty + 1)}
                          className="p-1 text-slate-400 hover:text-white"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.product)}
                        className="p-1.5 text-slate-500 hover:text-cyber-pink transition-colors"
                        title="Remove"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-orbitron font-bold text-sm text-slate-200">
                      ${(item.price * item.qty).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Calculations */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-cyber-800 bg-cyber-950/90 space-y-4">
              <div className="space-y-2 text-xs font-mono text-slate-400">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-slate-200">${itemsPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping (Free over $500)</span>
                  <span className="text-slate-200">
                    {shippingPrice === 0 ? (
                      <span className="text-cyber-neon font-bold">FREE</span>
                    ) : (
                      `$${shippingPrice.toFixed(2)}`
                    )}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Cyber Grid Tax (10%)</span>
                  <span className="text-slate-200">${taxPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-cyber-800 font-orbitron font-bold text-base text-white">
                  <span>Total Due</span>
                  <span className="text-cyber-cyan text-lg">
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                onClick={handleCheckoutClick}
                className="w-full flex items-center justify-center space-x-2 py-4 rounded-xl bg-cyber-cyan text-cyber-950 font-orbitron font-bold text-xs uppercase tracking-wider hover:shadow-glow-cyan hover:brightness-110 active:scale-98 transition-all"
              >
                <span>Proceed to Encrypted Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center space-x-2 text-[10px] font-mono text-slate-500">
                <ShieldCheck className="w-3.5 h-3.5 text-cyber-neon" />
                <span>256-BIT QUANTUM ENCRYPTED CHECKOUT</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;
