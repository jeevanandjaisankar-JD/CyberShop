import React, { useState, useEffect } from 'react';
import {
  X,
  ShieldCheck,
  PlusCircle,
  Package,
  Truck,
  Trash2,
  CheckCircle2,
  Plus,
  Trash,
} from 'lucide-react';
import api from '../../api/client';
import { useToast } from '../../context/ToastContext';
import Badge from '../ui/Badge';

const AdminModal = ({ isOpen, onClose, onProductCreated }) => {
  const [activeTab, setActiveTab] = useState('add-product'); // 'add-product' | 'products' | 'orders'
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  // New Product Form State
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    discountPrice: '',
    category: 'Cyberpunk Tech',
    brand: 'CyberGrid Systems',
    countInStock: 10,
    imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80',
    isFeatured: true,
  });

  const [specs, setSpecs] = useState([
    { key: 'Connectivity', value: 'Wi-Fi 6E / Sub-1GHz' },
    { key: 'Chassis', value: 'Military Grade Aluminum' },
  ]);

  useEffect(() => {
    if (isOpen) {
      if (activeTab === 'products') fetchProducts();
      if (activeTab === 'orders') fetchOrders();
    }
  }, [isOpen, activeTab]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await api.get('/products?limit=50');
      setProducts(res.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await api.get('/orders');
      setOrders(res.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddSpec = () => {
    setSpecs([...specs, { key: '', value: '' }]);
  };

  const handleRemoveSpec = (index) => {
    setSpecs(specs.filter((_, i) => i !== index));
  };

  const handleSpecChange = (index, field, value) => {
    const updated = [...specs];
    updated[index][field] = value;
    setSpecs(updated);
  };

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    try {
      await api.post('/products', {
        title: formData.title,
        description: formData.description,
        price: Number(formData.price),
        discountPrice: formData.discountPrice ? Number(formData.discountPrice) : 0,
        category: formData.category,
        brand: formData.brand,
        countInStock: Number(formData.countInStock),
        images: [formData.imageUrl],
        specs: specs.filter((s) => s.key && s.value),
        isFeatured: formData.isFeatured,
      });

      showToast(`Added product "${formData.title}" to CyberShop!`, 'success');
      setFormData({
        title: '',
        description: '',
        price: '',
        discountPrice: '',
        category: 'Cyberpunk Tech',
        brand: 'CyberGrid Systems',
        countInStock: 10,
        imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80',
        isFeatured: true,
      });
      if (onProductCreated) onProductCreated();
      setActiveTab('products');
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to create product';
      showToast(message, 'error');
    }
  };

  const handleDeleteProduct = async (id) => {
    if (confirm('Authorize deletion of this cyber hardware record?')) {
      try {
        await api.delete(`/products/${id}`);
        showToast('Product erased from database', 'info');
        fetchProducts();
        if (onProductCreated) onProductCreated();
      } catch (err) {
        showToast('Failed to delete product', 'error');
      }
    }
  };

  const handleMarkDelivered = async (id) => {
    try {
      await api.put(`/orders/${id}/deliver`);
      showToast('Drone dispatch confirmed & marked Delivered!', 'success');
      fetchOrders();
    } catch (err) {
      showToast('Failed to update status', 'error');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cyber-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-4xl max-h-[90vh] bg-cyber-900 border border-cyber-purple/50 rounded-3xl shadow-2xl overflow-y-auto z-10 p-6 md:p-8 text-slate-200 cyber-grid"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-cyber-800 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-cyber-purple/20 border border-cyber-purple flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-cyber-purple" />
          </div>
          <div>
            <h2 className="font-orbitron font-bold text-xl text-white">
              ADMIN CONTROL PANEL
            </h2>
            <p className="text-xs font-mono text-slate-400">
              Inventory management, catalog injection & logistics status
            </p>
          </div>
        </div>

        {/* Nav Tabs */}
        <div className="flex items-center space-x-3 mb-6 border-b border-cyber-800 pb-3">
          {[
            { id: 'add-product', label: 'Add Hardware Unit', icon: PlusCircle },
            { id: 'products', label: 'Manage Catalog', icon: Package },
            { id: 'orders', label: 'All Orders & Logistics', icon: Truck },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all ${
                  activeTab === tab.id
                    ? 'bg-cyber-purple text-white font-bold shadow-glow-purple'
                    : 'bg-cyber-950 border border-cyber-800 text-slate-400 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Add Product Form */}
        {activeTab === 'add-product' && (
          <form onSubmit={handleCreateProduct} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-mono text-slate-400 mb-1">
                  Product Title
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Sub-Zero Holographic HUD Helmet"
                  required
                  className="w-full bg-cyber-950 border border-cyber-700 rounded-xl p-3 text-xs text-white focus:border-cyber-purple focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1">
                  Price ($ USD)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  placeholder="499.99"
                  required
                  className="w-full bg-cyber-950 border border-cyber-700 rounded-xl p-3 text-xs text-white focus:border-cyber-purple focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1">
                  Discount Price ($ USD) (Optional)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.discountPrice}
                  onChange={(e) =>
                    setFormData({ ...formData, discountPrice: e.target.value })
                  }
                  placeholder="399.99"
                  className="w-full bg-cyber-950 border border-cyber-700 rounded-xl p-3 text-xs text-white focus:border-cyber-purple focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1">
                  Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full bg-cyber-950 border border-cyber-700 rounded-xl p-3 text-xs text-white focus:border-cyber-purple focus:outline-none"
                >
                  <option value="Cyberpunk Tech">Cyberpunk Tech</option>
                  <option value="Wearables">Wearables</option>
                  <option value="Components">Components</option>
                  <option value="IoT & Security">IoT & Security</option>
                  <option value="Accessories">Accessories</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1">
                  Brand / Manufacturer
                </label>
                <input
                  type="text"
                  value={formData.brand}
                  onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                  placeholder="e.g. NeuroVision Labs"
                  required
                  className="w-full bg-cyber-950 border border-cyber-700 rounded-xl p-3 text-xs text-white focus:border-cyber-purple focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1">
                  Inventory Stock Count
                </label>
                <input
                  type="number"
                  value={formData.countInStock}
                  onChange={(e) =>
                    setFormData({ ...formData, countInStock: e.target.value })
                  }
                  required
                  className="w-full bg-cyber-950 border border-cyber-700 rounded-xl p-3 text-xs text-white focus:border-cyber-purple focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1">
                  Image URL
                </label>
                <input
                  type="text"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  required
                  className="w-full bg-cyber-950 border border-cyber-700 rounded-xl p-3 text-xs text-white focus:border-cyber-purple focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-mono text-slate-400 mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  placeholder="Detailed cybernetic product specifications and use cases..."
                  required
                  className="w-full bg-cyber-950 border border-cyber-700 rounded-xl p-3 text-xs text-white focus:border-cyber-purple focus:outline-none"
                />
              </div>
            </div>

            {/* Specifications Section */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-mono text-slate-400 uppercase">
                  Technical Specifications
                </label>
                <button
                  type="button"
                  onClick={handleAddSpec}
                  className="flex items-center space-x-1 text-xs font-mono text-cyber-cyan hover:underline"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Spec Row</span>
                </button>
              </div>

              {specs.map((s, idx) => (
                <div key={idx} className="flex items-center space-x-2">
                  <input
                    type="text"
                    placeholder="Spec Name (e.g. Display)"
                    value={s.key}
                    onChange={(e) => handleSpecChange(idx, 'key', e.target.value)}
                    className="flex-1 bg-cyber-950 border border-cyber-700 rounded-xl p-2 text-xs text-white focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Spec Value (e.g. 4K OLED 120Hz)"
                    value={s.value}
                    onChange={(e) => handleSpecChange(idx, 'value', e.target.value)}
                    className="flex-1 bg-cyber-950 border border-cyber-700 rounded-xl p-2 text-xs text-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveSpec(idx)}
                    className="p-2 text-slate-500 hover:text-cyber-pink"
                  >
                    <Trash className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex justify-end pt-4">
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-cyber-purple text-white font-orbitron font-bold text-xs uppercase tracking-wider hover:shadow-glow-purple transition-all"
              >
                Inject into Cyber Catalog
              </button>
            </div>
          </form>
        )}

        {/* Tab 2: Manage Catalog */}
        {activeTab === 'products' && (
          <div className="space-y-3">
            {loading ? (
              <p className="text-xs font-mono text-slate-400">Loading catalog...</p>
            ) : (
              products.map((p) => (
                <div
                  key={p._id}
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-cyber-950 border border-cyber-800 text-xs"
                >
                  <div className="flex items-center space-x-3">
                    <img
                      src={p.images?.[0]}
                      alt=""
                      className="w-10 h-10 rounded-lg object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-slate-200">{p.title}</h4>
                      <span className="text-slate-500 font-mono">
                        {p.category} | ${p.price} | Stock: {p.countInStock}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteProduct(p._id)}
                    className="p-2 rounded-lg bg-cyber-900 border border-cyber-800 text-slate-400 hover:text-cyber-pink hover:border-cyber-pink/50 transition-all"
                    title="Delete Product"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 3: Manage Orders */}
        {activeTab === 'orders' && (
          <div className="space-y-3">
            {loading ? (
              <p className="text-xs font-mono text-slate-400">Loading orders...</p>
            ) : orders.length === 0 ? (
              <p className="text-xs font-mono text-slate-500">No orders logged.</p>
            ) : (
              orders.map((o) => (
                <div
                  key={o._id}
                  className="p-4 rounded-2xl bg-cyber-950 border border-cyber-800 space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between font-mono">
                    <span>
                      Order <span className="text-cyber-cyan">{o._id}</span> by{' '}
                      <span className="text-slate-200 font-bold">{o.user?.name}</span>
                    </span>
                    <Badge
                      variant={o.orderStatus === 'Delivered' ? 'neon' : 'purple'}
                    >
                      {o.orderStatus}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-slate-400 font-mono">
                    <span>Total: ${o.totalPrice?.toFixed(2)}</span>
                    {o.orderStatus !== 'Delivered' && (
                      <button
                        onClick={() => handleMarkDelivered(o._id)}
                        className="px-3 py-1 bg-cyber-neon/15 border border-cyber-neon text-cyber-neon rounded-lg font-mono text-[11px] hover:bg-cyber-neon hover:text-cyber-950 transition-all"
                      >
                        Mark Delivered
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminModal;
