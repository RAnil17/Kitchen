import { createContext, useContext, useState } from 'react';

const CompareContext = createContext(null);

export function CompareProvider({ children }) {
  const [items, setItems] = useState([]);

  const addToCompare = (productId) => {
    setItems((prev) => {
      if (prev.includes(productId)) return prev;
      if (prev.length >= 4) return prev; // max 4
      return [...prev, productId];
    });
  };

  const removeFromCompare = (productId) => {
    setItems((prev) => prev.filter((id) => id !== productId));
  };

  const isInCompare = (productId) => items.includes(productId);

  const clearCompare = () => setItems([]);

  return (
    <CompareContext.Provider value={{ items, addToCompare, removeFromCompare, isInCompare, clearCompare, count: items.length }}>
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const ctx = useContext(CompareContext);
  if (!ctx) throw new Error('useCompare must be used within CompareProvider');
  return ctx;
}
