import { BRANDS } from '../../data/brands';

export default function BrandShowcase() {
  return (
    <section className="py-24 bg-white" id="brands">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-label mb-4">Trusted Partners</p>
          <div className="divider-gold" />
          <h2 className="section-title mt-4">Premium Brands</h2>
          <p className="section-subtitle mt-4 max-w-xl mx-auto">
            We partner exclusively with the world's most respected kitchen appliance brands — 
            bringing global quality to Indian homes.
          </p>
        </div>

        {/* Brand Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-gray-100">
          {BRANDS.map((brand) => (
            <div
              key={brand.id}
              className="group bg-white flex flex-col items-center justify-center py-12 px-6 text-center cursor-pointer hover:bg-[#1A1A1A] transition-all duration-400"
            >
              {/* Brand Name as elegant typography */}
              <div className="font-display text-2xl md:text-3xl font-light tracking-[0.15em] uppercase text-[#1A1A1A] group-hover:text-white transition-colors duration-400 mb-2">
                {brand.name}
              </div>
              <div className="text-[9px] tracking-[0.3em] uppercase text-gray-400 group-hover:text-[#C9A96E] transition-colors duration-400 mb-3">
                {brand.origin}
              </div>
              <div className="w-6 h-px bg-[#C9A96E] opacity-0 group-hover:opacity-100 transition-all duration-400 mb-3" />
              <p className="text-[10px] text-gray-400 group-hover:text-white/50 transition-colors duration-400 italic">
                "{brand.tagline}"
              </p>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-12 border-t border-gray-100">
          {[
            { number: '500+', label: 'Products', sublabel: 'from 8 premium brands' },
            { number: '1,200+', label: 'Happy Homes', sublabel: 'across 10 cities' },
            { number: '4.8★', label: 'Average Rating', sublabel: 'across all products' },
            { number: '100%', label: 'Genuine Products', sublabel: 'brand authorized only' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-4xl font-light text-[#1A1A1A] mb-1">{stat.number}</div>
              <div className="text-[#C9A96E] text-xs tracking-[0.2em] uppercase font-medium mb-1">{stat.label}</div>
              <div className="text-gray-400 text-xs">{stat.sublabel}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
