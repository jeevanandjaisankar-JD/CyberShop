import React, { useState } from 'react';
import {
  X,
  Star,
  ShoppingBag,
  Heart,
  Shield,
  Truck,
  RotateCcw,
  CheckCircle2,
  Send,
  Plus,
  Minus,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import api from '../../api/client';
import Badge from '../ui/Badge';

const ProductModal = ({ product, onClose, onReviewAdded }) => {
  const [selectedImage, setSelectedImage] = useState(
    product.images?.[0] || 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80'
  );
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState('specs'); // 'specs' | 'reviews'

  // Review Form state
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { user, isAuthenticated, openLoginModal } = useAuth();
  const { showToast } = useToast();

  const isFavorite = isInWishlist(product._id);
  const isOutOfStock = product.countInStock <= 0;
  const hasDiscount = product.discountPrice > 0 && product.discountPrice < product.price;
  const currentPrice = hasDiscount ? product.discountPrice : product.price;

  const handleAddToCart = () => {
    if (!isOutOfStock) {
      addToCart(product, qty);
      onClose();
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      openLoginModal();
      return;
    }
    if (!comment.trim()) {
      showToast('Please provide a review description', 'error');
      return;
    }

    setSubmittingReview(true);
    try {
      await api.post(`/products/${product._id}/reviews`, {
        rating,
        comment,
      });
      showToast('Review submitted to CyberShop Network!', 'success');
      setComment('');
      if (onReviewAdded) onReviewAdded();
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to submit review';
      showToast(message, 'error');
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cyber-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-4xl max-h-[90vh] bg-cyber-900 border border-cyber-700 rounded-3xl shadow-2xl overflow-y-auto z-10 p-6 md:p-8 text-slate-200 cyber-grid"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-cyber-800 text-slate-400 hover:text-white hover:bg-cyber-700 transition-colors z-20"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Left Column - Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-cyber-950 border border-cyber-800">
              <img
                src={selectedImage}
                alt={product.title}
                className="w-full h-full object-cover"
              />
              {hasDiscount && (
                <div className="absolute top-3 left-3">
                  <Badge variant="pink">
                    SAVE ${(product.price - product.discountPrice).toFixed(0)}
                  </Badge>
                </div>
              )}
            </div>

            {/* Thumbnail selector */}
            {product.images && product.images.length > 1 && (
              <div className="flex space-x-3 overflow-x-auto pb-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(img)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                      selectedImage === img
                        ? 'border-cyber-cyan shadow-glow-cyan scale-105'
                        : 'border-cyber-800 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column - Product Meta & Actions */}
          <div className="space-y-5">
            {/* Header info */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase tracking-widest text-cyber-cyan">
                  {product.brand} // {product.category}
                </span>
                <button
                  onClick={() => toggleWishlist(product)}
                  className={`p-2 rounded-xl border transition-all ${
                    isFavorite
                      ? 'bg-cyber-pink/20 border-cyber-pink text-cyber-pink shadow-glow-pink'
                      : 'bg-cyber-800 border-cyber-700 text-slate-400 hover:text-cyber-pink'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isFavorite ? 'fill-cyber-pink' : ''}`} />
                </button>
              </div>

              <h2 className="font-orbitron font-bold text-2xl text-white">
                {product.title}
              </h2>

              {/* Rating */}
              <div className="flex items-center space-x-2 mt-2">
                <div className="flex items-center text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.round(product.rating || 5)
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-slate-600'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-mono text-slate-400">
                  {product.rating?.toFixed(1) || '5.0'} ({product.numReviews || 0} reviews)
                </span>
              </div>
            </div>

            {/* Price & Stock */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-cyber-950/80 border border-cyber-800">
              <div>
                {hasDiscount && (
                  <p className="text-xs text-slate-500 line-through font-mono">
                    ${product.price.toFixed(2)}
                  </p>
                )}
                <p className="font-orbitron font-extrabold text-2xl text-cyber-cyan">
                  ${currentPrice.toFixed(2)}
                </p>
              </div>

              <div>
                {isOutOfStock ? (
                  <span className="px-3 py-1 rounded-lg bg-red-950 border border-red-500/50 text-xs font-mono text-red-400">
                    OUT OF STOCK
                  </span>
                ) : (
                  <span className="px-3 py-1 rounded-lg bg-cyber-neon/10 border border-cyber-neon/30 text-xs font-mono text-cyber-neon">
                    {product.countInStock} UNITS IN STOCK
                  </span>
                )}
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-slate-300 leading-relaxed font-normal">
              {product.description}
            </p>

            {/* Quantity Selector & Add to Cart */}
            {!isOutOfStock && (
              <div className="flex items-center space-x-4 pt-2">
                <div className="flex items-center space-x-2 bg-cyber-950 border border-cyber-700 rounded-xl p-1">
                  <button
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-cyber-800 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-mono font-bold text-sm text-white">
                    {qty}
                  </span>
                  <button
                    onClick={() => setQty(Math.min(product.countInStock, qty + 1))}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-cyber-800 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="flex-1 flex items-center justify-center space-x-2 py-3.5 px-6 rounded-xl bg-cyber-cyan text-cyber-950 font-orbitron font-bold text-sm uppercase tracking-wider hover:shadow-glow-cyan hover:brightness-110 active:scale-95 transition-all"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Cart (${(currentPrice * qty).toFixed(2)})</span>
                </button>
              </div>
            )}

            {/* Perks */}
            <div className="grid grid-cols-2 gap-3 pt-3 text-xs font-mono text-slate-400 border-t border-cyber-800">
              <div className="flex items-center space-x-2">
                <Truck className="w-4 h-4 text-cyber-cyan" />
                <span>Instant Drone Drop</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4 text-cyber-neon" />
                <span>2-Year Cyber Warranty</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Tabs: Specifications & Customer Reviews */}
        <div className="mt-10 pt-8 border-t border-cyber-800">
          <div className="flex items-center space-x-4 mb-6">
            <button
              onClick={() => setActiveTab('specs')}
              className={`pb-2 text-sm font-orbitron font-bold uppercase tracking-wider border-b-2 transition-all ${
                activeTab === 'specs'
                  ? 'border-cyber-cyan text-cyber-cyan'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Hardware Specifications
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`pb-2 text-sm font-orbitron font-bold uppercase tracking-wider border-b-2 transition-all ${
                activeTab === 'reviews'
                  ? 'border-cyber-cyan text-cyber-cyan'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Field Reviews ({product.reviews?.length || 0})
            </button>
          </div>

          {/* Specs Content */}
          {activeTab === 'specs' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {product.specs && product.specs.length > 0 ? (
                product.specs.map((spec, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-3 rounded-xl bg-cyber-950/60 border border-cyber-800 text-xs font-mono"
                  >
                    <span className="text-slate-400">{spec.key}</span>
                    <span className="text-slate-200 font-semibold">{spec.value}</span>
                  </div>
                ))
              ) : (
                <p className="text-xs font-mono text-slate-500 col-span-2">
                  No technical specifications listed for this item.
                </p>
              )}
            </div>
          )}

          {/* Reviews Content */}
          {activeTab === 'reviews' && (
            <div className="space-y-6">
              {/* Existing reviews */}
              <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                {product.reviews && product.reviews.length > 0 ? (
                  product.reviews.map((rev, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl bg-cyber-950/70 border border-cyber-800 text-xs space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-200">{rev.name}</span>
                        <div className="flex text-amber-400">
                          {[...Array(5)].map((_, idx) => (
                            <Star
                              key={idx}
                              className={`w-3 h-3 ${
                                idx < rev.rating ? 'fill-amber-400' : 'text-slate-700'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-slate-300 font-normal">{rev.comment}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-xs font-mono text-slate-500">
                    No field reviews logged yet. Be the first operator to review this gear!
                  </p>
                )}
              </div>

              {/* Add review form */}
              <form onSubmit={handleReviewSubmit} className="p-4 rounded-2xl bg-cyber-950 border border-cyber-800 space-y-3">
                <h4 className="font-orbitron font-bold text-xs uppercase text-slate-200">
                  Log Field Telemetry / Review
                </h4>
                <div className="flex items-center space-x-3">
                  <span className="text-xs font-mono text-slate-400">Rating:</span>
                  <select
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className="bg-cyber-900 border border-cyber-700 rounded-lg px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-cyber-cyan"
                  >
                    <option value={5}>5 Stars - Elite Cyber Gear</option>
                    <option value={4}>4 Stars - High Performance</option>
                    <option value={3}>3 Stars - Standard Operational</option>
                    <option value={2}>2 Stars - Suboptimal</option>
                    <option value={1}>1 Star - Compromised</option>
                  </select>
                </div>

                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Provide operator feedback on ergonomics, telemetry, and performance..."
                  rows={3}
                  className="w-full bg-cyber-900 border border-cyber-700 rounded-xl p-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyber-cyan"
                />

                <button
                  type="submit"
                  disabled={submittingReview}
                  className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-cyber-cyan text-cyber-950 font-orbitron font-bold text-xs uppercase tracking-wider hover:shadow-glow-cyan disabled:opacity-50 transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{submittingReview ? 'Transmitting...' : 'Submit Review'}</span>
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
