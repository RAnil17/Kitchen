import { Link } from 'react-router-dom';
import { useCompare } from '../context/CompareContext';
import { PRODUCTS, formatPrice } from '../data/products';
import { useCart } from '../context/CartContext';

function StarRow({ rating }) {
  return (
    <div className="flex gap-0.5 justify-center">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} className={`w-3.5 h-3.5 ${s <= Math.round(rating) ? 'text-[#C9A96E]' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

const COMPARE_ROWS = [
  { label: 'Brand', key: 'brand' },
  { label: 'Model', key: 'model' },
  { label: 'Our Price', key: 'ourPrice', render: (v) => <span className="font-bold text-[#1A1A1A] text-base">{formatPrice(v)}</span> },
  { label: 'MRP', key: 'mrp', render: (v) => <span className="line-through text-gray-400">{formatPrice(v)}</span> },
  { label: 'Savings', key: 'savings', render: (v) => <span className="text-[#C9A96E] font-semibold">{formatPrice(v)}</span> },
  { label: 'Rating', key: 'rating', render: (v, p) => (
    <div className="flex flex-col items-center gap-1">
      <StarRow rating={v} />
      <span className="text-[10px] text-gray-400">({p.reviewCount} reviews)</span>
    </div>
  )},
  { label: 'In Stock', key: 'inStock', render: (v) => (
    <span className={`inline-block text-[10px] font-semibold px-2 py-0.5 ${v ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'}`}>
      {v ? 'Available' : 'Out of Stock'}
    </span>
  )},
];

