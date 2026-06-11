import { useState } from 'react';
import { PROJECTS } from '../../data/projects';

export default function ProjectGallery() {
  const [activeProject, setActiveProject] = useState(0);
  const [showAfter, setShowAfter]         = useState(false);

  const project    = PROJECTS[activeProject];
  const currentSrc = showAfter ? project.afterImage : project.beforeImage;

  return (
    <section className="py-24 bg-[#F8F6F2]" id="projects">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* ── Header ── */}
        <div className="text-center mb-16">
          <p className="section-label mb-4">Real Work. Real Results.</p>
          <div className="divider-gold" />
          <h2 className="section-title mt-4">Project Gallery</h2>
          <p className="section-subtitle mt-4 max-w-xl mx-auto">
            From consultation to installation — see how we've transformed kitchens across India.
          </p>
        </div>

        {/* ── Main Viewer ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">

          {/* Left: Image */}
          <div>
            {/* Image frame */}
            <div className="relative overflow-hidden bg-[#111]" style={{ aspectRatio: '4/3' }}>
              <img
                key={currentSrc}
                src={currentSrc}
                alt={showAfter ? 'After renovation' : 'Before renovation'}
                className="w-full h-full object-cover animate-fade-in"
              />
              {/* Badge */}
              <div className={`absolute top-4 left-4 px-3 py-1.5 text-[10px] tracking-widest uppercase font-bold z-10 ${
                showAfter
                  ? 'bg-[#C9A96E] text-[#1A1A1A]'
                  : 'bg-[#1A1A1A] text-white'
              }`}>
                {showAfter ? '✦ After' : 'Before'}
              </div>
            </div>

            {/* Toggle buttons */}
            <div className="flex mt-3">
              <button
                onClick={() => setShowAfter(false)}
                className={`flex-1 py-3 text-[10px] tracking-widest uppercase font-semibold transition-all ${
                  !showAfter
                    ? 'bg-[#1A1A1A] text-white'
                    : 'bg-white text-gray-400 border border-gray-200 hover:border-gray-400'
                }`}
              >
                Before
              </button>
              <button
                onClick={() => setShowAfter(true)}
                className={`flex-1 py-3 text-[10px] tracking-widest uppercase font-semibold transition-all ${
                  showAfter
                    ? 'bg-[#C9A96E] text-[#1A1A1A]'
                    : 'bg-white text-gray-400 border border-gray-200 hover:border-gray-400'
                }`}
              >
                After ✦
              </button>
            </div>
          </div>

          {/* Right: Project Details */}
          <div className="flex flex-col justify-center">
            <div className="text-[#C9A96E] text-[10px] tracking-[0.3em] uppercase mb-3">{project.client}</div>
            <h3 className="font-display text-2xl md:text-3xl font-light text-[#1A1A1A] leading-tight mb-4">
              {project.title}
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-6 font-light">{project.requirement}</p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="border border-gray-200 p-4 bg-white">
                <div className="text-[#C9A96E] text-[10px] tracking-widest uppercase mb-1">Budget</div>
                <div className="text-[#1A1A1A] text-lg font-semibold">{project.budget}</div>
              </div>
              <div className="border border-gray-200 p-4 bg-white">
                <div className="text-[#C9A96E] text-[10px] tracking-widest uppercase mb-1">Timeline</div>
                <div className="text-[#1A1A1A] text-lg font-semibold">{project.timeline}</div>
              </div>
            </div>

            {/* Products */}
            <div className="mb-6">
              <div className="text-[10px] tracking-[0.25em] uppercase text-gray-400 mb-3">Products Used</div>
              <div className="flex flex-wrap gap-2">
                {project.appliances.map((a) => (
                  <span key={a}
                    className="text-[10px] bg-white border border-gray-200 px-3 py-1.5 text-gray-600 hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors">
                    {a}
                  </span>
                ))}
              </div>
            </div>

            {/* Testimonial */}
            <div className="border-l-2 border-[#C9A96E] pl-5 py-2">
              <p className="text-gray-600 text-sm italic leading-relaxed">{project.testimonial}</p>
              <div className="flex mt-2 gap-0.5">
                {[1,2,3,4,5].map((s) => (
                  <svg key={s} className="w-3.5 h-3.5 text-[#C9A96E]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-[10px] text-gray-400 mt-1 tracking-wide">— {project.client}</p>
            </div>
          </div>
        </div>

        {/* ── Project Thumbnails ── */}
        <div className="grid grid-cols-3 gap-3">
          {PROJECTS.map((p, idx) => (
            <button
              key={p.id}
              onClick={() => { setActiveProject(idx); setShowAfter(false); }}
              className={`relative overflow-hidden group transition-all duration-300 ${
                activeProject === idx
                  ? 'ring-2 ring-[#C9A96E] ring-offset-2'
                  : 'opacity-70 hover:opacity-100'
              }`}
              style={{ aspectRatio: '4/3' }}
            >
              <img
                src={p.afterImage}
                alt={p.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-3">
                <p className="text-white text-[9px] tracking-wide font-semibold">{p.title.split('—')[0].trim()}</p>
                {activeProject === idx && (
                  <span className="text-[#C9A96E] text-[8px] tracking-widest uppercase font-bold">● Viewing</span>
                )}
              </div>
              {activeProject !== idx && (
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#C9A96E] transition-colors duration-300" />
              )}
            </button>
          ))}
        </div>

        {/* ── CTA ── */}
        <div className="text-center mt-12">
          <a href="#consultation" className="btn-primary inline-block">
            Start Your Kitchen Project →
          </a>
        </div>

      </div>
    </section>
  );
}
