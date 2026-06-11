import { useQuote } from '../../context/QuoteContext';
import { formatPrice } from '../../data/products';

export default function QuoteDrawer({ open, onClose }) {
  const { quoteItems, quoteCount, quoteTotal, removeFromQuote, clearQuote, generateQuotePDF } = useQuote();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100]">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col animate-slide-in-right">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div>
            <h2 className="font-display text-xl font-medium text-[#1A1A1A]">Quote Cart</h2>
            <p className="text-gray-400 text-xs mt-0.5">{quoteCount} item{quoteCount !== 1 ? 's' : ''} selected for quote</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-[#1A1A1A] hover:bg-gray-100 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Info Banner */}
        <div className="bg-[#C9A96E]/10 border-b border-[#C9A96E]/20 px-6 py-3">
          <p className="text-[#1A1A1A] text-[11px] leading-relaxed">
            <strong>What's a Quote Cart?</strong> Add items here to get a formal quotation with best prices. 
            Our sales team will contact you within 24 hours.
          </p>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {quoteItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-16">
              <div className="text-gray-200 text-6xl mb-4">📋</div>
              <p className="text-gray-500 text-sm font-medium mb-1">No items in quote</p>
              <p className="text-gray-400 text-xs mb-6">Click "Request Quote" on any product to add it here.</p>
              <button onClick={onClose} className="btn-outline">Browse Products</button>
            </div>
          ) : (
            <div className="space-y-4">
              {quoteItems.map((item, idx) => (
                <div key={item.id} className="flex gap-4 border-b border-gray-50 pb-4">
                  <div className="w-6 h-6 bg-[#1A1A1A] text-white text-[10px] flex items-center justify-center shrink-0 mt-1 font-medium">
                    {idx + 1}
                  </div>
                  <div className="w-16 h-16 bg-gray-100 overflow-hidden shrink-0">
                    <img src={item.images?.[0]} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[#C9A96E] text-[10px] tracking-wider uppercase mb-0.5">{item.brand}</div>
                    <h4 className="text-[#1A1A1A] text-xs font-medium leading-snug mb-1 line-clamp-2">{item.name}</h4>
                    <div className="flex items-center gap-2">
                      <span className="text-[#1A1A1A] text-xs font-semibold">{formatPrice(item.ourPrice)}</span>
                      <span className="text-gray-300 text-xs line-through">{formatPrice(item.mrp)}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromQuote(item.id)}
                    className="text-gray-300 hover:text-red-400 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {quoteItems.length > 0 && (
          <div className="border-t border-gray-100 p-6 bg-gray-50">
            <div className="flex justify-between items-center mb-1">
              <span className="text-gray-500 text-xs tracking-wider uppercase">Quote Total (Our Price)</span>
              <span className="text-[#1A1A1A] text-lg font-bold">{formatPrice(quoteTotal)}</span>
            </div>
            <div className="text-[#C9A96E] text-xs text-right mb-4">
              vs MRP of {formatPrice(quoteItems.reduce((s, i) => s + i.mrp, 0))}
            </div>

            <div className="space-y-2">
              <button
                onClick={() => { generateQuotePDF(); onClose(); }}
                className="w-full bg-[#1A1A1A] text-white py-3.5 text-[10px] font-semibold tracking-widest uppercase hover:bg-[#C9A96E] hover:text-[#1A1A1A] transition-all duration-300"
              >
                Download Quotation PDF
              </button>
              <a
                href="#consultation"
                onClick={onClose}
                className="block w-full text-center border border-gray-200 text-gray-600 py-3 text-[10px] font-medium tracking-widest uppercase hover:border-[#1A1A1A] hover:text-[#1A1A1A] transition-all"
              >
                Send to Sales Team
              </a>
              <button
                onClick={clearQuote}
                className="w-full text-gray-400 text-[10px] tracking-wider uppercase hover:text-red-500 transition-colors py-1"
              >
                Clear Quote
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
