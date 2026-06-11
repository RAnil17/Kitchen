import { useState } from 'react';
import { getBestSellers, PRODUCTS } from '../../data/products';
import ProductCard from '../products/ProductCard';
import { CATEGORIES } from '../../data/categories';

const FILTER_TABS = ['All', ...CATEGORIES.map(c => c.label)];
const FILTER_IDS = ['all', ...CATEGORIES.map(c => c.id)];

export default function BestSellers() {
  const [activeFilter, setActiveFilter] = useState('all');

  const products =
    activeFilter === 'all'
      ? PRODUCTS.slice(0, 6)
      : PRODUCTS.filter((p) => p.category === activeFilter).slice(0, 6);

  return (
    <section className="py-24 bg-white" id="products">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="section-label mb-4">Handpicked for You</p>
          <div className="divider-gold" />
          <h2 className="section-title mt-4">Best Sellers</h2>
          <p className="section-subtitle mt-4 max-w-xl mx-auto">
            Our most-loved appliances, chosen by hundreds of happy homeowners across India.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {FILTER_TABS.map((tab, idx) => (
            <button
              key={tab}
              onClick={() => setActiveFilter(FILTER_IDS[idx])}
              className={`px-5 py-2 text-[10px] tracking-[0.2em] uppercase font-medium transition-all duration-300 ${
                activeFilter === FILTER_IDS[idx]
                  ? 'bg-[#1A1A1A] text-white'
                  : 'bg-gray-50 text-gray-500 border border-gray-200 hover:border-[#1A1A1A] hover:text-[#1A1A1A]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-400 text-sm">No products in this category yet.</p>
            <p className="text-gray-300 text-xs mt-1">Check back soon or contact us.</p>
          </div>
        )}

        {/* View All CTA */}
        <div className="text-center mt-12">
          <a href="/products" className="btn-outline inline-block">
            View All Products
          </a>
        </div>
      </div>
    </section>
  );
}
