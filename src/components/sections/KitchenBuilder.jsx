import { useState } from 'react';
import { CATEGORIES } from '../../data/categories';
import { getProductsByCategory, formatPrice } from '../../data/products';
import { useQuote } from '../../context/QuoteContext';

const BUILDER_ITEMS = [
  { id: 'chimneys', icon: '💨', label: 'Chimney', required: true },
  { id: 'hobs', icon: '🔥', label: 'Hob', required: true },
  { id: 'ovens', icon: '🍕', label: 'Built-in Oven', required: false },
  { id: 'microwaves', icon: '📡', label: 'Microwave', required: false },
  { id: 'dishwashers', icon: '🍽️', label: 'Dishwasher', required: false },
  { id: 'sinks', icon: '🚰', label: 'Sink', required: false },
  { id: 'water-purifiers', icon: '💧', label: 'Water Purifier', required: false },
  { id: 'refrigerators', icon: '❄️', label: 'Refrigerator', required: false },
];

export default function KitchenBuilder() {
  const [selected, setSelected] = useState(['chimneys', 'hobs']);
  const [selectedProducts, setSelectedProducts] = useState({});
  const { addToQuote } = useQuote();

  const toggleCategory = (catId, required) => {
    if (required) return;
    setSelected((prev) =>
      prev.includes(catId) ? prev.filter((c) => c !== catId) : [...prev, catId]
    );
  };

  const getDefaultProduct = (catId) => {
    const products = getProductsByCategory(catId);
    return products[0] || null;
  };

  const totalEstimate = selected.reduce((sum, catId) => {
    const product = selectedProducts[catId] || getDefaultProduct(catId);
    return sum + (product?.ourPrice || 0);
  }, 0);

  const handleGenerateQuote = () => {
    selected.forEach((catId) => {
      const product = selectedProducts[catId] || getDefaultProduct(catId);
      if (product) addToQuote(product);
    });
    document.querySelector('#consultation')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-24 bg-white" id="builder">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-label mb-4">Personalize Your Space</p>
          <div className="divider-gold" />
          <h2 className="section-title mt-4">Build My Kitchen</h2>
          <p className="section-subtitle mt-4 max-w-xl mx-auto">
            Select the appliances you need. We'll create a personalized quote and connect you with our kitchen expert.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Appliance Selector */}
          <div className="lg:col-span-2">
            <div className="text-[10px] tracking-[0.3em] uppercase text-gray-400 mb-6 font-medium">
              Select Appliances
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {BUILDER_ITEMS.map((item) => {
                const isSelected = selected.includes(item.id);
                const product = getDefaultProduct(item.id);

                return (
                  <button
                    key={item.id}
                    onClick={() => toggleCategory(item.id, item.required)}
                    className={`relative p-4 text-center border-2 transition-all duration-300 ${
                      isSelected
                        ? 'border-[#C9A96E] bg-[#C9A96E]/5'
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    } ${item.required ? 'cursor-default' : 'cursor-pointer hover:-translate-y-0.5'}`}
                  >
                    {item.required && (
                      <span className="absolute top-1.5 right-1.5 text-[8px] text-[#C9A96E] tracking-wider uppercase font-medium">
                        Required
                      </span>
                    )}
                    {isSelected && !item.required && (
                      <span className="absolute top-1.5 left-1.5 w-4 h-4 bg-[#C9A96E] rounded-full flex items-center justify-center">
                        <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    )}
                    <div className="text-3xl mb-2">{item.icon}</div>
                    <div className={`text-[10px] font-medium tracking-wider uppercase ${
                      isSelected ? 'text-[#1A1A1A]' : 'text-gray-400'
                    }`}>
                      {item.label}
                    </div>
                    {product && (
                      <div className={`text-[9px] mt-1 ${isSelected ? 'text-[#C9A96E]' : 'text-gray-300'}`}>
                        from {formatPrice(product.ourPrice)}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Summary */}
          <div className="bg-[#F8F6F2] p-6 h-fit sticky top-24">
            <div className="text-[10px] tracking-[0.3em] uppercase text-[#C9A96E] mb-5 font-medium">
              Your Selection
            </div>

            {/* Selected Items */}
            <div className="space-y-3 mb-6">
              {selected.map((catId) => {
                const item = BUILDER_ITEMS.find((b) => b.id === catId);
                const product = getDefaultProduct(catId);
                return (
                  <div key={catId} className="flex items-center justify-between py-2 border-b border-gray-200">
                    <div className="flex items-center gap-2">
                      <span>{item?.icon}</span>
                      <span className="text-xs text-gray-600">{item?.label}</span>
                    </div>
                    {product && (
                      <span className="text-xs font-medium text-[#1A1A1A]">{formatPrice(product.ourPrice)}</span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Total */}
            <div className="border-t border-gray-300 pt-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-xs tracking-wider uppercase text-gray-500">Estimated Total</span>
                <span className="text-2xl font-bold text-[#1A1A1A]">{formatPrice(totalEstimate)}</span>
              </div>
              <p className="text-[10px] text-gray-400 mt-1.5">
                * Indicative pricing. Actual quote may vary based on model selection.
              </p>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <button
                onClick={handleGenerateQuote}
                className="w-full bg-[#1A1A1A] text-white py-3.5 text-[10px] font-semibold tracking-widest uppercase hover:bg-[#C9A96E] hover:text-[#1A1A1A] transition-all duration-300"
              >
                Generate Quote →
              </button>
              <a
                href="#consultation"
                className="block w-full text-center border border-gray-300 text-gray-600 py-3 text-[10px] font-medium tracking-widest uppercase hover:border-[#1A1A1A] hover:text-[#1A1A1A] transition-all duration-300"
              >
                Book Consultation
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