export default function ComparePage() {
  const { items, removeFromCompare, clearCompare } = useCompare();
  const { addToCart, isInCart } = useCart();

  const products = PRODUCTS.filter((p) => items.includes(p.id));

  return (
    <div className="min-h-screen bg-[#F8F6F2] pt-6">
      {/* Header */}
      <div className="bg-[#1A1A1A] text-white py-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-2 text-white/30 text-[10px] tracking-wider uppercase mb-5">
            <Link to="/" className="hover:text-white/60 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-[#C9A96E]">Compare Products</span>
          </div>
          <div className="flex items-end justify-between">
            <div>
              <h1 className="font-display text-4xl font-light">Compare Products</h1>
              <p className="text-white/40 text-sm mt-2">{products.length} of 4 products selected</p>
            </div>
            {products.length > 0 && (
              <button onClick={clearCompare} className="text-white/40 text-xs hover:text-white transition-colors tracking-wide">
                Clear All ×
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
        {products.length === 0 ? (
          <div className="text-center py-24">
            <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-gray-100">
              <svg className="w-8 h-8 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
              </svg>
            </div>
            <h2 className="font-display text-2xl font-light text-[#1A1A1A] mb-2">No products to compare</h2>
            <p className="text-gray-400 text-sm mb-8">Browse products and click "Compare" to add them here.</p>
            <Link to="/products" className="btn-primary">Browse Products</Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse">
              {/* Product images + header */}
              <thead>
                <tr>
                  <th className="w-32 lg:w-48 text-left py-4 pr-4 align-top">
                    <span className="text-[10px] tracking-[0.25em] uppercase text-gray-400 font-semibold">Comparing</span>
                  </th>
                  {products.map((product) => (
                    <th key={product.id} className="p-4 align-top text-center min-w-[180px]">
                      <div className="relative bg-white border border-gray-100 p-3 inline-block w-full">
                        <button
                          onClick={() => removeFromCompare(product.id)}
                          className="absolute top-2 right-2 w-6 h-6 flex items-center justify-center text-gray-300 hover:text-gray-600 transition-colors"
                        >
                          ×
                        </button>
                        <div className="bg-[#F8F6F2] mb-3" style={{ aspectRatio: '4/3' }}>
                          <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                        </div>
                        <p className="text-[10px] text-[#C9A96E] font-bold tracking-wider mb-1">{product.brand}</p>
                        <p className="text-xs font-medium text-[#1A1A1A] leading-snug line-clamp-2 mb-3">{product.name}</p>
                        <button
                          onClick={() => addToCart(product)}
                          className={`w-full py-2.5 text-[9px] font-bold tracking-widest uppercase transition-all duration-300 ${
                            isInCart(product.id)
                              ? 'bg-[#C9A96E] text-[#1A1A1A]'
                              : 'bg-[#1A1A1A] text-white hover:bg-[#C9A96E] hover:text-[#1A1A1A]'
                          }`}
                        >
                          {isInCart(product.id) ? '✓ In Cart' : 'Add to Cart'}
                        </button>
                      </div>
                    </th>
                  ))}
                  {/* Empty slots */}
                  {Array.from({ length: Math.max(0, 3 - products.length + 1) }).map((_, i) => (
                    <th key={`empty-${i}`} className="p-4 align-top min-w-[180px]">
                      <Link to="/products" className="block border-2 border-dashed border-gray-200 p-6 text-center hover:border-[#C9A96E] transition-colors group" style={{ aspectRatio: '3/4' }}>
                        <div className="flex flex-col items-center justify-center h-full gap-2">
                          <span className="text-2xl text-gray-200 group-hover:text-[#C9A96E] transition-colors">+</span>
                          <span className="text-[9px] text-gray-300 tracking-wide group-hover:text-[#C9A96E] transition-colors">Add Product</span>
                        </div>
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>

              {/* Comparison rows */}
              <tbody>
                {COMPARE_ROWS.map((row, rowIdx) => (
                  <tr key={row.key} className={rowIdx % 2 === 0 ? 'bg-white' : 'bg-[#F8F6F2]'}>
                    <td className="py-4 pr-4 text-[10px] font-semibold tracking-[0.1em] uppercase text-gray-400 align-middle">
                      {row.label}
                    </td>
                    {products.map((product) => (
                      <td key={product.id} className="p-4 text-sm text-[#1A1A1A] text-center align-middle border-l border-gray-100">
                        {row.render
                          ? row.render(product[row.key], product)
                          : product[row.key] || '—'
                        }
                      </td>
                    ))}
                    {Array.from({ length: Math.max(0, 3 - products.length + 1) }).map((_, i) => (
                      <td key={`empty-${i}`} className="p-4 text-center border-l border-gray-100 text-gray-200">—</td>
                    ))}
                  </tr>
                ))}

                {/* Specifications rows */}
                {(() => {
                  const allSpecKeys = [...new Set(products.flatMap((p) => Object.keys(p.specifications || {})))];
                  return allSpecKeys.map((specKey, idx) => (
                    <tr key={specKey} className={(COMPARE_ROWS.length + idx) % 2 === 0 ? 'bg-white' : 'bg-[#F8F6F2]'}>
                      <td className="py-4 pr-4 text-[10px] font-semibold tracking-[0.1em] uppercase text-gray-400 align-middle">
                        {specKey}
                      </td>
                      {products.map((product) => (
                        <td key={product.id} className="p-4 text-sm text-[#1A1A1A] text-center align-middle border-l border-gray-100">
                          {product.specifications?.[specKey] || '—'}
                        </td>
                      ))}
                      {Array.from({ length: Math.max(0, 3 - products.length + 1) }).map((_, i) => (
                        <td key={`empty-${i}`} className="p-4 text-center border-l border-gray-100 text-gray-200">—</td>
                      ))}
                    </tr>
                  ));
                })()}

                {/* Features row */}
                <tr className="bg-white">
                  <td className="py-4 pr-4 text-[10px] font-semibold tracking-[0.1em] uppercase text-gray-400 align-top">Key Features</td>
                  {products.map((product) => (
                    <td key={product.id} className="p-4 text-left align-top border-l border-gray-100">
                      <ul className="space-y-1.5">
                        {product.features.map((f) => (
                          <li key={f} className="flex items-center gap-2 text-xs text-gray-600">
                            <span className="w-1 h-1 rounded-full bg-[#C9A96E] shrink-0" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                  {Array.from({ length: Math.max(0, 3 - products.length + 1) }).map((_, i) => (
                    <td key={`empty-${i}`} className="p-4 border-l border-gray-100" />
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
