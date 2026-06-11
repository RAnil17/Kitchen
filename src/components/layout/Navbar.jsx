import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useQuote } from '../../context/QuoteContext';
import { useWishlist } from '../../context/WishlistContext';
import { CATEGORIES } from '../../data/categories';

const NAV_LINKS = [
  { label: 'Packages',  href: '/#packages'      },
  { label: 'Gallery',   href: '/#projects'       },
  { label: 'Brands',    href: '/#brands'         },
  { label: 'Contact',   href: '/#consultation'   },
];

export default function Navbar({ onCartOpen, onQuoteOpen }) {
  const [scrolled,    setScrolled]    = useState(false);
  const [mobileOpen,  setMobileOpen]  = useState(false);
  const [megaOpen,    setMegaOpen]    = useState(false);
  const [activeHash,  setActiveHash]  = useState('');

  const { cartCount }         = useCart();
  const { quoteCount }        = useQuote();
  const { count: wishCount }  = useWishlist();
  const navigate   = useNavigate();
  const location   = useLocation();
  const isHome     = location.pathname === '/';

  /* ── Scroll shadow ── */
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  /* ── Close mobile on route change ── */
  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  /* ── Active section via IntersectionObserver ── */
  useEffect(() => {
    if (!isHome) return;
    const ids = ['packages', 'projects', 'brands', 'consultation'];
    const observers = ids.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveHash(`#${id}`); },
        { rootMargin: '-40% 0px -55% 0px' }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, [isHome, location]);

  const solid     = scrolled || !isHome;
  const textColor = solid ? 'text-[#1A1A1A]'   : 'text-white';
  const textMuted = solid ? 'text-[#9B9590]'    : 'text-white/60';

  const isActive = (href) => isHome && activeHash === href.replace('/', '');

  return (
    <>
      {/* ── Announcement bar ── */}
      <div className={`hidden lg:block text-center py-2.5 text-[10px] tracking-[0.2em] uppercase font-medium transition-all duration-300 ${
        solid ? 'bg-[#1A1A1A] text-white' : 'bg-black/40 text-white/80'
      }`}>
        <span className="text-[#C9A96E]">✦</span>
        &nbsp; Free Installation on All Built-in Appliances &nbsp;
        <span className="text-[#C9A96E]">✦</span>
        &nbsp; Call us: <a href="tel:+919876543210" className="underline underline-offset-2 hover:text-[#C9A96E] transition-colors">+91 98765 43210</a> &nbsp;
        <span className="text-[#C9A96E]">✦</span>
      </div>

      <header className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${
        solid
          ? 'bg-white shadow-[0_1px_20px_rgba(0,0,0,0.08)] border-b border-gray-100'
          : 'bg-black/30 backdrop-blur-sm'
      }`}>
        <nav className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex items-center justify-between h-[68px]">

            {/* ── Logo ── */}
            <Link to="/" className="flex items-center gap-3 shrink-0">
              <div className="w-9 h-9 flex items-center justify-center font-bold text-sm text-white shrink-0"
                style={{ background: 'linear-gradient(135deg, #C9A96E, #A07840)' }}>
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
            <div className="hidden lg:flex items-center gap-6">

              {/* Products with mega menu */}
              <div className="relative"
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}>
                <Link to="/products"
                  className={`text-xs tracking-[0.18em] uppercase font-medium transition-colors duration-300 flex items-center gap-1 ${textColor} hover:text-[#C9A96E]`}>
                  Products
                  <svg className={`w-3 h-3 transition-transform duration-300 ${megaOpen ? 'rotate-180' : ''}`}
                    fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </Link>

                {/* Mega menu */}
                {megaOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-[580px]">
                    <div className="bg-white shadow-[0_20px_60px_rgba(0,0,0,0.15)] border border-gray-100 p-6">
                      <div className="grid grid-cols-4 gap-2 mb-4">
                        {CATEGORIES.map((cat) => (
                          <Link key={cat.id} to={`/products/${cat.id}`}
                            className="group flex flex-col items-center gap-2 p-3 hover:bg-[#F8F6F2] transition-colors duration-200 text-center"
                            onClick={() => setMegaOpen(false)}>
                            <span className="text-2xl">{cat.icon}</span>
                            <p className="text-[10px] font-semibold text-[#1A1A1A] group-hover:text-[#C9A96E] transition-colors leading-tight">
                              {cat.label}
                            </p>
                            <p className="text-[9px] text-gray-400">{cat.count}+ models</p>
                          </Link>
                        ))}
                      </div>
                      <Link to="/products"
                        className="flex items-center justify-between pt-3 border-t border-gray-100 group"
                        onClick={() => setMegaOpen(false)}>
                        <span className="text-xs text-gray-400">
                          Browse all {CATEGORIES.reduce((s, c) => s + c.count, 0)}+ appliances
                        </span>
                        <span className="text-xs font-semibold text-[#C9A96E] group-hover:underline">View All →</span>
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Anchor links */}
              {NAV_LINKS.map((link) => (
                <a key={link.label} href={link.href}
                  className={`text-xs tracking-[0.18em] uppercase font-medium transition-colors duration-300 relative group ${
                    isActive(link.href) ? 'text-[#C9A96E]' : `${textColor} hover:text-[#C9A96E]`
                  }`}>
                  {link.label}
                  <span className={`absolute -bottom-1 left-0 h-px bg-[#C9A96E] transition-all duration-300 ${
                    isActive(link.href) ? 'w-full' : 'w-0 group-hover:w-full'
                  }`} />
                </a>
              ))}
            </div>

            {/* ── Action Icons ── */}
            <div className="flex items-center gap-0.5">

              {/* Wishlist */}
              <button onClick={() => navigate('/wishlist')}
                className={`relative p-2.5 transition-colors duration-300 ${textColor} hover:text-[#C9A96E] hidden md:flex`}
                title="Wishlist">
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
              <button onClick={() => navigate('/compare')}
                className={`relative p-2.5 transition-colors duration-300 ${textColor} hover:text-[#C9A96E] hidden md:flex`}
                title="Compare Products">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
                </svg>
              </button>

              {/* Quote */}
              <button onClick={onQuoteOpen}
                className={`relative p-2.5 transition-colors duration-300 ${textColor} hover:text-[#C9A96E] hidden md:flex`}
                title="Get a Quote">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" />
                </svg>
                {quoteCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-[#C9A96E] text-[#1A1A1A] text-[9px] font-bold rounded-full flex items-center justify-center">
                    {quoteCount}
                  </span>
                )}
              </button>

              {/* Cart */}
              <button onClick={onCartOpen}
                className={`relative flex items-center gap-2 ml-2 px-4 py-2.5 text-[10px] tracking-[0.15em] uppercase font-semibold transition-all duration-300 ${
                  solid
                    ? 'bg-[#1A1A1A] text-white hover:bg-[#C9A96E] hover:text-[#1A1A1A]'
                    : 'bg-white/15 backdrop-blur-sm text-white border border-white/25 hover:bg-white hover:text-[#1A1A1A]'
                }`}>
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

              {/* Mobile hamburger */}
              <button className={`lg:hidden p-2.5 ml-1 transition-colors ${textColor}`}
                onClick={() => setMobileOpen(!mobileOpen)}>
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
              {/* Products heading */}
              <Link to="/products" className="block py-3 text-xs tracking-[0.2em] uppercase font-bold text-[#1A1A1A] border-b border-gray-100">
                All Products
              </Link>
              {/* Categories */}
              {CATEGORIES.map((cat) => (
                <Link key={cat.id} to={`/products/${cat.id}`}
                  className="flex items-center gap-3 py-2.5 text-xs text-[#9B9590] hover:text-[#1A1A1A] transition-colors pl-4 border-b border-gray-50">
                  <span>{cat.icon}</span>
                  <span>{cat.label}</span>
                  <span className="ml-auto text-[10px] text-gray-300">{cat.count}+</span>
                </Link>
              ))}

              {/* Divider */}
              <div className="h-2" />

              {/* Section anchors */}
              {NAV_LINKS.map((link) => (
                <a key={link.label} href={link.href}
                  className="block py-3 text-xs tracking-[0.2em] uppercase font-semibold text-[#1A1A1A] border-b border-gray-50"
                  onClick={() => setMobileOpen(false)}>
                  {link.label}
                </a>
              ))}

              {/* Action buttons */}
              <div className="grid grid-cols-2 gap-3 pt-4">
                <button onClick={() => { navigate('/wishlist'); setMobileOpen(false); }}
                  className="border border-gray-200 py-2.5 text-[10px] tracking-widest uppercase text-center hover:border-[#C9A96E] transition-colors">
                  ♡ Wishlist {wishCount > 0 && `(${wishCount})`}
                </button>
                <button onClick={() => { onCartOpen(); setMobileOpen(false); }}
                  className="bg-[#1A1A1A] text-white py-2.5 text-[10px] tracking-widest uppercase text-center hover:bg-[#C9A96E] hover:text-[#1A1A1A] transition-all">
                  🛒 Cart {cartCount > 0 && `(${cartCount})`}
                </button>
              </div>
              <a href="tel:+919876543210"
                className="block w-full text-center border border-[#C9A96E] text-[#C9A96E] py-2.5 text-[10px] tracking-widest uppercase font-semibold mt-2 hover:bg-[#C9A96E] hover:text-[#1A1A1A] transition-all">
                📞 Call Us: +91 98765 43210
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
