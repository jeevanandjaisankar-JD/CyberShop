import React from 'react';
import { Filter, RotateCcw, ArrowUpDown, Check } from 'lucide-react';

const CATEGORIES = [
  'All',
  'Cyberpunk Tech',
  'Wearables',
  'Components',
  'IoT & Security',
  'Accessories',
];

const SORT_OPTIONS = [
  { label: 'Newest Arrivals', value: 'newest' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Top Rated', value: 'top-rated' },
];

const FilterBar = ({
  selectedCategory,
  onSelectCategory,
  sortBy,
  onSelectSort,
  inStockOnly,
  onToggleInStock,
  onResetFilters,
  totalResults,
}) => {
  return (
    <div className="space-y-4 mb-8">
      {/* Category Pills & Top Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Category horizontal scrollable pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const isSelected =
              (cat === 'All' && (!selectedCategory || selectedCategory === 'all')) ||
              selectedCategory?.toLowerCase() === cat.toLowerCase();

            return (
              <button
                key={cat}
                onClick={() => onSelectCategory(cat === 'All' ? 'all' : cat)}
                className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-cyber-cyan text-cyber-950 font-bold shadow-glow-cyan'
                    : 'bg-cyber-900 border border-cyber-700/80 text-slate-300 hover:text-white hover:border-cyber-cyan/40'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Sort & In-Stock filter buttons */}
        <div className="flex items-center space-x-3 flex-shrink-0">
          {/* In-Stock Only Toggle */}
          <button
            onClick={onToggleInStock}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-mono border transition-all ${
              inStockOnly
                ? 'bg-cyber-neon/15 border-cyber-neon/50 text-cyber-neon shadow-glow-neon'
                : 'bg-cyber-900 border-cyber-700/80 text-slate-400 hover:text-slate-200'
            }`}
          >
            <div
              className={`w-3.5 h-3.5 rounded flex items-center justify-center border ${
                inStockOnly
                  ? 'border-cyber-neon bg-cyber-neon text-cyber-950'
                  : 'border-slate-500'
              }`}
            >
              {inStockOnly && <Check className="w-3 h-3 stroke-[3]" />}
            </div>
            <span>In Stock Only</span>
          </button>

          {/* Sort Dropdown */}
          <div className="relative flex items-center">
            <div className="flex items-center space-x-2 bg-cyber-900 border border-cyber-700/80 rounded-xl px-3 py-2 text-xs font-mono text-slate-200">
              <ArrowUpDown className="w-3.5 h-3.5 text-cyber-cyan" />
              <select
                value={sortBy}
                onChange={(e) => onSelectSort(e.target.value)}
                className="bg-transparent text-slate-100 text-xs font-mono focus:outline-none cursor-pointer pr-2"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value} className="bg-cyber-900 text-slate-100">
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Reset Filters */}
          <button
            onClick={onResetFilters}
            className="p-2 rounded-xl bg-cyber-900 border border-cyber-700/80 text-slate-400 hover:text-cyber-pink hover:border-cyber-pink/40 transition-all"
            title="Reset Filters"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Results Telemetry Banner */}
      <div className="flex items-center justify-between text-xs font-mono text-slate-400 px-1">
        <span>
          MATCHED HARDWARE: <span className="text-cyber-cyan font-bold">{totalResults}</span> UNITS
        </span>
        {selectedCategory && selectedCategory !== 'all' && (
          <span className="text-slate-400">
            FILTER: <span className="text-cyber-purple font-semibold uppercase">{selectedCategory}</span>
          </span>
        )}
      </div>
    </div>
  );
};

export default FilterBar;
