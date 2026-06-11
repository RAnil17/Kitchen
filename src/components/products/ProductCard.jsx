import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { formatPrice } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useQuote } from '../../context/QuoteContext';

function StarRating({ rating, small = false }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg
          key={s}
          className={`${small ? 'w-3 h-3' : 'w-3.5 h-3.5'} ${s <= Math.round(rating) ? 'text-[#C9A96E]' : 'text-gray-200'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

const BADGE_STYLES = {
  'Best Seller': 'bg-[#1A1A1A] text-white',
  'Premium': 'bg-[#C9A96E] text-[#1A1A1A]',
  'Luxury': 'bg-gradient-to-r from-[#C9A96E] to-[#A07840] text-white',
  'Value': 'bg-emerald-600 text-white',
  'New': 'bg-blue-600 text-white',
};

export default function ProductCard({ product, compact = false }) {
  const [imgError, setImgError] = useState(false);
  const navigate = useNavigate();
  const { addToCart, isInCart } = useCart();
  const { toggle, isWishlisted } = useWishlist();
  const { addToQuote } = useQuote();

  const discountPct = Math.round(((product.mrp - product.ourPrice) / product.mrp) * 100);

  return (
    <div className="group bg-white border border-gray-100 hover:border-[#C9A96E]/30 hover:shadow-[0_12px_40px_rgba(0,0,0,0.1)] transition-all duration-400 flex flex-col relative overflow-hidden">
      {/* Image */}
      <div className="relative img-zoom-container bg-[#F8F6F2] overflow-hidden" style={{ aspectRatio: '4/3' }}>
        <img
          src={imgError ? 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80' : product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover"
          onError={() => setImgError(true)}
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.badge && (
            <span className={`text-[9px] px-2.5 py-1 font-bold tracking-[0.12em] uppercase ${BADGE_STYLES[product.badge] || 'bg-gray-800 text-white'}`}>
              {product.badge}
            </span>
          )}
          <span className="text-[9px] px-2.5 py-1 font-bold tracking-[0.1em] uppercase bg-[#C9A96E] text-[#1A1A1A]">
            -{discountPct}% OFF
          </span>
        </div>

        {/* Wishlist button */}
        <button
          onClick={(e) => { e.preventDefault(); toggle(product.id); }}
          className="absolute top-3 right-3 w-9 h-9 bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white"
        >
          <svg
            className={`w-4 h-4 transition-colors ${isWishlisted(product.id) ? 'text-red-500 fill-red-500' : 'text-gray-400 hover:text-red-400'}`}
            fill={isWishlisted(product.id) ? 'currentColor' : 'none'}
            viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
          </svg>
        </button>

        {/* Hover overlay with actions */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-350 p-3 bg-white/95 backdrop-blur-sm flex gap-2">
          <button
            onClick={() => addToCart(product)}
            className={`flex-1 py-2.5 text-[9px] font-bold tracking-widest uppercase transition-all duration-200 ${
              isInCart(product.id)
                ? 'bg-[#C9A96E] text-[#1A1A1A]'
                : 'bg-[#1A1A1A] text-white hover:bg-[#C9A96E] hover:text-[#1A1A1A]'
            }`}
          >
            {isInCart(product.id) ? '✓ In Cart' : 'Add to Cart'}
          </button>
          <button
            onClick={() => addToQuote(product)}
            className="px-3 py-2.5 border border-gray-200 text-[9px] font-bold tracking-widest uppercase text-gray-500 hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors"
            title="Get Quote"
          >
            Quote
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        {/* Brand & Rating */}
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] text-[#C9A96E] font-bold tracking-[0.18em] uppercase">{product.brand}</span>
          <div className="flex items-center gap-1">
            <StarRating rating={product.rating} small />
            <span className="text-[10px] text-gray-400">({product.reviewCount})</span>
          </div>
        </div>

        {/* Name */}
        <h3
          onClick={() => navigate(`/product/${product.slug}`)}
          className="text-sm font-medium text-[#1A1A1A] leading-snug mb-3 line-clamp-2 cursor-pointer hover:text-[#C9A96E] transition-colors flex-1"
        >
          {product.name}
        </h3>

        {/* Pricing block */}
        <div className="bg-[#F8F6F2] px-3 py-2.5 mb-3">
          <div className="flex items-baseline justify-between mb-1">
            <span className="text-lg font-bold text-[#1A1A1A]">{formatPrice(product.ourPrice)}</span>
            <span className="text-[10px] font-bold text-[#C9A96E]">Save {formatPrice(product.savings)}</span>
          </div>
          <div className="flex items-center gap-2 text-[10px] text-gray-400">
            <span>MRP <span className="line-through">{formatPrice(product.mrp)}</span></span>
            <span className="text-gray-200">|</span>
            <span>Market <span className="line-through">{formatPrice(product.marketPrice)}</span></span>
          </div>
        </div>

        {/* Key features (first 2) */}
        {!compact && (
          <div className="space-y-1 mb-3">
            {product.features.slice(0, 2).map((f) => (
              <div key={f} className="flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-[#C9A96E] shrink-0" />
                <span className="text-[10px] text-gray-500">{f}</span>
              </div>
            ))}
          </div>
        )}

        {/* Stock indicator */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <div className={`w-1.5 h-1.5 rounded-full ${product.inStock ? 'bg-emerald-500' : 'bg-red-400'}`} />
            <span className={`text-[9px] uppercase tracking-wide font-semibold ${product.inStock ? 'text-emerald-600' : 'text-red-500'}`}>
              {product.inStock ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>
          <Link
            to={`/product/${product.slug}`}
            className="text-[10px] text-[#C9A96E] font-semibold hover:underline"
          >
            View Details →
          </Link>
        </div>
      </div>
    </div>
  );
}
