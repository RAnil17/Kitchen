import { Link } from 'react-router-dom';
import { CATEGORIES } from '../../data/categories';

// Fallback gradient colors per category if image fails
const FALLBACK_GRADIENTS = {
  chimneys:        'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
  hobs:            'linear-gradient(135deg, #7f1d1d 0%, #991b1b 100%)',
  ovens:           'linear-gradient(135deg, #1e3a5f 0%, #1e40af 100%)',
  microwaves:      'linear-gradient(135deg, #1f2937 0%, #374151 100%)',
  dishwashers:     'linear-gradient(135deg, #0f4c75 0%, #1b6ca8 100%)',
  sinks:           'linear-gradient(135deg, #1a2a1a 0%, #2d4a2d 100%)',
  'water-purifiers': 'linear-gradient(135deg, #0c3547 0%, #1a6985 100%)',
  refrigerators:   'linear-gradient(135deg, #1a1a3e 0%, #2d2d6e 100%)',
};

// Best object-position per image type
const IMG_POSITION = {
  chimneys:        'center center',
  hobs:            'center center',
  ovens:           'center center',
  microwaves:      'center center',
  dishwashers:     'center top',
  sinks:           'center center',
  'water-purifiers': 'center center',
  refrigerators:   'center center',
};

export default function FeaturedCategories() {
  const featured = CATEGORIES[0]; // Chimneys as hero
  const rest = CATEGORIES.slice(1, 7); // Next 6 categories

  const handleImgError = (e) => {
    e.target.style.display = 'none';
  };

  return (
    <section className="py-20 bg-white" id="categories">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="section-label mb-3">Everything for Your Kitchen</p>
          <div className="divider-gold" />
          <h2 className="section-title mt-4">Shop by Category</h2>
        </div>

        {/* Hero + grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Large featured card — Chimneys */}
          <Link
            to={`/products/${featured.id}`}
            className="lg:col-span-1 lg:row-span-2 relative group overflow-hidden block"
            style={{ minHeight: '420px' }}
          >
            <div
              className="absolute inset-0"
              style={{ background: FALLBACK_GRADIENTS[featured.id] }}
            />
            <img
              src={featured.image}
              alt={featured.label}
              onError={handleImgError}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 absolute inset-0"
              style={{ objectPosition: IMG_POSITION[featured.id] }}
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
            <div className="absolute inset-0 p-7 flex flex-col justify-end">
              <span className="text-3xl mb-2">{featured.icon}</span>
              <p className="text-[#C9A96E] text-[9px] tracking-[0.3em] uppercase font-semibold mb-1">
                {featured.count}+ Models
              </p>
              <h3 className="font-display text-3xl text-white font-light mb-1">{featured.label}</h3>
              <p className="text-white/50 text-xs leading-relaxed mb-4">{featured.description}</p>
              <span className="inline-block bg-[#C9A96E] text-[#1A1A1A] text-[9px] font-bold tracking-widest uppercase px-4 py-2 w-fit opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Shop Now →
              </span>
            </div>
          </Link>

          {/* Small category grid — 6 remaining */}
          <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-3 gap-4">
            {rest.map((cat) => (
              <Link
                key={cat.id}
                to={`/products/${cat.id}`}
                className="relative group overflow-hidden block"
                style={{ minHeight: '190px' }}
              >
                {/* Fallback background */}
                <div
                  className="absolute inset-0"
                  style={{ background: FALLBACK_GRADIENTS[cat.id] }}
                />
                <img
                  src={cat.image}
                  alt={cat.label}
                  onError={handleImgError}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 absolute inset-0"
                  style={{ objectPosition: IMG_POSITION[cat.id] }}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10 group-hover:from-black/90 transition-all duration-300" />
                <div className="absolute inset-0 p-4 flex flex-col justify-end">
                  <span className="text-2xl mb-1.5">{cat.icon}</span>
                  <h3 className="text-white font-semibold text-sm leading-none mb-1">{cat.label}</h3>
                  <p className="text-white/45 text-[9px] tracking-wide">{cat.count}+ models</p>
                </div>
                {/* Hover gold border */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#C9A96E] transition-colors duration-300 pointer-events-none" />
              </Link>
            ))}
          </div>
        </div>

        {/* View all CTA */}
        <div className="text-center mt-8">
          <Link to="/products" className="btn-primary">
            View All {CATEGORIES.reduce((s, c) => s + c.count, 0)}+ Appliances →
          </Link>
        </div>
      </div>
    </section>
  );
}
