import { createContext, useContext, useReducer, useEffect } from 'react';
import { formatPrice } from '../data/products';

const QuoteContext = createContext(null);

const quoteReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find((i) => i.id === action.payload.id);
      if (existing) return state;
      return { ...state, items: [...state.items, { ...action.payload, qty: 1 }] };
    }
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter((i) => i.id !== action.payload) };
    case 'CLEAR_QUOTE':
      return { ...state, items: [] };
    default:
      return state;
  }
};

export function QuoteProvider({ children }) {
  const [state, dispatch] = useReducer(quoteReducer, { items: [] }, (initial) => {
    try {
      const saved = localStorage.getItem('ka_quote');
      return saved ? JSON.parse(saved) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    localStorage.setItem('ka_quote', JSON.stringify(state));
  }, [state]);

  const quoteCount = state.items.length;
  const quoteTotal = state.items.reduce((sum, i) => sum + i.ourPrice, 0);
  const addToQuote = (product) => dispatch({ type: 'ADD_ITEM', payload: product });
  const removeFromQuote = (id) => dispatch({ type: 'REMOVE_ITEM', payload: id });
  const clearQuote = () => dispatch({ type: 'CLEAR_QUOTE' });
  const isInQuote = (id) => state.items.some((i) => i.id === id);

  const generateQuotePDF = () => {
    const now = new Date();
    const quoteNum = `KA-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}-${Math.floor(Math.random() * 9000 + 1000)}`;
    
    const content = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Quote ${quoteNum}</title>
        <style>
          body { font-family: 'Georgia', serif; color: #1A1A1A; padding: 40px; max-width: 800px; margin: auto; }
          .header { border-bottom: 2px solid #C9A96E; padding-bottom: 20px; margin-bottom: 30px; }
          .brand { font-size: 28px; font-weight: 300; letter-spacing: 4px; text-transform: uppercase; }
          .gold { color: #C9A96E; }
          .quote-num { font-size: 13px; color: #9B9590; margin-top: 8px; letter-spacing: 2px; }
          table { width: 100%; border-collapse: collapse; margin: 24px 0; }
          th { background: #1A1A1A; color: white; padding: 12px 16px; text-align: left; font-size: 12px; letter-spacing: 1.5px; text-transform: uppercase; }
          td { padding: 14px 16px; border-bottom: 1px solid #E8E5E0; font-size: 14px; }
          tr:nth-child(even) td { background: #F8F6F2; }
          .total-row td { font-weight: 600; font-size: 16px; border-top: 2px solid #C9A96E; }
          .savings { color: #C9A96E; font-weight: 600; }
          .footer { margin-top: 40px; border-top: 1px solid #E8E5E0; padding-top: 20px; font-size: 12px; color: #9B9590; }
          .terms { margin-top: 24px; font-size: 12px; color: #9B9590; }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="brand">KITCHEN<span class="gold">ARC</span></div>
          <div class="quote-num">QUOTATION — ${quoteNum} — ${now.toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}</div>
        </div>
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Product</th>
              <th>Brand</th>
              <th>MRP</th>
              <th>Our Price</th>
              <th>Savings</th>
            </tr>
          </thead>
          <tbody>
            ${state.items.map((item, idx) => `
              <tr>
                <td>${idx + 1}</td>
                <td>${item.name}</td>
                <td>${item.brand}</td>
                <td>${formatPrice(item.mrp)}</td>
                <td><strong>${formatPrice(item.ourPrice)}</strong></td>
                <td class="savings">${formatPrice(item.savings)}</td>
              </tr>
            `).join('')}
            <tr class="total-row">
              <td colspan="3">Total</td>
              <td>${formatPrice(state.items.reduce((s, i) => s + i.mrp, 0))}</td>
              <td><strong>${formatPrice(quoteTotal)}</strong></td>
              <td class="savings">${formatPrice(state.items.reduce((s, i) => s + i.savings, 0))}</td>
            </tr>
          </tbody>
        </table>
        <div class="terms">
          <p>• This quotation is valid for 30 days from the date of issue.</p>
          <p>• Prices are inclusive of GST. Professional installation charges are additional.</p>
          <p>• All products carry manufacturer warranty.</p>
          <p>• Delivery timeline: 5–10 working days after order confirmation.</p>
        </div>
        <div class="footer">
          <p><strong>KitchenArc</strong> | premium@kitchenarc.in | +91 98765 43210 | www.kitchenarc.in</p>
        </div>
      </body>
      </html>
    `;

    const win = window.open('', '_blank');
    win.document.write(content);
    win.document.close();
    win.print();
  };

  return (
    <QuoteContext.Provider value={{
      quoteItems: state.items,
      quoteCount,
      quoteTotal,
      addToQuote,
      removeFromQuote,
      clearQuote,
      isInQuote,
      generateQuotePDF,
    }}>
      {children}
    </QuoteContext.Provider>
  );
}

export const useQuote = () => {
  const ctx = useContext(QuoteContext);
  if (!ctx) throw new Error('useQuote must be used within QuoteProvider');
  return ctx;
};
