import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../data/products';
import { Link } from 'react-router-dom';

export default function CartDrawer({ open, onClose }) {
  const { cartItems, cartTotal, removeFromCart, updateQty, cartCount } = useCart();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100]">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col animate-slide-in-right">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div>
            <h2 className="font-display text-xl font-medium text-[#1A1A1A]">Shopping Cart</h2>
            <p className="text-gray-400 text-xs mt-0.5">{cartCount} item{cartCount !== 1 ? 's' : ''}</p>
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

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-16">
              <div className="text-gray-200 text-6xl mb-4">🛒</div>
              <p className="text-gray-500 text-sm font-medium mb-1">Your cart is empty</p>
              <p className="text-gray-400 text-xs mb-6">Browse our premium kitchen appliances and find what you love.</p>
              <button onClick={onClose} className="btn-primary">
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-4 border-b border-gray-50 pb-4">
                  <div className="w-20 h-20 bg-gray-100 overflow-hidden shrink-0">
                    <img src={item.images?.[0]} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[#C9A96E] text-[10px] tracking-wider uppercase mb-0.5">{item.brand}</div>
                    <h4 className="text-[#1A1A1A] text-xs font-medium leading-snug mb-2 line-clamp-2">{item.name}</h4>
                    <div className="flex items-center gap-3">
                      {/* Qty */}
                      <div className="flex items-center border border-gray-200">
                        <button
                          onClick={() => updateQty(item.id, item.qty - 1)}
                          className="w-7 h-7 flex items-center justify-center text-gray-400 hover:text-[#1A1A1A] hover:bg-gray-50 transition-colors text-sm"
                        >
                          −
                        </button>
                        <span className="w-8 text-center text-xs font-medium text-[#1A1A1A]">{item.qty}</span>
                        <button
                          onClick={() => updateQty(item.id, item.qty + 1)}
                          className="w-7 h-7 flex items-center justify-center text-gray-400 hover:text-[#1A1A1A] hover:bg-gray-50 transition-colors text-sm"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-[10px] text-gray-400 hover:text-red-500 transition-colors tracking-wider uppercase"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="text-[#1A1A1A] text-sm font-semibold">
                      {formatPrice(item.ourPrice * item.qty)}
                    </div>
                    {item.qty > 1 && (
                      <div className="text-gray-400 text-[10px]">{formatPrice(item.ourPrice)} each</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="border-t border-gray-100 p-6 bg-gray-50">
            {/* Subtotal */}
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-500 text-xs tracking-wider uppercase">Subtotal</span>
              <span className="text-[#1A1A1A] text-lg font-bold">{formatPrice(cartTotal)}</span>
            </div>
            <div className="text-[#C9A96E] text-xs text-right mb-4">
              You're saving {formatPrice(cartItems.reduce((s, i) => s + i.savings * i.qty, 0))} on this order
            </div>
            <p className="text-gray-400 text-[10px] mb-4">Shipping & installation charges calculated at checkout.</p>

            <div className="space-y-2">
              <Link
                to="/checkout"
                onClick={onClose}
                className="block w-full text-center bg-[#1A1A1A] text-white py-3.5 text-[10px] font-semibold tracking-widest uppercase hover:bg-[#C9A96E] hover:text-[#1A1A1A] transition-all duration-300"
              >
                Proceed to Checkout
              </Link>
              <Link
                to="/cart"
                onClick={onClose}
                className="block w-full text-center border border-gray-200 text-gray-600 py-3 text-[10px] font-medium tracking-widest uppercase hover:border-[#1A1A1A] hover:text-[#1A1A1A] transition-all duration-300"
              >
                View Full Cart
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
