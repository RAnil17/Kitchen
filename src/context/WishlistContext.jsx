import { createContext, useContext, useReducer, useEffect } from 'react';

const WishlistContext = createContext(null);

const wishlistReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE':
      return state.ids.includes(action.payload)
        ? { ids: state.ids.filter((id) => id !== action.payload) }
        : { ids: [...state.ids, action.payload] };
    default:
      return state;
  }
};

export function WishlistProvider({ children }) {
  const [state, dispatch] = useReducer(wishlistReducer, { ids: [] }, (initial) => {
    try {
      const saved = localStorage.getItem('ka_wishlist');
      return saved ? JSON.parse(saved) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    localStorage.setItem('ka_wishlist', JSON.stringify(state));
  }, [state]);

  const toggle = (id) => dispatch({ type: 'TOGGLE', payload: id });
  const isWishlisted = (id) => state.ids.includes(id);
  const count = state.ids.length;

  return (
    <WishlistContext.Provider value={{ wishlistIds: state.ids, toggle, isWishlisted, count }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
};
