import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/products';

export default function CartPage() {
  const { cartItems, cartTotal, removeFromCart, updateQty, clearCart } = useCart();

  const totalSavings = cartItems.reduce((s, i) => s + i.savings * i.qty, 0);
  const totalMrp = cartItems.reduce((s, i) => s + i.mrp * i.qty, 0);

  return (
    <div className="min-h-screen bg-[#F8F6F2] pt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-10">
          <p className="section-label mb-3">Your Selection</p>
          <h1 className="font-display text-4xl font-light text-[#1A1A1A]">Shopping Cart</h1>
        </div>

        {cartItems.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-gray-200 text-8xl mb-6">🛒</div>
            <h2 className="font-display text-2xl text-[#1A1A1A] mb-2">Your cart is empty</h2>
            <p className="text-gray-400 text-sm mb-8">Explore our premium kitchen appliances and find what you love.</p>
            <Link to="/products" className="btn-primary">Browse Products</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="bg-white p-5 flex gap-5">
                  <div className="w-24 h-24 bg-gray-100 overflow-hidden shrink-0">
                    <img src={item.images?.[0]} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[#C9A96E] text-[10px] tracking-widest uppercase mb-0.5">{item.brand}</div>
                    <h3 className="text-[#1A1A1A] text-sm font-medium leading-snug mb-3">{item.name}</h3>
                    <div className="flex items-center gap-4 flex-wrap">
                      {/* Qty control */}
                      <div className="flex items-center border border-gray-200">
                        <button
                          onClick={() => updateQty(item.id, item.qty - 1)}
                          className="w-8 h-8 flex items-center justify-center text-gray-400 hover:bg-gray-50 text-lg"
                        >
                          −
                        </button>
                        <span className="w-10 text-center text-sm font-medium">{item.qty}</span>
                        <button
                          onClick={() => updateQty(item.id, item.qty + 1)}
                          className="w-8 h-8 flex items-center justify-center text-gray-400 hover:bg-gray-50 text-lg"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-[10px] text-gray-400 tracking-wider uppercase hover:text-red-500 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-[#1A1A1A] text-base font-bold mb-0.5">{formatPrice(item.ourPrice * item.qty)}</div>
                    <div className="text-gray-400 text-xs line-through">{formatPrice(item.mrp * item.qty)}</div>
                    <div className="text-[#C9A96E] text-xs mt-1">Save {formatPrice(item.savings * item.qty)}</div>
                  </div>
                </div>
              ))}

              <button
                onClick={clearCart}
                className="text-gray-400 text-[10px] tracking-widest uppercase hover:text-red-500 transition-colors"
              >
                Clear All Items
              </button>
            </div>

            {/* Order Summary */}
            <div className="bg-white p-6 h-fit sticky top-24">
              <h2 className="font-display text-xl text-[#1A1A1A] mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">MRP Total</span>
                  <span className="text-gray-400 line-through">{formatPrice(totalMrp)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Your Savings</span>
                  <span className="text-[#C9A96E] font-medium">−{formatPrice(totalSavings)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Installation</span>
                  <span className="text-gray-400 text-xs">Calculated at checkout</span>
                </div>
                <div className="border-t border-gray-100 pt-3 flex justify-between">
                  <span className="text-[#1A1A1A] font-semibold">Total</span>
                  <span className="text-[#1A1A1A] text-xl font-bold">{formatPrice(cartTotal)}</span>
                </div>
              </div>

              <div className="bg-[#C9A96E]/10 border border-[#C9A96E]/20 p-3 mb-6 text-center">
                <p className="text-[#C9A96E] text-xs font-semibold">
                  You're saving {formatPrice(totalSavings)} on this order 🎉
                </p>
              </div>

              <Link
                to="/checkout"
                className="block w-full text-center bg-[#1A1A1A] text-white py-4 text-[11px] font-semibold tracking-widest uppercase hover:bg-[#C9A96E] hover:text-[#1A1A1A] transition-all duration-300 mb-3"
              >
                Proceed to Checkout
              </Link>
              <Link
                to="/products"
                className="block w-full text-center border border-gray-200 text-gray-500 py-3 text-[10px] tracking-widest uppercase hover:border-[#1A1A1A] hover:text-[#1A1A1A] transition-all"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
