import React, { useState, useEffect } from 'react';
import { X, Package, Clock, CheckCircle, Truck, AlertCircle } from 'lucide-react';
import api from '../../api/client';
import Badge from '../ui/Badge';

const OrdersModal = ({ isOpen, onClose }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isOpen) {
      fetchMyOrders();
    }
  }, [isOpen]);

  const fetchMyOrders = async () => {
    setLoading(true);
    try {
      const response = await api.get('/orders/my-orders');
      setOrders(response.data.data || []);
    } catch (error) {
      console.error('Failed to fetch user orders:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cyber-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-3xl max-h-[85vh] bg-cyber-900 border border-cyber-700 rounded-3xl shadow-2xl overflow-y-auto z-10 p-6 md:p-8 text-slate-200 cyber-grid"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-cyber-800 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-cyber-cyan/20 border border-cyber-cyan flex items-center justify-center">
            <Package className="w-5 h-5 text-cyber-cyan" />
          </div>
          <div>
            <h2 className="font-orbitron font-bold text-xl text-white">
              MY CYBERNETIC ORDERS
            </h2>
            <p className="text-xs font-mono text-slate-400">
              Live drone tracking & historical quantum receipts
            </p>
          </div>
        </div>

        {loading ? (
          <div className="space-y-4 py-8">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="h-28 rounded-2xl bg-cyber-950/80 border border-cyber-800 animate-pulse"
              />
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-16 space-y-3">
            <div className="w-16 h-16 rounded-2xl bg-cyber-800 flex items-center justify-center mx-auto text-slate-500">
              <Package className="w-8 h-8" />
            </div>
            <h4 className="font-orbitron font-bold text-slate-300">
              NO ACTIVE ORDERS FOUND
            </h4>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              You haven't placed any hardware dispatches yet. Visit the catalog to initiate your first order.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order._id}
                className="p-5 rounded-2xl bg-cyber-950/90 border border-cyber-800 hover:border-cyber-700 transition-all space-y-4"
              >
                {/* Top Order Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-cyber-800/80 text-xs font-mono">
                  <div>
                    <span className="text-slate-500 uppercase">ORDER ID:</span>{' '}
                    <span className="text-cyber-cyan font-bold">
                      {order._id}
                    </span>
                  </div>

                  <div className="text-slate-400">
                    {new Date(order.createdAt).toLocaleDateString()} at{' '}
                    {new Date(order.createdAt).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </div>

                  <div className="flex items-center space-x-2">
                    <Badge
                      variant={
                        order.orderStatus === 'Delivered'
                          ? 'neon'
                          : order.orderStatus === 'Processing'
                          ? 'cyan'
                          : 'purple'
                      }
                    >
                      {order.orderStatus}
                    </Badge>
                  </div>
                </div>

                {/* Items in Order */}
                <div className="space-y-2">
                  {order.orderItems?.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center space-x-3">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-10 h-10 rounded-lg object-cover border border-cyber-800"
                        />
                        <span className="font-semibold text-slate-200">
                          {item.title}
                        </span>
                        <span className="text-slate-500 font-mono">
                          x{item.qty}
                        </span>
                      </div>
                      <span className="font-mono text-slate-300">
                        ${(item.price * item.qty).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Bottom Total & Payment info */}
                <div className="flex items-center justify-between pt-3 border-t border-cyber-800 text-xs font-mono">
                  <div className="flex items-center space-x-2">
                    <span className="text-slate-500">Method:</span>
                    <span className="text-slate-300">{order.paymentMethod}</span>
                    {order.isPaid && (
                      <span className="text-cyber-neon flex items-center space-x-1">
                        <CheckCircle className="w-3.5 h-3.5" />
                        <span>PAID</span>
                      </span>
                    )}
                  </div>

                  <div className="flex items-center space-x-2 font-orbitron">
                    <span className="text-slate-400 text-[11px]">TOTAL:</span>
                    <span className="text-cyber-cyan font-bold text-sm">
                      ${order.totalPrice?.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrdersModal;
