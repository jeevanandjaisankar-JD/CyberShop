import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Navbar from './components/layout/Navbar';
import Hero from './components/layout/Hero';
import Footer from './components/layout/Footer';
import FilterBar from './components/products/FilterBar';
import ProductGrid from './components/products/ProductGrid';
import ProductModal from './components/products/ProductModal';
import CartDrawer from './components/cart/CartDrawer';
import CheckoutModal from './components/cart/CheckoutModal';
import WishlistDrawer from './components/wishlist/WishlistDrawer';
import AuthModal from './components/auth/AuthModal';
import OrdersModal from './components/orders/OrdersModal';
import AdminModal from './components/admin/AdminModal';
import api from './api/client';
import { useToast } from './context/ToastContext';
import { useWishlist } from './context/WishlistContext';

const DEFAULT_FILTERS = {
  category: 'all',
  sort: 'newest',
  inStockOnly: false,
};

const App = () => {
  const catalogRef = useRef(null);
  const { showToast } = useToast();
  const { setIsWishlistOpen } = useWishlist();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.get('/products', {
        params: {
          limit: 100,
          keyword: searchQuery.trim() || undefined,
          category: filters.category,
          sort: filters.sort,
        },
      });

      const catalog = response.data?.data || [];
      setProducts(
        filters.inStockOnly
          ? catalog.filter((product) => product.countInStock > 0)
          : catalog
      );
    } catch (error) {
      setProducts([]);
      showToast(
        error.response?.data?.message || 'Unable to reach the product grid. Is the API online?',
        'error'
      );
    } finally {
      setLoading(false);
    }
  }, [filters.category, filters.inStockOnly, filters.sort, searchQuery, showToast]);

  useEffect(() => {
    const debounce = window.setTimeout(loadProducts, 250);
    return () => window.clearTimeout(debounce);
  }, [loadProducts, refreshKey]);

  const resetFilters = () => {
    setSearchQuery('');
    setFilters(DEFAULT_FILTERS);
  };

  const refreshCatalog = () => setRefreshKey((value) => value + 1);

  const exploreCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSearchSubmit = () => {
    exploreCatalog();
    refreshCatalog();
  };

  const resultsLabel = useMemo(() => products.length, [products]);

  return (
    <div className="min-h-screen bg-cyber-950 text-slate-100">
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
        onOpenOrders={() => setIsOrdersOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
      />

      <main>
        <Hero onExploreClick={exploreCatalog} />

        <section ref={catalogRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-cyber-cyan mb-2">
                Grid inventory // live catalog
              </p>
              <h2 className="font-orbitron font-extrabold text-2xl sm:text-3xl text-white">
                FIND YOUR NEXT <span className="text-cyber-cyan">UPGRADE</span>
              </h2>
              <p className="mt-2 text-sm text-slate-400 max-w-2xl">
                Filter the active hardware feed, inspect specifications, and queue your gear for encrypted checkout.
              </p>
            </div>
            <button
              onClick={refreshCatalog}
              className="self-start md:self-auto px-4 py-2 rounded-xl border border-cyber-700 text-xs font-mono text-slate-300 hover:text-cyber-cyan hover:border-cyber-cyan/50 transition-colors"
            >
              REFRESH FEED
            </button>
          </div>

          <FilterBar
            selectedCategory={filters.category}
            onSelectCategory={(category) => setFilters((current) => ({ ...current, category }))}
            sortBy={filters.sort}
            onSelectSort={(sort) => setFilters((current) => ({ ...current, sort }))}
            inStockOnly={filters.inStockOnly}
            onToggleInStock={() => setFilters((current) => ({ ...current, inStockOnly: !current.inStockOnly }))}
            onResetFilters={resetFilters}
            totalResults={loading ? '...' : resultsLabel}
          />

          <ProductGrid
            products={products}
            loading={loading}
            onSelectProduct={setSelectedProduct}
            onResetFilters={resetFilters}
          />
        </section>
      </main>

      <Footer />

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onReviewAdded={refreshCatalog}
        />
      )}
      <CartDrawer onProceedToCheckout={() => setIsCheckoutOpen(true)} />
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        onOrderSuccess={refreshCatalog}
      />
      <WishlistDrawer onSelectProduct={setSelectedProduct} />
      <AuthModal />
      <OrdersModal isOpen={isOrdersOpen} onClose={() => setIsOrdersOpen(false)} />
      <AdminModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        onProductCreated={refreshCatalog}
      />
    </div>
  );
};

export default App;
