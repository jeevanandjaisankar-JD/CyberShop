import React from 'react';
import { Star, ShoppingBag, Heart, Eye } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import Badge from '../ui/Badge';

const ProductCard = ({ product, onSelectProduct }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const isFavorite = isInWishlist(product._id);
  const isOutOfStock = product.countInStock <= 0;
  const hasDiscount = product.discountPrice > 0 && product.discountPrice < product.price;
  const currentPrice = hasDiscount ? product.discountPrice : product.price;

  const handleQuickAdd = (e) => {
    e.stopPropagation();
    if (!isOutOfStock) {
      addToCart(product, 1);
    }
  };

  const handleWishlistClick = (e) => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <div
      onClick={() => onSelectProduct(product)}
      className="group relative rounded-2xl bg-cyber-900/90 border border-cyber-700/60 hover:border-cyber-cyan/60 hover:shadow-glow-cyan p-4 transition-all duration-300 flex flex-col justify-between cursor-pointer backdrop-blur-md"
    >
      <div>
        {/* Top Badges & Wishlist */}
        <div className="relative aspect-square rounded-xl overflow-hidden bg-cyber-950 mb-4">
          <img
            src={product.images?.[0] || 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80'}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-cyber-950/80 via-transparent to-transparent opacity-60" />

          {/* Top Left Tags */}
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
            {hasDiscount && (
              <Badge variant="pink">
                SAVE ${(product.price - product.discountPrice).toFixed(0)}
              </Badge>
            )}
            {product.isFeatured && <Badge variant="cyan">FEATURED</Badge>}
          </div>

          {/* Top Right Wishlist Toggle */}
          <button
            onClick={handleWishlistClick}
            className={`absolute top-2.5 right-2.5 p-2 rounded-xl backdrop-blur-md border transition-all z-10 ${
              isFavorite
                ? 'bg-cyber-pink/20 border-cyber-pink text-cyber-pink shadow-glow-pink'
                : 'bg-cyber-950/70 border-cyber-700 text-slate-300 hover:text-cyber-pink hover:border-cyber-pink/50'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-cyber-pink' : ''}`} />
          </button>

          {/* Stock Status Indicator */}
          <div className="absolute bottom-2.5 left-2.5 z-10">
            {isOutOfStock ? (
              <span className="px-2 py-0.5 rounded bg-red-950/80 border border-red-500/50 text-[10px] font-mono text-red-400">
                OUT OF STOCK
              </span>
            ) : product.countInStock <= 5 ? (
              <span className="px-2 py-0.5 rounded bg-amber-950/80 border border-amber-500/50 text-[10px] font-mono text-amber-400 animate-pulse">
                ONLY {product.countInStock} LEFT
              </span>
            ) : (
              <span className="px-2 py-0.5 rounded bg-cyber-950/80 border border-cyber-neon/40 text-[10px] font-mono text-cyber-neon">
                IN STOCK ({product.countInStock})
              </span>
            )}
          </div>
        </div>

        {/* Brand & Category */}
        <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-1">
          <span className="text-cyber-cyan uppercase truncate max-w-[120px]">
            {product.brand}
          </span>
          <span className="text-slate-500 truncate max-w-[100px]">
            {product.category}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-orbitron font-bold text-sm text-slate-100 group-hover:text-cyber-cyan line-clamp-2 transition-colors mb-2">
          {product.title}
        </h3>

        {/* Quick Specs (First 2 specs if available) */}
        {product.specs && product.specs.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {product.specs.slice(0, 2).map((spec, i) => (
              <span
                key={i}
                className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyber-800 text-slate-300 border border-cyber-700 truncate max-w-full"
              >
                {spec.key}: {spec.value}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Footer / Price & Add to Cart */}
      <div>
        {/* Rating */}
        <div className="flex items-center space-x-1.5 mb-3">
          <div className="flex items-center text-amber-400">
            <Star className="w-3.5 h-3.5 fill-amber-400" />
            <span className="ml-1 text-xs font-bold text-slate-200">
              {product.rating > 0 ? product.rating.toFixed(1) : 'New'}
            </span>
          </div>
          <span className="text-xs text-slate-500 font-mono">
            ({product.numReviews || 0})
          </span>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-cyber-800">
          <div>
            {hasDiscount && (
              <p className="text-xs text-slate-500 line-through font-mono">
                ${product.price.toFixed(2)}
              </p>
            )}
            <p className="font-orbitron font-bold text-lg text-white group-hover:text-cyber-cyan transition-colors">
              ${currentPrice.toFixed(2)}
            </p>
          </div>

          <button
            onClick={handleQuickAdd}
            disabled={isOutOfStock}
            className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-orbitron font-bold uppercase tracking-wider transition-all ${
              isOutOfStock
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                : 'bg-cyber-cyan/15 border border-cyber-cyan/50 text-cyber-cyan hover:bg-cyber-cyan hover:text-cyber-950 hover:shadow-glow-cyan active:scale-95'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
