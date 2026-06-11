import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useQuote } from '../../context/QuoteContext';
import { useWishlist } from '../../context/WishlistContext';
import { CATEGORIES } from '../../data/categories';

export default function Navbar({ onCartOpen, onQuoteOpen }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const { cartCount } = useCart();
  const { quoteCount } = useQuote();
  const { count: wishCount } = useWishlist();
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  const textColor = scrolled || !isHome ? 'text-[#1A1A1A]' : 'text-white';
  const textMuted = scrolled || !isHome ? 'text-[#9B9590]' : 'text-white/60';
  const hoverColor = 'hover:text-[#C9A96E]';

  return (
    <>
      {/* Announcement bar */}
      <div
        className={`hidden lg:block text-center py-2.5 text-[10px] tracking-[0.2em] uppercase font-medium transition-all duration-300 ${
          scrolled || !isHome ? 'bg-[#1A1A1A] text-white' : 'bg-black/40 text-white/80'
        }`}
      >
        <span className="text-[#C9A96E]">✦</span>
        &nbsp; Free Installation on All Built-in Appliances &nbsp;
        <span className="text-[#C9A96E]">✦</span>
        &nbsp; Call: +91 98765 43210 &nbsp;
        <span className="text-[#C9A96E]">✦</span>
      </div>

      <header
        className={`sticky top-0 left-0 right-0 z-50 transition-all duration-400 ${
          scrolled || !isHome
            ? 'bg-white shadow-[0_1px_20px_rgba(0,0,0,0.08)] border-b border-gray-100'
            : 'bg-black/30 backdrop-blur-sm'
        }`}
        style={{ position: 'sticky' }}
      >
        <nav className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex items-center justify-between h-[70px]">

            {/* ── Logo ── */}
            <Link to="/" className="flex items-center gap-3 shrink-0">
              <div
                className="w-9 h-9 flex items-center justify-center font-bold text-sm text-white shrink-0"
                style={{ background: 'linear-gradient(135deg, #C9A96E, #A07840)' }}
              >
                OS
              </div>
              <div className="leading-none">
                <div className={`font-display text-lg font-medium tracking-[0.06em] leading-none transition-colors ${textColor}`}>
                  Om Shree
                </div>
                <div className={`text-[9px] tracking-[0.35em] uppercase font-medium leading-none mt-0.5 transition-colors ${textMuted}`}>
                  Kitchens
                </div>
              </div>
            </Link>

            {/* ── Desktop Nav ── */}
            <div className="hidden lg:flex items-center gap-7">
              {/* Products with mega menu */}
              <div
                className="relative"
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}
              >
                <Link
                  to="/products"
                  className={`text-xs tracking-[0.18em] uppercase font-medium transition-colors duration-300 flex items-center gap-1 ${textColor} ${hoverColor}`}
                >
                  Products
                  <svg className={`w-3 h-3 transition-transform duration-300 ${megaOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </Link>

                {/* Mega menu */}
                {megaOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-[560px] animate-fade-in">
                    <div className="bg-white shadow-[0_20px_60px_rgba(0,0,0,0.15)] border border-gray-100 p-6">
                      <div className="grid grid-cols-3 gap-3">
                        {CATEGORIES.map((cat) => (
                          <Link
                            key={cat.id}
                            to={`/products/${cat.id}`}
                            className="group flex items-start gap-3 p-3 hover:bg-[#F8F6F2] transition-colors duration-200"
                            onClick={() => setMegaOpen(false)}
                          >
                            <span className="text-2xl mt-0.5">{cat.icon}</span>
                            <div>
                              <p className="text-xs font-semibold text-[#1A1A1A] group-hover:text-[#C9A96E] transition-colors leading-none mb-1">
                                {cat.label}
                              </p>
                              <p className="text-[10px] text-gray-400 leading-snug">{cat.description}</p>
                            </div>
                          </Link>
                        ))}
                        <Link
                          to="/products"
                          className="col-span-3 mt-2 pt-3 border-t border-gray-100 flex items-center justify-between group"
                          onClick={() => setMegaOpen(false)}
                        >
                          <span className="text-xs text-gray-400">Browse all {CATEGORIES.reduce((s, c) => s + c.count, 0)}+ appliances</span>
                          <span className="text-xs font-semibold text-[#C9A96E] group-hover:underline">View All →</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {[
                { label: 'Brands', href: '/#brands' },
                { label: 'Packages', href: '/#packages' },
                { label: 'About', href: '/#consultation' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`text-xs tracking-[0.18em] uppercase font-medium transition-colors duration-300 relative group ${textColor} ${hoverColor}`}
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#C9A96E] transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>

            {/* ── Actions ── */}
            <div className="flex items-center gap-1">
              {/* Wishlist */}
              <button
                onClick={() => navigate('/wishlist')}
                className={`relative p-2.5 transition-colors duration-300 ${textColor} ${hoverColor} tooltip-parent hidden md:flex`}
                title="Wishlist"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
                {wishCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-[#C9A96E] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                    {wishCount}
                  </span>
                )}
              </button>

              {/* Compare */}
              <button
                onClick={() => navigate('/compare')}
                className={`relative p-2.5 transition-colors duration-300 ${textColor} ${hoverColor} hidden md:flex`}
                title="Compare Products"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
                </svg>
              </button>

              {/* Quote */}
              <button
                onClick={onQuoteOpen}
                className={`relative p-2.5 transition-colors duration-300 ${textColor} ${hoverColor} hidden md:flex`}
                title="Quote Cart"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" />
                </svg>
                {quoteCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-[#C9A96E] text-[#1A1A1A] text-[9px] font-bold rounded-full flex items-center justify-center">
                    {quoteCount}
                  </span>
                )}
              </button>

              {/* Cart CTA */}
              <button
                onClick={onCartOpen}
                className={`relative flex items-center gap-2 ml-2 px-4 py-2.5 text-[10px] tracking-[0.15em] uppercase font-semibold transition-all duration-300 ${
                  scrolled || !isHome
                    ? 'bg-[#1A1A1A] text-white hover:bg-[#C9A96E] hover:text-[#1A1A1A]'
                    : 'bg-white/15 backdrop-blur-sm text-white border border-white/25 hover:bg-white hover:text-[#1A1A1A]'
                }`}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
                </svg>
                Cart
                {cartCount > 0 && (
                  <span className="w-5 h-5 bg-[#C9A96E] text-[#1A1A1A] text-[9px] font-bold rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Mobile menu button */}
              <button
                className={`lg:hidden p-2.5 ml-1 transition-colors ${textColor}`}
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {mobileOpen
                    ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                    : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                  }
                </svg>
              </button>
            </div>
          </div>
        </nav>

        {/* ── Mobile Menu ── */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 animate-slide-in-up">
            <div className="px-5 py-4 space-y-0.5">
              <Link to="/products" className="block py-3 text-xs tracking-[0.2em] uppercase font-semibold text-[#1A1A1A] border-b border-gray-50">
                All Products
              </Link>
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/products/${cat.id}`}
                  className="flex items-center gap-3 py-2.5 text-xs text-[#9B9590] hover:text-[#1A1A1A] transition-colors pl-3 border-b border-gray-50"
                >
                  <span>{cat.icon}</span>
                  <span>{cat.label}</span>
                </Link>
              ))}
              <a href="/#brands" className="block py-3 text-xs tracking-[0.2em] uppercase font-semibold text-[#1A1A1A] border-b border-gray-50">Brands</a>
              <a href="/#consultation" className="block py-3 text-xs tracking-[0.2em] uppercase font-semibold text-[#1A1A1A] border-b border-gray-50">Contact</a>

              <div className="flex gap-3 pt-4">
                <button onClick={() => { navigate('/wishlist'); setMobileOpen(false); }} className="flex-1 border border-gray-200 py-2.5 text-[10px] tracking-widest uppercase text-center">
                  Wishlist {wishCount > 0 && `(${wishCount})`}
                </button>
                <button onClick={() => { onCartOpen(); setMobileOpen(false); }} className="flex-1 bg-[#1A1A1A] text-white py-2.5 text-[10px] tracking-widest uppercase text-center">
                  Cart {cartCount > 0 && `(${cartCount})`}
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
