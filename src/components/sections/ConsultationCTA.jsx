import { useState } from 'react';

export default function ConsultationCTA() {
  const [form, setForm] = useState({
    name: '', phone: '', email: '', city: '', requirement: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const cities = ['Mumbai', 'Delhi / NCR', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune', 'Kolkata', 'Other'];

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    // Replace with actual form submission logic
    setSubmitted(true);
  };

  return (
    <section
      className="relative py-24 overflow-hidden"
      id="consultation"
      style={{
        background: 'linear-gradient(135deg, #1A1A1A 0%, #2D2D2D 50%, #1A1A1A 100%)',
      }}
    >
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C9A96E' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left Content */}
          <div>
            <p className="text-[#C9A96E] text-xs tracking-[0.4em] uppercase mb-5 font-medium">Free Service</p>
            <div className="w-12 h-px bg-[#C9A96E] mb-6" />
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-white leading-tight mb-6">
              Book Your Free
              <br />
              <em className="italic text-[#C9A96E]">Kitchen Consultation</em>
            </h2>
            <p className="text-white/60 text-base font-light leading-relaxed mb-10 max-w-md">
              Speak with our kitchen specialists. We'll understand your requirements, suggest the right appliances, 
              and create a customized quote — all at no charge.
            </p>

            {/* What to Expect */}
            <div className="space-y-4">
              {[
                { icon: '📐', title: 'Kitchen Assessment', desc: 'We review your kitchen layout and suggest the best appliance placements' },
                { icon: '💰', title: 'Transparent Quote', desc: 'Receive a detailed breakdown with our best prices, no hidden costs' },
                { icon: '🔧', title: 'Professional Installation', desc: 'Our certified technicians ensure perfect installation with manufacturer warranty intact' },
                { icon: '🤝', title: 'After-Sales Support', desc: 'Dedicated support for service, warranty claims, and annual maintenance' },
              ].map((item) => (
                <div key={item.title} className="flex gap-4 items-start">
                  <span className="text-xl shrink-0 mt-0.5">{item.icon}</span>
                  <div>
                    <div className="text-white text-sm font-medium mb-0.5">{item.title}</div>
                    <div className="text-white/40 text-xs leading-relaxed">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-white p-8">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-[#C9A96E]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-[#C9A96E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-display text-2xl text-[#1A1A1A] mb-2">Thank You!</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Our kitchen specialist will call you within 24 hours to schedule your free consultation.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-[#C9A96E] text-xs tracking-widest uppercase underline underline-offset-4 hover:text-[#1A1A1A] transition-colors"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <>
                <h3 className="font-display text-xl text-[#1A1A1A] mb-1">Get in Touch</h3>
                <p className="text-gray-400 text-xs mb-6">All fields are required</p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] tracking-[0.2em] uppercase text-gray-500 mb-2 font-medium">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Rajesh Sharma"
                        className="w-full border border-gray-200 px-4 py-3 text-sm text-[#1A1A1A] placeholder-gray-300 focus:outline-none focus:border-[#C9A96E] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-[0.2em] uppercase text-gray-500 mb-2 font-medium">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className="w-full border border-gray-200 px-4 py-3 text-sm text-[#1A1A1A] placeholder-gray-300 focus:outline-none focus:border-[#C9A96E] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-[0.2em] uppercase text-gray-500 mb-2 font-medium">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="rajesh@example.com"
                      className="w-full border border-gray-200 px-4 py-3 text-sm text-[#1A1A1A] placeholder-gray-300 focus:outline-none focus:border-[#C9A96E] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-[0.2em] uppercase text-gray-500 mb-2 font-medium">
                      City
                    </label>
                    <select
                      name="city"
                      required
                      value={form.city}
                      onChange={handleChange}
                      className="w-full border border-gray-200 px-4 py-3 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#C9A96E] transition-colors bg-white"
                    >
                      <option value="">Select your city</option>
                      {cities.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-[0.2em] uppercase text-gray-500 mb-2 font-medium">
                      Your Requirement
                    </label>
                    <textarea
                      name="requirement"
                      required
                      value={form.requirement}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Tell us about your kitchen project — new build, renovation, specific appliances you're interested in..."
                      className="w-full border border-gray-200 px-4 py-3 text-sm text-[#1A1A1A] placeholder-gray-300 focus:outline-none focus:border-[#C9A96E] transition-colors resize-none"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      type="submit"
                      className="flex-1 bg-[#1A1A1A] text-white py-3.5 text-[10px] font-semibold tracking-widest uppercase hover:bg-[#C9A96E] hover:text-[#1A1A1A] transition-all duration-300"
                    >
                      Book Consultation
                    </button>
                    <a
                      href="tel:+919876543210"
                      className="flex-1 border border-gray-200 text-gray-600 py-3.5 text-[10px] font-medium tracking-widest uppercase text-center hover:border-[#1A1A1A] hover:text-[#1A1A1A] transition-all duration-300"
                    >
                      📞 Talk to Expert
                    </a>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
