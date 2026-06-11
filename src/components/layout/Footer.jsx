import { Link } from 'react-router-dom';
import { CATEGORIES } from '../../data/categories';

const BRANDS = ['Bosch', 'Faber', 'Elica', 'Glen', 'Siemens', 'IFB', 'Kaff', 'Carysil', 'Kohler'];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: '#0D0D0D' }}>
      {/* Gold top line */}
      <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, #C9A96E 30%, #C9A96E 70%, transparent)' }} />

      {/* Newsletter strip */}
      <div className="border-b" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-white font-display text-xl font-light">Stay in the Know</p>
              <p className="text-white/30 text-xs mt-1">New arrivals, exclusive offers, and kitchen inspiration</p>
            </div>
            <form className="flex w-full md:w-auto gap-0 max-w-sm" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 md:w-64 px-4 py-3 text-sm text-white placeholder-white/25 focus:outline-none bg-white/5 border border-white/10 focus:border-[#C9A96E] transition-colors"
              />
              <button
                type="submit"
                className="px-5 py-3 text-[10px] font-bold tracking-widest uppercase text-[#1A1A1A] transition-opacity hover:opacity-80"
                style={{ background: 'linear-gradient(135deg, #C9A96E, #A07840)' }}
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 flex items-center justify-center font-bold text-sm text-white"
                style={{ background: 'linear-gradient(135deg, #C9A96E, #A07840)' }}
              >
                OS
              </div>
              <div>
                <p className="text-white font-display text-lg font-light leading-none">Om Shree</p>
                <p className="text-[#C9A96E] text-[9px] tracking-[0.35em] uppercase mt-0.5">Kitchens</p>
              </div>
            </Link>
            <p className="text-white/30 text-sm leading-relaxed mb-6 max-w-xs">
              India's trusted destination for premium built-in kitchen appliances.
              Authorised dealer for Bosch, Faber, Elica, Glen & more.
            </p>

            {/* Contact */}
            <div className="space-y-2.5">
              {[
                { icon: '📍', text: '123 Jubilee Hills, Hyderabad — 500033' },
                { icon: '📞', text: '+91 98765 43210' },
                { icon: '✉️', text: 'info@omshreekitchens.com' },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-start gap-2.5">
                  <span className="text-sm mt-0.5 shrink-0">{icon}</span>
                  <span className="text-white/30 text-xs leading-relaxed">{text}</span>
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="flex gap-3 mt-5">
              {[
                { label: 'Instagram', icon: 'IG' },
                { label: 'Facebook', icon: 'FB' },
                { label: 'YouTube', icon: 'YT' },
              ].map(({ label, icon }) => (
                <a key={label} href="#" title={label}
                  className="w-8 h-8 border border-white/10 flex items-center justify-center text-white/25 hover:text-[#C9A96E] hover:border-[#C9A96E]/40 transition-colors text-[9px] font-bold"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Appliances */}
          <div>
            <h4 className="text-[9px] tracking-[0.3em] uppercase font-semibold text-[#C9A96E] mb-4">Appliances</h4>
            <ul className="space-y-2.5">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link to={`/products/${cat.id}`}
                    className="text-white/30 hover:text-[#C9A96E] text-xs transition-colors duration-200"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/products" className="text-white/30 hover:text-[#C9A96E] text-xs transition-colors">
                  All Products
                </Link>
              </li>
            </ul>
          </div>

          {/* Top Brands */}
          <div>
            <h4 className="text-[9px] tracking-[0.3em] uppercase font-semibold text-[#C9A96E] mb-4">Top Brands</h4>
            <ul className="space-y-2.5">
              {BRANDS.slice(0, 7).map((brand) => (
                <li key={brand}>
                  <a href="#brands" className="text-white/30 hover:text-[#C9A96E] text-xs transition-colors">{brand}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-[9px] tracking-[0.3em] uppercase font-semibold text-[#C9A96E] mb-4">Company</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Free Consultation', href: '/#consultation' },
                { label: 'Installation', href: '/#consultation' },
                { label: 'Warranty Support', href: '/#' },
                { label: 'Compare Products', href: '/compare' },
                { label: 'My Wishlist', href: '/wishlist' },
                { label: 'Privacy Policy', href: '/#' },
                { label: 'Terms of Service', href: '/#' },
              ].map(({ label, href }) => (
                <li key={label}>
                  <Link to={href} className="text-white/30 hover:text-[#C9A96E] text-xs transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/20 text-[10px] tracking-wide">
            © {year} Om Shree Kitchens. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {['Privacy', 'Terms', 'Sitemap'].map((item) => (
              <a key={item} href="#" className="text-white/15 text-[10px] hover:text-white/40 transition-colors">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
