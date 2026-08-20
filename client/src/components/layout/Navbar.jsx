import React, { useState } from 'react';
import {
  ShoppingBag,
  Heart,
  User,
  Search,
  SlidersHorizontal,
  LogOut,
  Package,
  ShieldCheck,
  Zap,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

const Navbar = ({
  searchQuery,
  setSearchQuery,
  onSearchSubmit,
  onOpenOrders,
  onOpenAdmin,
  onOpenWishlist,
}) => {
  const { user, isAuthenticated, isAdmin, logout, openLoginModal } = useAuth();
  const { itemsCount, setIsCartOpen, totalPrice } = useCart();
  const { wishlistCount } = useWishlist();
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchKeyPress = (e) => {
    if (e.key === 'Enter') {
      onSearchSubmit();
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-cyber-700/60 bg-cyber-950/90 backdrop-blur-xl transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyber-cyan via-cyber-purple to-cyber-pink p-[2px] shadow-glow-cyan group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-cyber-950 rounded-[10px] flex items-center justify-center">
                <Zap className="w-5 h-5 text-cyber-cyan animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-1">
                <span className="font-orbitron font-extrabold text-2xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-slate-100 to-cyber-pink">
                  CYBER
                </span>
                <span className="font-orbitron font-bold text-2xl text-cyber-cyan">
                  SHOP
                </span>
              </div>
              <p className="text-[10px] uppercase font-mono tracking-widest text-slate-400">
                [GRID//ONLINE 2026]
              </p>
            </div>
          </div>

          {/* Search Bar (Desktop) */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full group">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearchKeyPress}
                placeholder="Search neural rigs, cyberdecks, AR gear..."
                className="w-full bg-cyber-900 border border-cyber-700/80 rounded-xl py-2.5 pl-11 pr-10 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyber-cyan focus:ring-1 focus:ring-cyber-cyan focus:shadow-glow-cyan transition-all"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5 group-focus-within:text-cyber-cyan transition-colors" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-3.5 text-slate-500 hover:text-slate-200"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Action Icons */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Wishlist Button */}
            <button
              onClick={onOpenWishlist}
              className="relative p-2.5 rounded-xl bg-cyber-900/80 border border-cyber-700/60 text-slate-300 hover:text-cyber-pink hover:border-cyber-pink/40 hover:shadow-glow-pink transition-all"
              title="Saved Gear"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-cyber-pink text-white font-bold text-[10px] rounded-full flex items-center justify-center shadow-glow-pink animate-bounce">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center space-x-2 px-3.5 py-2.5 rounded-xl bg-cyber-cyan/10 border border-cyber-cyan/40 text-cyber-cyan hover:bg-cyber-cyan/20 hover:shadow-glow-cyan transition-all"
              title="View Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="hidden sm:inline font-mono font-bold text-xs">
                ${totalPrice > 0 ? totalPrice.toFixed(2) : '0.00'}
              </span>
              {itemsCount > 0 && (
                <span className="w-5 h-5 bg-cyber-cyan text-cyber-950 font-extrabold text-[11px] rounded-full flex items-center justify-center shadow-[0_0_10px_#00f0ff]">
                  {itemsCount}
                </span>
              )}
            </button>

            {/* User Profile / Auth */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center space-x-2 p-1.5 rounded-xl bg-cyber-900 border border-cyber-700/80 hover:border-cyber-cyan/50 transition-all"
                >
                  <img
                    src={user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80'}
                    alt={user?.name}
                    className="w-8 h-8 rounded-lg object-cover border border-cyber-cyan/40"
                  />
                  <span className="hidden lg:inline text-xs font-semibold text-slate-200 max-w-[90px] truncate">
                    {user?.name}
                  </span>
                </button>

                {/* Dropdown Menu */}
                {userDropdownOpen && (
                  <div
                    className="absolute right-0 mt-2 w-56 bg-cyber-900/95 border border-cyber-700/80 rounded-2xl shadow-2xl p-2 z-50 backdrop-blur-2xl animate-in fade-in zoom-in-95 duration-150"
                    onMouseLeave={() => setUserDropdownOpen(false)}
                  >
                    <div className="px-3 py-2 border-b border-cyber-800">
                      <p className="text-xs text-slate-400 font-mono uppercase tracking-wider">
                        Authenticated
                      </p>
                      <p className="text-sm font-semibold text-slate-100 truncate">
                        {user?.name}
                      </p>
                      <p className="text-xs text-cyber-cyan font-mono truncate">
                        {user?.email}
                      </p>
                      {isAdmin && (
                        <span className="inline-block mt-1 px-2 py-0.5 bg-cyber-purple/20 border border-cyber-purple/40 text-cyber-purple text-[10px] font-bold rounded uppercase">
                          Admin Node
                        </span>
                      )}
                    </div>

                    <div className="py-1 space-y-1">
                      <button
                        onClick={() => {
                          setUserDropdownOpen(false);
                          onOpenOrders();
                        }}
                        className="w-full flex items-center space-x-2 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-cyber-800 rounded-lg transition-colors"
                      >
                        <Package className="w-4 h-4 text-cyber-cyan" />
                        <span>My Orders</span>
                      </button>

                      {isAdmin && (
                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            onOpenAdmin();
                          }}
                          className="w-full flex items-center space-x-2 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-cyber-800 rounded-lg transition-colors"
                        >
                          <ShieldCheck className="w-4 h-4 text-cyber-purple" />
                          <span>Admin Control Panel</span>
                        </button>
                      )}

                      <button
                        onClick={() => {
                          setUserDropdownOpen(false);
                          logout();
                        }}
                        className="w-full flex items-center space-x-2 px-3 py-2 text-xs font-medium text-cyber-pink hover:bg-cyber-pink/10 rounded-lg transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Disconnect</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={openLoginModal}
                className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyber-cyan to-blue-600 text-cyber-950 font-orbitron font-bold text-xs uppercase tracking-wider hover:shadow-glow-cyan hover:brightness-110 active:scale-95 transition-all"
              >
                <User className="w-4 h-4" />
                <span>Connect</span>
              </button>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-cyber-800 animate-in slide-in-from-top-4">
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearchKeyPress}
                placeholder="Search neural rigs, cyberdecks..."
                className="w-full bg-cyber-900 border border-cyber-700 rounded-xl py-2 pl-10 pr-4 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyber-cyan"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
