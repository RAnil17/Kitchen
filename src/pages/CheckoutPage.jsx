import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/products';

const STEPS = ['Contact', 'Address', 'Review', 'Confirm'];

export default function CheckoutPage() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const [step, setStep] = useState(0);
  const [ordered, setOrdered] = useState(false);
  const [form, setForm] = useState({
    name: '', email: '', phone: '',
    address: '', city: '', state: '', pincode: '',
  });

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleConfirm = () => {
    clearCart();
    setOrdered(true);
  };

  if (cartItems.length === 0 && !ordered) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 mb-4">Your cart is empty</p>
          <Link to="/products" className="btn-primary">Browse Products</Link>
        </div>
      </div>
    );
  }

  if (ordered) {
    const orderId = `KA-ORD-${Math.floor(Math.random() * 90000 + 10000)}`;
    return (
      <div className="min-h-screen pt-20 bg-[#F8F6F2] flex items-center justify-center">
        <div className="max-w-md w-full bg-white p-12 text-center shadow-sm">
          <div className="w-20 h-20 bg-[#C9A96E]/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-[#C9A96E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-[#C9A96E] text-[10px] tracking-[0.3em] uppercase mb-3">Order Confirmed</p>
          <h1 className="font-display text-3xl text-[#1A1A1A] mb-2">Thank You!</h1>
          <p className="text-gray-500 text-sm leading-relaxed mb-2">Your order <strong>{orderId}</strong> has been placed successfully.</p>
          <p className="text-gray-400 text-xs mb-8">Our team will call you within 24 hours to confirm delivery and installation scheduling.</p>
          <Link to="/" className="btn-primary inline-block">Return to Home</Link>
        </div>
      </div>
    );
  }

  const totalSavings = cartItems.reduce((s, i) => s + i.savings * i.qty, 0);

  return (
    <div className="min-h-screen bg-[#F8F6F2] pt-20">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-10">
          <h1 className="font-display text-4xl font-light text-[#1A1A1A] mb-4">Checkout</h1>
          {/* Progress */}
          <div className="flex items-center gap-0">
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center flex-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all ${
                  i <= step ? 'bg-[#1A1A1A] text-white' : 'bg-gray-200 text-gray-400'
                }`}>
                  {i < step ? '✓' : i + 1}
                </div>
                <span className={`ml-2 text-[10px] tracking-wider uppercase hidden sm:block ${i <= step ? 'text-[#1A1A1A]' : 'text-gray-400'}`}>{s}</span>
                {i < STEPS.length - 1 && <div className={`flex-1 h-px mx-4 ${i < step ? 'bg-[#C9A96E]' : 'bg-gray-200'}`} />}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            {step === 0 && (
              <div className="bg-white p-8">
                <h2 className="font-display text-xl text-[#1A1A1A] mb-6">Contact Information</h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] tracking-widest uppercase text-gray-500 mb-2">Full Name</label>
                      <input name="name" value={form.name} onChange={handleChange} className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-[#C9A96E]" placeholder="Your name" />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-widest uppercase text-gray-500 mb-2">Phone</label>
                      <input name="phone" value={form.phone} onChange={handleChange} className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-[#C9A96E]" placeholder="+91 98765 43210" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase text-gray-500 mb-2">Email</label>
                    <input name="email" value={form.email} onChange={handleChange} className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-[#C9A96E]" placeholder="you@example.com" />
                  </div>
                  <button onClick={() => setStep(1)} className="w-full btn-primary mt-4">Continue to Address →</button>
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="bg-white p-8">
                <h2 className="font-display text-xl text-[#1A1A1A] mb-6">Delivery Address</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase text-gray-500 mb-2">Street Address</label>
                    <textarea name="address" value={form.address} onChange={handleChange} rows={2} className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-[#C9A96E] resize-none" placeholder="Flat / Building / Street" />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] tracking-widest uppercase text-gray-500 mb-2">City</label>
                      <input name="city" value={form.city} onChange={handleChange} className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-[#C9A96E]" placeholder="Mumbai" />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-widest uppercase text-gray-500 mb-2">State</label>
                      <input name="state" value={form.state} onChange={handleChange} className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-[#C9A96E]" placeholder="Maharashtra" />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-widest uppercase text-gray-500 mb-2">Pincode</label>
                      <input name="pincode" value={form.pincode} onChange={handleChange} className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-[#C9A96E]" placeholder="400001" />
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button onClick={() => setStep(0)} className="btn-outline flex-1">← Back</button>
                    <button onClick={() => setStep(2)} className="btn-primary flex-1">Review Order →</button>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="bg-white p-8">
                <h2 className="font-display text-xl text-[#1A1A1A] mb-6">Review Your Order</h2>
                <div className="space-y-4 mb-6">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-4 border-b border-gray-50 pb-4">
                      <div className="w-16 h-16 bg-gray-100 overflow-hidden">
                        <img src={item.images?.[0]} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <div className="text-[#C9A96E] text-[10px] tracking-wider uppercase">{item.brand}</div>
                        <div className="text-[#1A1A1A] text-xs font-medium">{item.name}</div>
                        <div className="text-gray-400 text-xs mt-0.5">Qty: {item.qty}</div>
                      </div>
                      <div className="text-[#1A1A1A] text-sm font-semibold">{formatPrice(item.ourPrice * item.qty)}</div>
                    </div>
                  ))}
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep(1)} className="btn-outline flex-1">← Back</button>
                  <button onClick={handleConfirm} className="btn-gold flex-1">Confirm Order ✓</button>
                </div>
                <p className="text-gray-400 text-[10px] text-center mt-4">Our team will call you to confirm before dispatch. No online payment required now.</p>
              </div>
            )}
          </div>

          {/* Summary */}
          <div className="bg-white p-6 h-fit">
            <h3 className="font-display text-lg text-[#1A1A1A] mb-4">Summary</h3>
            <div className="space-y-2 text-sm mb-4">
              <div className="flex justify-between text-gray-500">
                <span>{cartItems.length} item{cartItems.length !== 1 ? 's' : ''}</span>
                <span>{formatPrice(cartTotal + totalSavings)}</span>
              </div>
              <div className="flex justify-between text-[#C9A96E]">
                <span>Your savings</span>
                <span>−{formatPrice(totalSavings)}</span>
              </div>
              <div className="border-t pt-2 flex justify-between font-bold text-[#1A1A1A]">
                <span>Total</span>
                <span className="text-lg">{formatPrice(cartTotal)}</span>
              </div>
            </div>
            <div className="bg-[#F8F6F2] p-3 text-center">
              <p className="text-[#C9A96E] text-xs font-medium">Saving {formatPrice(totalSavings)} vs MRP</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
