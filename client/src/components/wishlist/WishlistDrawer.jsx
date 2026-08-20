import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

const WishlistDrawer = ({ onSelectProduct }) => {
  const { wishlist, isWishlistOpen, setIsWishlistOpen, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (!isWishlistOpen) return null;

  const viewProduct = (product) => {
    setIsWishlistOpen(false);
    onSelectProduct(product);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <button
        aria-label="Close wishlist"
        className="absolute inset-0 bg-cyber-950/80 backdrop-blur-sm"
        onClick={() => setIsWishlistOpen(false)}
      />
      <aside className="absolute inset-y-0 right-0 w-full max-w-md bg-cyber-900 border-l border-cyber-700 shadow-2xl cyber-grid flex flex-col">
        <header className="p-6 border-b border-cyber-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-cyber-pink/20 border border-cyber-pink/60 flex items-center justify-center">
              <Heart className="w-5 h-5 text-cyber-pink fill-cyber-pink" />
            </div>
            <div>
              <h2 className="font-orbitron font-bold text-lg text-white">SAVED GEAR</h2>
              <p className="text-[11px] font-mono text-slate-400">{wishlist.length} UNIT{wishlist.length === 1 ? '' : 'S'} BOOKMARKED</p>
            </div>
          </div>
          <button onClick={() => setIsWishlistOpen(false)} className="p-2 rounded-xl bg-cyber-800 text-slate-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-6 space-y-3">
          {wishlist.length === 0 ? (
            <div className="py-20 text-center space-y-3">
              <Heart className="w-10 h-10 mx-auto text-slate-600" />
              <p className="font-orbitron font-bold text-slate-300">NO SAVED GEAR YET</p>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">Use the heart on any item to keep it within your active hardware shortlist.</p>
            </div>
          ) : (
            wishlist.map((product) => {
              const price = product.discountPrice > 0 && product.discountPrice < product.price
                ? product.discountPrice
                : product.price;
              const isOutOfStock = product.countInStock <= 0;

              return (
                <article key={product._id} className="flex gap-3 p-3 rounded-2xl bg-cyber-950/80 border border-cyber-800">
                  <button onClick={() => viewProduct(product)} className="flex-shrink-0">
                    <img src={product.images?.[0] || 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=300&q=80'} alt={product.title} className="w-16 h-16 object-cover rounded-xl border border-cyber-800" />
                  </button>
                  <div className="min-w-0 flex-1">
                    <button onClick={() => viewProduct(product)} className="text-left">
                      <p className="font-orbitron font-bold text-xs text-white truncate">{product.title}</p>
                      <p className="font-mono text-xs text-cyber-cyan mt-1">${Number(price).toFixed(2)}</p>
                    </button>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        onClick={() => addToCart(product)}
                        disabled={isOutOfStock}
                        className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-[10px] font-mono font-bold bg-cyber-cyan/15 border border-cyber-cyan/40 text-cyber-cyan hover:bg-cyber-cyan hover:text-cyber-950 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                      >
                        <ShoppingBag className="w-3 h-3" /> ADD
                      </button>
                      <button onClick={() => toggleWishlist(product)} className="p-1.5 text-slate-500 hover:text-cyber-pink transition-colors" aria-label={`Remove ${product.title} from saved gear`}>
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </aside>
    </div>
  );
};

export default WishlistDrawer;
