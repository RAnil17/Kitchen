import { PACKAGES } from '../../data/packages';
import { formatPrice } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useQuote } from '../../context/QuoteContext';
import { getProductById } from '../../data/products';

export default function KitchenPackages() {
  const { addToCart } = useCart();
  const { addToQuote } = useQuote();

  const handleAddPackageToCart = (pkg) => {
    pkg.productIds.forEach((id) => {
      const product = getProductById(id);
      if (product) addToCart(product);
    });
  };

  const handleAddPackageToQuote = (pkg) => {
    pkg.productIds.forEach((id) => {
      const product = getProductById(id);
      if (product) addToQuote(product);
    });
  };

  return (
    <section className="py-24 bg-[#F8F6F2]" id="packages">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-label mb-4">Curated Bundles</p>
          <div className="divider-gold" />
          <h2 className="section-title mt-4">Kitchen Packages</h2>
          <p className="section-subtitle mt-4 max-w-xl mx-auto">
            Thoughtfully bundled appliances that work beautifully together — at prices that make every rupee count.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative flex flex-col transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl ${
                pkg.dark
                  ? 'bg-gradient-to-b from-[#1A1A1A] to-[#2D2D2D] text-white border border-[#C9A96E]/30'
                  : 'bg-white border border-gray-200'
              }`}
            >
              {/* Badge */}
              {pkg.badge && (
                <div className={`absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 text-[10px] tracking-widest uppercase font-semibold ${
                  pkg.dark ? 'bg-[#C9A96E] text-[#1A1A1A]' : 'bg-[#1A1A1A] text-white'
                }`}>
                  {pkg.badge}
                </div>
              )}

              {/* Package Header */}
              <div className={`p-6 pb-4 border-b ${pkg.dark ? 'border-white/10' : 'border-gray-100'}`}>
                <div className={`text-[10px] tracking-[0.3em] uppercase mb-2 font-medium ${pkg.dark ? 'text-[#C9A96E]' : 'text-[#C9A96E]'}`}>
                  Package
                </div>
                <h3 className={`font-display text-2xl font-light mb-1 ${pkg.dark ? 'text-white' : 'text-[#1A1A1A]'}`}>
                  {pkg.name}
                </h3>
                <p className={`text-xs leading-relaxed ${pkg.dark ? 'text-white/50' : 'text-gray-400'}`}>
                  {pkg.tagline}
                </p>
              </div>

              {/* Pricing */}
              <div className={`p-6 pb-4 border-b ${pkg.dark ? 'border-white/10' : 'border-gray-100'}`}>
                <div className="flex items-baseline gap-3 mb-2">
                  <span className={`text-3xl font-bold ${pkg.dark ? 'text-white' : 'text-[#1A1A1A]'}`}>
                    {formatPrice(pkg.packagePrice)}
                  </span>
                </div>
                <div className={`flex items-center gap-3 text-xs ${pkg.dark ? 'text-white/40' : 'text-gray-400'}`}>
                  <span>Individual: <s>{formatPrice(pkg.individualTotal)}</s></span>
                </div>
                <div className="mt-2 text-[#C9A96E] text-sm font-semibold">
                  You save {formatPrice(pkg.savings)}
                </div>
              </div>

              {/* Includes */}
              <div className="p-6 flex-1">
                <div className={`text-[10px] tracking-[0.25em] uppercase mb-4 ${pkg.dark ? 'text-white/40' : 'text-gray-400'}`}>
                  Includes
                </div>
                <ul className="space-y-3 mb-6">
                  {pkg.includes.map((item) => (
                    <li key={item.label} className="flex items-center gap-3">
                      <span className="text-base w-6 text-center shrink-0">{item.icon}</span>
                      <span className={`text-xs leading-tight ${pkg.dark ? 'text-white/70' : 'text-gray-600'}`}>
                        {item.label}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Features */}
                <div className={`space-y-2 mb-6 border-t pt-4 ${pkg.dark ? 'border-white/10' : 'border-gray-100'}`}>
                  {pkg.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2">
                      <svg className="w-3.5 h-3.5 text-[#C9A96E] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className={`text-xs ${pkg.dark ? 'text-white/60' : 'text-gray-500'}`}>{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTAs */}
                <div className="space-y-2">
                  <button
                    onClick={() => handleAddPackageToCart(pkg)}
                    className={`w-full py-3 text-[10px] font-semibold tracking-widest uppercase transition-all duration-300 ${
                      pkg.dark
                        ? 'bg-[#C9A96E] text-[#1A1A1A] hover:bg-white'
                        : 'bg-[#1A1A1A] text-white hover:bg-[#C9A96E] hover:text-[#1A1A1A]'
                    }`}
                  >
                    Add Package to Cart
                  </button>
                  <button
                    onClick={() => handleAddPackageToQuote(pkg)}
                    className={`w-full py-2.5 text-[10px] font-medium tracking-widest uppercase transition-all duration-300 border ${
                      pkg.dark
                        ? 'border-white/20 text-white/60 hover:border-[#C9A96E] hover:text-[#C9A96E]'
                        : 'border-gray-200 text-gray-500 hover:border-[#C9A96E] hover:text-[#C9A96E]'
                    }`}
                  >
                    Request Package Quote
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
