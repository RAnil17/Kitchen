import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HOTSPOTS } from '../../data/hotspots';
import { getProductsByCategory, formatPrice } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useQuote } from '../../context/QuoteContext';
import { useWishlist } from '../../context/WishlistContext';

function HotspotPanel({ hotspot, onClose }) {
  const products = getProductsByCategory(hotspot.category).slice(0, 3);
  const featured = products[0];
  const { addToCart, isInCart } = useCart();
  const { addToQuote } = useQuote();
  const { toggle, isWishlisted } = useWishlist();
  const navigate = useNavigate();

  if (!featured) return null;
  const savings = featured.mrp - featured.ourPrice;
  const pct = Math.round((savings / featured.mrp) * 100);

  return (
    <div className="fixed inset-0 z-50 flex justify-end pointer-events-none">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 pointer-events-auto"
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className="relative pointer-events-auto w-full sm:w-[400px] h-full overflow-y-auto animate-slide-in-right"
        style={{ background: '#FDFBF8' }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-10 w-9 h-9 bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Panel Header — dark strip */}
        <div className="bg-[#1A1A1A] px-6 pt-10 pb-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">{hotspot.icon}</span>
            <p className="text-[#C9A96E] text-[10px] tracking-[0.3em] uppercase font-bold">{hotspot.label}</p>
          </div>
          <h2 className="font-display text-2xl text-white font-light leading-tight mb-1">
            {hotspot.description}
          </h2>
          <p className="text-white/30 text-xs">{products.length} models available</p>
        </div>

        {/* Top Pick */}
        <div className="p-6 border-b border-gray-100">
          <p className="text-[9px] tracking-[0.3em] uppercase text-[#C9A96E] font-bold mb-4">✦ Top Pick</p>

          <div className="flex gap-4 mb-4">
            <div className="w-24 h-24 bg-gray-50 shrink-0 overflow-hidden border border-gray-100">
              <img
                src={featured.images[0]}
                alt={featured.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] text-[#C9A96E] font-bold tracking-wider mb-1">{featured.brand}</p>
              <h3 className="text-sm font-semibold text-[#1A1A1A] leading-snug mb-2 line-clamp-2">
                {featured.name}
              </h3>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-xl font-bold text-[#1A1A1A]">{formatPrice(featured.ourPrice)}</span>
                <span className="text-xs text-gray-400 line-through">{formatPrice(featured.mrp)}</span>
              </div>
              <span className="inline-block text-[9px] bg-[#C9A96E] text-[#1A1A1A] px-2 py-0.5 font-bold tracking-wide">
                Save {formatPrice(savings)} · {pct}% OFF
              </span>
            </div>
          </div>

          {/* Features */}
          <div className="space-y-1.5 mb-5">
            {featured.features.slice(0, 3).map((f) => (
              <div key={f} className="flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-[#C9A96E] shrink-0" />
                <span className="text-xs text-gray-500">{f}</span>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="flex gap-2 mb-2">
            <button
              onClick={() => addToCart(featured)}
              className={`flex-1 py-3 text-[10px] font-bold tracking-widest uppercase transition-all duration-300 ${
                isInCart(featured.id)
                  ? 'bg-[#C9A96E] text-[#1A1A1A]'
                  : 'bg-[#1A1A1A] text-white hover:bg-[#C9A96E] hover:text-[#1A1A1A]'
              }`}
            >
              {isInCart(featured.id) ? '✓ Added to Cart' : 'Add to Cart'}
            </button>
            <button
              onClick={() => toggle(featured.id)}
              className="w-12 border border-gray-200 flex items-center justify-center hover:border-red-300 transition-colors"
            >
              <svg
                className={`w-4 h-4 ${isWishlisted(featured.id) ? 'text-red-500 fill-red-500' : 'text-gray-400'}`}
                fill={isWishlisted(featured.id) ? 'currentColor' : 'none'}
                viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
              </svg>
            </button>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => addToQuote(featured)}
              className="flex-1 border border-gray-200 py-2.5 text-[10px] font-medium tracking-widest uppercase text-gray-500 hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors"
            >
              Request Quote
            </button>
            <button
              onClick={() => { navigate(`/product/${featured.slug}`); onClose(); }}
              className="flex-1 border border-gray-200 py-2.5 text-[10px] font-medium tracking-widest uppercase text-gray-500 hover:border-[#1A1A1A] hover:text-[#1A1A1A] transition-colors"
            >
              View Details →
            </button>
          </div>
        </div>

        {/* More Options */}
        {products.slice(1).length > 0 && (
          <div className="p-6 border-b border-gray-100">
            <p className="text-[9px] tracking-[0.3em] uppercase text-gray-400 font-semibold mb-3">More Options</p>
            <div className="space-y-2">
              {products.slice(1).map((p) => (
                <button
                  key={p.id}
                  onClick={() => { navigate(`/product/${p.slug}`); onClose(); }}
                  className="w-full flex items-center gap-3 p-3 bg-white border border-gray-100 hover:border-[#C9A96E]/40 hover:shadow-sm transition-all text-left group"
                >
                  <div className="w-14 h-14 bg-gray-50 overflow-hidden border border-gray-100 shrink-0">
                    <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] text-[#C9A96E] font-bold tracking-wide">{p.brand}</p>
                    <p className="text-xs font-semibold text-[#1A1A1A] line-clamp-1">{p.model}</p>
                    <p className="text-xs font-bold text-[#1A1A1A] mt-0.5">{formatPrice(p.ourPrice)}</p>
                  </div>
                  <svg className="w-4 h-4 text-gray-200 group-hover:text-[#C9A96E] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* View All CTA */}
        <div className="p-6">
          <Link
            to={`/products/${hotspot.category}`}
            onClick={onClose}
            className="block w-full py-3.5 text-center text-xs font-bold tracking-widest uppercase bg-[#1A1A1A] text-white hover:bg-[#C9A96E] hover:text-[#1A1A1A] transition-all duration-300"
          >
            Browse All {hotspot.label} →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function KitchenVisualizer() {
  const [activeHotspot, setActiveHotspot] = useState(null);
  const [hoveredHotspot, setHoveredHotspot] = useState(null);

  const active = activeHotspot ? HOTSPOTS.find((h) => h.id === activeHotspot) : null;

  return (
    <section className="relative w-full">
      {/* ── Full-screen Kitchen Image ── */}
      <div className="relative w-full" style={{ height: '100vh', minHeight: '640px' }}>
        <img
          src="/kitchen-bg.png"
          alt="Om Shree Kitchens Premium Showroom"
          className="w-full h-full object-cover object-center"
        />

        {/* LEFT side dark gradient — text lives here */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(105deg, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.62) 35%, rgba(0,0,0,0.15) 60%, rgba(0,0,0,0.05) 100%)',
          }}
        />

        {/* Bottom fade for stats bar */}
        <div
          className="absolute bottom-0 left-0 right-0"
          style={{ height: '120px', background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)' }}
        />

        {/* ── LEFT-ALIGNED HERO TEXT ── */}
        <div
          className="absolute inset-0 flex flex-col justify-center pointer-events-none"
          style={{ paddingLeft: 'clamp(1.5rem, 5vw, 6rem)', paddingRight: '2rem', maxWidth: '600px' }}
        >
          {/* Brand eyebrow */}
          <div className="flex items-center gap-3 mb-5 animate-slide-in-up">
            <div className="w-8 h-px" style={{ background: '#C9A96E' }} />
            <p style={{ color: '#C9A96E', fontSize: '0.6rem', letterSpacing: '0.35em', textTransform: 'uppercase', fontWeight: 700 }}>
              Om Shree Kitchens
            </p>
          </div>

          {/* Main heading */}
          <h1
            className="font-display text-white font-light leading-none mb-5 animate-slide-in-up"
            style={{ fontSize: 'clamp(2.4rem, 4.8vw, 5rem)', animationDelay: '0.1s', lineHeight: 1.05 }}
          >
            The Art of the<br />
            <span style={{
              background: 'linear-gradient(135deg, #E8D5A3 20%, #C9A96E 60%, #A07840 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Perfect Kitchen
            </span>
          </h1>

          {/* Subtext */}
          <p
            className="animate-slide-in-up"
            style={{
              color: 'rgba(255,255,255,0.6)',
              fontSize: '0.95rem',
              lineHeight: 1.7,
              fontWeight: 300,
              marginBottom: '1.8rem',
              maxWidth: '400px',
              animationDelay: '0.2s',
            }}
          >
            Curated premium kitchen appliances — hobs, chimneys,
            ovens &amp; more. Installed with precision.
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-wrap gap-3 pointer-events-auto animate-slide-in-up"
            style={{ animationDelay: '0.3s' }}
          >
            <Link
              to="/products"
              className="btn-primary-dark"
              style={{ padding: '0.85rem 1.6rem', fontSize: '0.65rem', letterSpacing: '0.18em' }}
            >
              Explore Appliances →
            </Link>
            <a
              href="#consultation"
              className="btn-outline-dark"
              style={{ padding: '0.85rem 1.6rem', fontSize: '0.65rem', letterSpacing: '0.18em' }}
            >
              Free Consultation
            </a>
          </div>

          {/* Hint text */}
          <p
            className="animate-fade-in"
            style={{
              color: 'rgba(255,255,255,0.22)',
              fontSize: '0.6rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              marginTop: '2rem',
              animationDelay: '1s',
            }}
          >
            ↗ Click gold dots on the kitchen to explore appliances
          </p>
        </div>


        {/* ── HOTSPOT DOTS ── */}
        {HOTSPOTS.map((spot) => (
          <button
            key={spot.id}
            className="hotspot-ring absolute z-20"
            style={{
              left: `${spot.x}%`,
              top: `${spot.y}%`,
              width: '36px',
              height: '36px',
              transform: 'translate(-50%, -50%)',
            }}
            onClick={() => setActiveHotspot(spot.id)}
            onMouseEnter={() => setHoveredHotspot(spot.id)}
            onMouseLeave={() => setHoveredHotspot(null)}
            title={spot.label}
          >
            <span className="sr-only">{spot.label}</span>

            {/* Tooltip — only on hover */}
            {hoveredHotspot === spot.id && (
              <span
                className="animate-fade-in"
                style={{
                  position: 'absolute',
                  bottom: 'calc(100% + 8px)',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'rgba(10,10,10,0.9)',
                  color: 'white',
                  fontSize: '0.6rem',
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  padding: '4px 10px',
                  whiteSpace: 'nowrap',
                  backdropFilter: 'blur(8px)',
                  pointerEvents: 'none',
                }}
              >
                {spot.icon} {spot.label}
              </span>
            )}
          </button>
        ))}

        {/* ── STATS BAR at bottom ── */}
        <div
          className="absolute bottom-0 left-0 right-0 flex items-center justify-center gap-0 pointer-events-none"
          style={{ paddingBottom: '1.5rem', paddingLeft: 'clamp(1.5rem, 6vw, 7rem)', justifyContent: 'flex-start' }}
        >
          {[
            { value: '5,000+', label: 'Appliances Installed' },
            { value: '19+', label: 'Years of Excellence' },
            { value: '50+', label: 'Premium Brands' },
          ].map((s, i) => (
            <div
              key={s.label}
              className="animate-fade-in"
              style={{
                marginRight: '2.5rem',
                animationDelay: `${0.5 + i * 0.1}s`,
              }}
            >
              <p style={{ color: '#C9A96E', fontFamily: "'Playfair Display', serif", fontSize: '1.5rem', fontWeight: 300, lineHeight: 1 }}>
                {s.value}
              </p>
              <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.55rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginTop: '2px' }}>
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Slide-in Product Panel ── */}
      {active && (
        <HotspotPanel
          hotspot={active}
          onClose={() => setActiveHotspot(null)}
        />
      )}
    </section>
  );
}
