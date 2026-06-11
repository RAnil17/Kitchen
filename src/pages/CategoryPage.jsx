import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS, getProductsByCategory, formatPrice, getAllBrands } from '../data/products';
import { CATEGORIES } from '../data/categories';
import ProductCard from '../components/products/ProductCard';

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Best Rated' },
  { value: 'savings', label: 'Biggest Savings' },
  { value: 'newest', label: 'Newest First' },
];

export default function CategoryPage() {
  const { category } = useParams();
  const currentCategory = CATEGORIES.find((c) => c.id === category);

  const [sortBy, setSortBy] = useState('featured');
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(200000);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid');

  const baseProducts = category ? getProductsByCategory(category) : PRODUCTS;
  const allBrandsInCat = [...new Set(baseProducts.map((p) => p.brand))].sort();

  const filtered = useMemo(() => {
    let list = [...baseProducts];
    if (selectedBrands.length) list = list.filter((p) => selectedBrands.includes(p.brand));
    list = list.filter((p) => p.ourPrice >= minPrice && p.ourPrice <= maxPrice);
    if (minRating > 0) list = list.filter((p) => p.rating >= minRating);
    if (inStockOnly) list = list.filter((p) => p.inStock);

    if (sortBy === 'price-asc') list.sort((a, b) => a.ourPrice - b.ourPrice);
    else if (sortBy === 'price-desc') list.sort((a, b) => b.ourPrice - a.ourPrice);
    else if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'savings') list.sort((a, b) => b.savings - a.savings);

    return list;
  }, [baseProducts, selectedBrands, minPrice, maxPrice, minRating, inStockOnly, sortBy]);

  const toggleBrand = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const resetFilters = () => {
    setSelectedBrands([]);
    setMinPrice(0);
    setMaxPrice(200000);
    setMinRating(0);
    setInStockOnly(false);
    setSortBy('featured');
  };

  const activeFilterCount = selectedBrands.length + (minRating > 0 ? 1 : 0) + (inStockOnly ? 1 : 0) +
    (minPrice > 0 || maxPrice < 200000 ? 1 : 0);

  // Sidebar content
  const Filters = () => (
    <div className="space-y-6">
      {/* Category links */}
      <div>
        <p className="text-[10px] tracking-[0.25em] uppercase font-semibold text-gray-400 mb-3">Category</p>
        <div className="space-y-1">
          <Link
            to="/products"
            className={`block px-3 py-2 text-xs transition-colors ${!category ? 'bg-[#1A1A1A] text-white font-semibold' : 'text-gray-600 hover:text-[#1A1A1A] hover:bg-gray-50'}`}
          >
            All Appliances ({PRODUCTS.length})
          </Link>
          {CATEGORIES.map((cat) => {
            const realCount = PRODUCTS.filter(p => p.category === cat.id).length;
            return (
              <Link
                key={cat.id}
                to={`/products/${cat.id}`}
                className={`flex items-center justify-between px-3 py-2 text-xs transition-colors ${category === cat.id ? 'bg-[#1A1A1A] text-white font-semibold' : 'text-gray-600 hover:text-[#1A1A1A] hover:bg-gray-50'}`}
              >
                <span>{cat.icon} {cat.label}</span>
                <span className="opacity-60">{realCount}</span>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="h-px bg-gray-100" />

      {/* Brand filter */}
      <div>
        <p className="text-[10px] tracking-[0.25em] uppercase font-semibold text-gray-400 mb-3">Brand</p>
        <div className="space-y-2">
          {allBrandsInCat.map((brand) => (
            <label key={brand} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={() => toggleBrand(brand)}
                className="w-4 h-4 border border-gray-300 accent-[#C9A96E] cursor-pointer"
              />
              <span className="text-xs text-gray-600 group-hover:text-[#1A1A1A] transition-colors">{brand}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="h-px bg-gray-100" />

      {/* Price range */}
      <div>
        <p className="text-[10px] tracking-[0.25em] uppercase font-semibold text-gray-400 mb-3">Price Range</p>
        <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
          <span>{formatPrice(minPrice)}</span>
          <span>{formatPrice(maxPrice)}</span>
        </div>
        <input
          type="range"
          min="0"
          max="200000"
          step="5000"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full"
        />
        <div className="flex gap-2 mt-3">
          <input
            type="number"
            value={minPrice}
            onChange={(e) => setMinPrice(Number(e.target.value))}
            className="w-1/2 border border-gray-200 px-2 py-1.5 text-xs focus:outline-none focus:border-[#C9A96E]"
            placeholder="Min"
          />
          <input
            type="number"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-1/2 border border-gray-200 px-2 py-1.5 text-xs focus:outline-none focus:border-[#C9A96E]"
            placeholder="Max"
          />
        </div>
      </div>

      <div className="h-px bg-gray-100" />

      {/* Rating filter */}
      <div>
        <p className="text-[10px] tracking-[0.25em] uppercase font-semibold text-gray-400 mb-3">Min. Rating</p>
        <div className="space-y-1.5">
          {[4.5, 4.0, 3.5, 0].map((r) => (
            <button
              key={r}
              onClick={() => setMinRating(r)}
              className={`flex items-center gap-2 w-full px-2 py-1.5 text-left transition-colors ${minRating === r ? 'bg-[#C9A96E]/10' : 'hover:bg-gray-50'}`}
            >
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <svg key={s} className={`w-3 h-3 ${s <= r ? 'text-[#C9A96E]' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-[10px] text-gray-500">{r > 0 ? `${r}+ & up` : 'All Ratings'}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="h-px bg-gray-100" />

      {/* In stock toggle */}
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-600 font-medium">In Stock Only</span>
        <button
          onClick={() => setInStockOnly(!inStockOnly)}
          className={`relative w-10 h-5 transition-colors duration-300 ${inStockOnly ? 'bg-[#C9A96E]' : 'bg-gray-200'}`}
        >
          <span className={`absolute top-0.5 w-4 h-4 bg-white transition-transform duration-300 ${inStockOnly ? 'translate-x-5' : 'translate-x-0.5'}`} />
        </button>
      </div>

      {/* Reset */}
      {activeFilterCount > 0 && (
        <button
          onClick={resetFilters}
          className="w-full text-center text-xs text-red-500 hover:text-red-600 border border-red-200 hover:border-red-400 py-2 transition-colors"
        >
          Clear All Filters ({activeFilterCount})
        </button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8F6F2]">
      {/* Page Header */}
      <div className="bg-[#1A1A1A] text-white py-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-2 text-white/30 text-[10px] tracking-wider uppercase mb-5">
            <Link to="/" className="hover:text-white/60 transition-colors">Home</Link>
            <span>/</span>
            <Link to="/products" className="hover:text-white/60 transition-colors">Products</Link>
            {currentCategory && (
              <>
                <span>/</span>
                <span className="text-[#C9A96E]">{currentCategory.label}</span>
              </>
            )}
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="font-display text-4xl md:text-5xl font-light">
                {currentCategory ? currentCategory.label : 'All Kitchen Appliances'}
              </h1>
              {currentCategory && (
                <p className="text-white/40 text-sm mt-2 font-light">{currentCategory.description}</p>
              )}
            </div>
            <div className="text-[#C9A96E] text-sm font-medium shrink-0">{filtered.length} products</div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* ── Sidebar ── */}
          <aside className="hidden lg:block w-56 shrink-0 sticky top-[88px] self-start max-h-[calc(100vh-100px)] overflow-y-auto scrollbar-hide">
            <Filters />
          </aside>

          {/* ── Main content ── */}
          <div className="flex-1 min-w-0">
            {/* Sort + controls bar */}
            <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
              <div className="flex items-center gap-3">
                {/* Mobile filter button */}
                <button
                  className="lg:hidden flex items-center gap-1.5 border border-gray-200 bg-white px-3 py-2 text-xs font-medium"
                  onClick={() => setSidebarOpen(true)}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
                  </svg>
                  Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
                </button>

                {/* Active filter pills */}
                {selectedBrands.map((brand) => (
                  <button key={brand} onClick={() => toggleBrand(brand)}
                    className="hidden sm:flex items-center gap-1 bg-[#1A1A1A] text-white text-[10px] px-2.5 py-1 font-medium"
                  >
                    {brand} ×
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3 ml-auto">
                {/* Sort */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-gray-200 bg-white px-3 py-2 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C9A96E]"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>

                {/* View mode */}
                <div className="hidden sm:flex border border-gray-200 bg-white">
                  <button onClick={() => setViewMode('grid')} className={`p-2 transition-colors ${viewMode === 'grid' ? 'bg-[#1A1A1A] text-white' : 'text-gray-400 hover:text-[#1A1A1A]'}`}>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
                    </svg>
                  </button>
                  <button onClick={() => setViewMode('list')} className={`p-2 transition-colors ${viewMode === 'list' ? 'bg-[#1A1A1A] text-white' : 'text-gray-400 hover:text-[#1A1A1A]'}`}>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Results */}
            {filtered.length > 0 ? (
              <div className={viewMode === 'grid'
                ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5'
                : 'flex flex-col gap-4'
              }>
                {filtered.map((p) => <ProductCard key={p.id} product={p} compact={viewMode === 'list'} />)}
              </div>
            ) : (
              <div className="text-center py-24 bg-white border border-gray-100">
                <p className="text-4xl mb-4">🔍</p>
                <h3 className="font-display text-2xl font-light text-[#1A1A1A] mb-2">No products found</h3>
                <p className="text-gray-400 text-sm mb-6">Try adjusting your filters or search a different category.</p>
                <button onClick={resetFilters} className="btn-primary">Clear Filters</button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/40" onClick={() => setSidebarOpen(false)} />
          <div className="relative w-72 bg-white ml-auto h-full overflow-y-auto p-6 animate-slide-in-right">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-semibold text-sm tracking-wider uppercase">Filters</h2>
              <button onClick={() => setSidebarOpen(false)} className="text-gray-400 hover:text-gray-600">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <Filters />
          </div>
        </div>
      )}
    </div>
  );
}
