export default function PriceTransparency() {
  const steps = [
    {
      label: 'Manufacturer Cost',
      percent: 50,
      color: 'bg-gray-200',
      textColor: 'text-gray-500',
      description: 'What it costs to make',
      example: '₹42,500',
    },
    {
      label: 'Distributor Margin',
      percent: 10,
      color: 'bg-gray-300',
      textColor: 'text-gray-500',
      description: 'National distributor cut',
      example: '+₹8,500',
    },
    {
      label: 'Dealer Margin',
      percent: 15,
      color: 'bg-gray-400',
      textColor: 'text-gray-600',
      description: 'Regional dealer profit',
      example: '+₹12,750',
    },
    {
      label: 'Retail Margin',
      percent: 20,
      color: 'bg-[#1A1A1A]',
      textColor: 'text-[#1A1A1A]',
      description: 'Showroom overhead & markup',
      example: '+₹17,000',
    },
  ];

  return (
    <section className="py-24 bg-[#1A1A1A] text-white" id="pricing">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Explanation */}
          <div>
            <p className="text-[#C9A96E] text-xs tracking-[0.35em] uppercase mb-4 font-medium">Why We're Different</p>
            <div className="w-12 h-px bg-[#C9A96E] mb-6" />
            <h2 className="font-display text-4xl md:text-5xl font-light text-white leading-tight mb-6">
              Radical Price
              <br />
              <em className="italic text-[#C9A96E]">Transparency</em>
            </h2>
            <p className="text-white/60 text-base leading-relaxed mb-8 font-light">
              The traditional kitchen appliance supply chain adds 40–60% to what you actually pay. 
              We work directly with brand distributors, cutting out unnecessary middlemen and passing 
              the savings directly to you.
            </p>

            {/* Example Box */}
            <div className="border border-white/10 p-6 mb-8">
              <div className="text-[#C9A96E] text-[10px] tracking-[0.3em] uppercase mb-4 font-medium">
                Example: Bosch Island Chimney
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center border-b border-white/5 pb-3">
                  <span className="text-white/50 text-sm">MRP</span>
                  <span className="text-white/50 text-sm line-through">₹85,000</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-3">
                  <span className="text-white/50 text-sm">Market Price</span>
                  <span className="text-white/50 text-sm line-through">₹79,000</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-3">
                  <span className="text-white text-sm font-medium">Our Price</span>
                  <span className="text-white text-xl font-semibold">₹69,999</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#C9A96E] text-sm font-medium">You Save</span>
                  <span className="text-[#C9A96E] text-lg font-bold">₹15,001</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="text-center border border-white/10 p-4">
                <div className="font-display text-3xl text-[#C9A96E] font-light mb-1">15–25%</div>
                <div className="text-white/40 text-xs tracking-wider uppercase">Below Market Price</div>
              </div>
              <div className="text-center border border-white/10 p-4">
                <div className="font-display text-3xl text-[#C9A96E] font-light mb-1">100%</div>
                <div className="text-white/40 text-xs tracking-wider uppercase">Genuine Products</div>
              </div>
            </div>
          </div>

          {/* Right: Chain Visual */}
          <div>
            <div className="text-[10px] tracking-[0.3em] uppercase text-white/40 mb-8 font-medium">
              Traditional Supply Chain
            </div>
            <div className="space-y-1 mb-8">
              {steps.map((step, idx) => (
                <div key={step.label} className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-white/60 text-xs tracking-wider">{step.label}</span>
                      <span className="text-white/40 text-xs">{step.example}</span>
                    </div>
                    <div className="h-8 bg-white/5 relative overflow-hidden">
                      <div
                        className={`h-full ${step.color} opacity-80 transition-all duration-1000`}
                        style={{ width: `${step.percent * 2}%` }}
                      />
                    </div>
                  </div>
                  <div className="text-white/40 text-xs w-8 text-right">{step.percent}%</div>
                </div>
              ))}
            </div>

            {/* Arrow Down */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 h-px bg-white/10" />
              <div className="text-white/30 text-xs tracking-widest uppercase">vs</div>
              <div className="flex-1 h-px bg-white/10" />
            </div>

            {/* Our Price Bar */}
            <div className="border border-[#C9A96E]/30 p-6 bg-[#C9A96E]/5">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[#C9A96E] text-xs tracking-[0.3em] uppercase font-medium">Our Direct Price</span>
                <span className="text-[#C9A96E] text-sm font-semibold">Up to 25% Less</span>
              </div>
              <div className="h-8 bg-white/5 relative overflow-hidden">
                <div className="h-full bg-[#C9A96E] opacity-80" style={{ width: '75%' }} />
              </div>
              <p className="text-white/40 text-xs mt-3 leading-relaxed">
                We work directly with brand-authorized distributors, eliminating dealer and retail overhead so you save significantly on every purchase.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
