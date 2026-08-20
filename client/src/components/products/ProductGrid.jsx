import React from 'react';
import ProductCard from './ProductCard';
import { PackageOpen } from 'lucide-react';

const ProductGrid = ({ products, loading, onSelectProduct, onResetFilters }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="rounded-2xl bg-cyber-900/50 border border-cyber-800 p-4 animate-pulse space-y-4"
          >
            <div className="aspect-square bg-cyber-800/80 rounded-xl" />
            <div className="h-4 bg-cyber-800/80 rounded w-1/3" />
            <div className="h-5 bg-cyber-800/80 rounded w-3/4" />
            <div className="h-4 bg-cyber-800/80 rounded w-1/2" />
            <div className="h-8 bg-cyber-800/80 rounded mt-4" />
          </div>
        ))}
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="py-20 text-center rounded-3xl bg-cyber-900/40 border border-cyber-800/80 p-8">
        <div className="w-16 h-16 rounded-2xl bg-cyber-800/50 border border-cyber-700/50 flex items-center justify-center mx-auto mb-4 text-slate-500">
          <PackageOpen className="w-8 h-8" />
        </div>
        <h3 className="font-orbitron font-bold text-lg text-white mb-2">
          NO MATCHING CYBERNETIC HARDWARE FOUND
        </h3>
        <p className="text-sm text-slate-400 max-w-md mx-auto mb-6">
          Adjust your telemetry search keywords, category filters, or price constraints to discover active units.
        </p>
        <button
          onClick={onResetFilters}
          className="px-6 py-2.5 rounded-xl bg-cyber-cyan text-cyber-950 font-orbitron font-bold text-xs uppercase tracking-wider hover:shadow-glow-cyan transition-all"
        >
          Reset All Filters
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product._id}
          product={product}
          onSelectProduct={onSelectProduct}
        />
      ))}
    </div>
  );
};

export default ProductGrid;
