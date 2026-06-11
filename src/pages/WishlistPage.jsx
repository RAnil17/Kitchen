import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { PRODUCTS, formatPrice } from '../data/products';
import { useCart } from '../context/CartContext';

export default function WishlistPage() {
  const { items, toggle } = useWishlist();
  const { addToCart, isInCart } = useCart();

  const wishlisted = PRODUCTS.filter((p) => items.includes(p.id));

  return (
    <div className="min-h-screen bg-[#F8F6F2] pt-6">
      {/* Header */}
      <div className="bg-[#1A1A1A] text-white py-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-2 text-white/30 text-[10px] tracking-wider uppercase mb-5">
            <Link to="/" className="hover:text-white/60 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-[#C9A96E]">My Wishlist</span>
          </div>
          <h1 className="font-display text-4xl font-light">My Wishlist</h1>
          <p className="text-white/40 text-sm mt-2">{wishlisted.length} saved item{wishlisted.length !== 1 ? 's' : ''}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        {wishlisted.length === 0 ? (
          <div className="text-center py-24">
            <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-gray-100">
              <svg className="w-8 h-8 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
              </svg>
            </div>
            <h2 className="font-display text-2xl text-[#1A1A1A] font-light mb-2">Your wishlist is empty</h2>
            <p className="text-gray-400 text-sm mb-8">Save products you love to your wishlist for later.</p>
            <Link to="/products" className="btn-primary">Browse Products</Link>
          </div>
        ) : (
          <>
            {/* Actions bar */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-gray-500">{wishlisted.length} items saved</p>
              <button
                onClick={() => wishlisted.forEach((p) => addToCart(p))}
                className="btn-primary text-[10px]"
              >
                Add All to Cart
              </button>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {wishlisted.map((product) => {
                const discountPct = Math.round(((product.mrp - product.ourPrice) / product.mrp) * 100);
                return (
                  <div key={product.id} className="bg-white border border-gray-100 hover:border-[#C9A96E]/30 hover:shadow-lg transition-all duration-300 group">
                    {/* Image */}
                    <div className="relative bg-[#F8F6F2] overflow-hidden img-zoom-container" style={{ aspectRatio: '4/3' }}>
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 left-2 flex flex-col gap-1">
                        {product.badge && (
                          <span className="text-[9px] px-2 py-0.5 font-bold tracking-wide uppercase bg-[#1A1A1A] text-white">
                            {product.badge}
                          </span>
                        )}
                        <span className="text-[9px] px-2 py-0.5 font-bold tracking-wide uppercase bg-[#C9A96E] text-[#1A1A1A]">
                          -{discountPct}%
                        </span>
                      </div>
                      {/* Remove from wishlist */}
                      <button
                        onClick={() => toggle(product.id)}
                        className="absolute top-2 right-2 w-8 h-8 bg-white/90 flex items-center justify-center hover:bg-red-50 transition-colors"
                        title="Remove from wishlist"
                      >
                        <svg className="w-4 h-4 text-red-400 fill-red-400" viewBox="0 0 24 24">
                          <path d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                        </svg>
                      </button>
                    </div>

                    {/* Info */}
                    <div className="p-4">
                      <p className="text-[10px] text-[#C9A96E] font-bold tracking-wider uppercase mb-1">{product.brand}</p>
                      <h3 className="text-sm font-medium text-[#1A1A1A] leading-snug mb-3 line-clamp-2">
                        <Link to={`/product/${product.slug}`} className="hover:text-[#C9A96E] transition-colors">
                          {product.name}
                        </Link>
                      </h3>

                      {/* Price */}
                      <div className="flex items-baseline gap-2 mb-1">
                        <span className="text-lg font-bold text-[#1A1A1A]">{formatPrice(product.ourPrice)}</span>
                        <span className="text-xs text-gray-400 line-through">{formatPrice(product.mrp)}</span>
                      </div>
                      <p className="text-[10px] text-[#C9A96E] font-semibold mb-3">
                        You save {formatPrice(product.savings)}
                      </p>

                      <button
                        onClick={() => addToCart(product)}
                        className={`w-full py-2.5 text-[10px] font-bold tracking-widest uppercase transition-all duration-300 ${
                          isInCart(product.id)
                            ? 'bg-[#C9A96E] text-[#1A1A1A]'
                            : 'bg-[#1A1A1A] text-white hover:bg-[#C9A96E] hover:text-[#1A1A1A]'
                        }`}
                      >
                        {isInCart(product.id) ? '✓ Added to Cart' : 'Move to Cart'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
