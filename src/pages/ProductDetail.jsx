import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductBySlug, getProductsByCategory, formatPrice, PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import { useQuote } from '../context/QuoteContext';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/products/ProductCard';

function StarRating({ rating, count }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-0.5">
        {[1,2,3,4,5].map((s) => (
          <svg key={s} className={`w-4 h-4 ${s <= Math.round(rating) ? 'text-[#C9A96E]' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <span className="text-gray-400 text-sm">({count} reviews)</span>
    </div>
  );
}

export default function ProductDetail() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  const [activeImg, setActiveImg] = useState(0);
  const [activeTab, setActiveTab] = useState('features');

  const { addToCart, isInCart } = useCart();
  const { addToQuote, isInQuote } = useQuote();
  const { toggle, isWishlisted } = useWishlist();

  if (!product) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 text-sm mb-4">Product not found</p>
          <Link to="/products" className="btn-primary">Browse All Products</Link>
        </div>
      </div>
    );
  }

  const related = getProductsByCategory(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  const discountPct = Math.round(((product.mrp - product.ourPrice) / product.mrp) * 100);

  return (
    <div className="min-h-screen bg-white pt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-gray-400 text-xs tracking-wider uppercase mb-8">
          <Link to="/" className="hover:text-[#1A1A1A] transition-colors">Home</Link>
          <span>/</span>
          <Link to={`/products/${product.category}`} className="hover:text-[#1A1A1A] transition-colors capitalize">
            {product.category.replace('-', ' ')}
          </Link>
          <span>/</span>
          <span className="text-[#1A1A1A]">{product.name}</span>
        </div>

        {/* Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          {/* Images */}
          <div>
            <div className="relative bg-[#F8F6F2] mb-4 overflow-hidden" style={{ aspectRatio: '1' }}>
              <img
                src={product.images[activeImg]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.badge && (
                <span className="absolute top-4 left-4 bg-[#1A1A1A] text-white text-[10px] px-3 py-1 tracking-widest uppercase">
                  {product.badge}
                </span>
              )}
              <span className="absolute top-4 right-4 bg-[#C9A96E] text-[#1A1A1A] text-[10px] px-3 py-1 tracking-wider font-bold">
                -{discountPct}% OFF
              </span>
              {/* Wishlist */}
              <button
                onClick={() => toggle(product.id)}
                className="absolute bottom-4 right-4 w-10 h-10 bg-white shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors"
              >
                <svg
                  className={`w-5 h-5 ${isWishlisted(product.id) ? 'text-red-500' : 'text-gray-400'}`}
                  fill={isWishlisted(product.id) ? 'currentColor' : 'none'}
                  viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
              </button>
            </div>
            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`w-20 h-20 overflow-hidden border-2 transition-all ${
                      activeImg === i ? 'border-[#C9A96E]' : 'border-gray-100 hover:border-gray-300'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <div className="text-[#C9A96E] text-xs tracking-[0.3em] uppercase font-medium mb-2">{product.brand}</div>
            <h1 className="font-display text-3xl md:text-4xl font-light text-[#1A1A1A] leading-tight mb-4">
              {product.name}
            </h1>
            <div className="mb-6">
              <StarRating rating={product.rating} count={product.reviewCount} />
            </div>

            {/* Pricing */}
            <div className="bg-[#F8F6F2] p-6 mb-6">
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="text-center border-r border-gray-200">
                  <div className="text-gray-400 text-[10px] tracking-widest uppercase mb-1">MRP</div>
                  <div className="text-gray-400 text-base line-through">{formatPrice(product.mrp)}</div>
                </div>
                <div className="text-center border-r border-gray-200">
                  <div className="text-gray-400 text-[10px] tracking-widest uppercase mb-1">Market Price</div>
                  <div className="text-gray-400 text-base line-through">{formatPrice(product.marketPrice)}</div>
                </div>
                <div className="text-center">
                  <div className="text-[#C9A96E] text-[10px] tracking-widest uppercase mb-1">Our Price</div>
                  <div className="text-[#1A1A1A] text-2xl font-bold">{formatPrice(product.ourPrice)}</div>
                </div>
              </div>
              <div className="border-t border-gray-200 pt-3 text-center">
                <span className="text-[#C9A96E] font-semibold text-sm">
                  You save {formatPrice(product.savings)} ({discountPct}% off MRP)
                </span>
              </div>
            </div>

            {/* Key Features */}
            <div className="mb-6">
              <div className="text-[10px] tracking-[0.25em] uppercase text-gray-400 mb-3">Key Features</div>
              <div className="space-y-2">
                {product.features.map((f) => (
                  <div key={f} className="flex items-center gap-3">
                    <svg className="w-4 h-4 text-[#C9A96E] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-600 text-sm">{f}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stock */}
            <div className="flex items-center gap-2 mb-6">
              <div className={`w-2 h-2 rounded-full ${product.inStock ? 'bg-green-500' : 'bg-red-400'}`} />
              <span className={`text-xs tracking-wider uppercase font-medium ${product.inStock ? 'text-green-600' : 'text-red-500'}`}>
                {product.inStock ? 'In Stock — Ready to Ship' : 'Out of Stock'}
              </span>
            </div>

            {/* CTAs */}
            <div className="space-y-3">
              <div className="flex gap-3">
                <button
                  onClick={() => addToCart(product)}
                  className={`flex-1 py-4 text-[11px] font-semibold tracking-widest uppercase transition-all duration-300 ${
                    isInCart(product.id)
                      ? 'bg-[#C9A96E] text-[#1A1A1A]'
                      : 'bg-[#1A1A1A] text-white hover:bg-[#C9A96E] hover:text-[#1A1A1A]'
                  }`}
                >
                  {isInCart(product.id) ? '✓ Added to Cart' : 'Add to Cart'}
                </button>
                <button
                  className="flex-1 py-4 text-[11px] font-semibold tracking-widest uppercase border-2 border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-all duration-300"
                >
                  Buy Now
                </button>
              </div>
              <button
                onClick={() => addToQuote(product)}
                className={`w-full py-3 text-[11px] font-medium tracking-widest uppercase transition-all duration-300 border ${
                  isInQuote(product.id)
                    ? 'border-[#C9A96E] text-[#C9A96E] bg-[#C9A96E]/5'
                    : 'border-gray-200 text-gray-500 hover:border-[#C9A96E] hover:text-[#C9A96E]'
                }`}
              >
                {isInQuote(product.id) ? '✓ Added to Quote Cart' : 'Request Quote for This Product'}
              </button>
            </div>

            {/* Assurance */}
            <div className="grid grid-cols-3 gap-3 mt-6 pt-6 border-t border-gray-100">
              {[
                { icon: '🏭', label: 'Brand Authorized' },
                { icon: '🔧', label: 'Pro Installation' },
                { icon: '🛡️', label: 'Warranty Intact' },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <div className="text-2xl mb-1">{item.icon}</div>
                  <div className="text-[10px] text-gray-400 tracking-wide">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs: Specs */}
        <div className="border border-gray-100 mb-16">
          <div className="flex border-b border-gray-100">
            {['features', 'specifications'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-4 text-[10px] tracking-[0.2em] uppercase font-medium transition-colors ${
                  activeTab === tab ? 'border-b-2 border-[#C9A96E] text-[#1A1A1A]' : 'text-gray-400 hover:text-[#1A1A1A]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="p-8">
            {activeTab === 'features' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {product.features.map((f) => (
                  <div key={f} className="flex items-center gap-3 py-2">
                    <div className="w-1.5 h-1.5 bg-[#C9A96E] rounded-full shrink-0" />
                    <span className="text-gray-600 text-sm">{f}</span>
                  </div>
                ))}
              </div>
            )}
            {activeTab === 'specifications' && (
              <div className="max-w-lg">
                {Object.entries(product.specifications).map(([key, val], i) => (
                  <div key={key} className={`flex justify-between py-3 ${i !== 0 ? 'border-t border-gray-50' : ''}`}>
                    <span className="text-gray-400 text-sm">{key}</span>
                    <span className="text-[#1A1A1A] text-sm font-medium">{val}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div>
            <div className="text-center mb-10">
              <p className="section-label mb-3">You May Also Like</p>
              <div className="divider-gold" />
              <h2 className="section-title mt-4">Related Products</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
