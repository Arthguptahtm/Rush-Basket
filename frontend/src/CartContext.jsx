import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(undefined);

function readLocalStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocalStorage(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => readLocalStorage('cart_items_v1', []));

  useEffect(() => { writeLocalStorage('cart_items_v1', items); }, [items]);

  const addItem = (product, quantity = 1) => {
    setItems(prev => {
      const existingIndex = prev.findIndex(p => (p.id ?? p.productId) === (product.id ?? product.productId));
      if (existingIndex !== -1) {
        const next = [...prev];
        next[existingIndex] = { ...next[existingIndex], quantity: (next[existingIndex].quantity || 0) + quantity };
        return next;
      }
      return [...prev, { ...product, quantity }];
    });
    // bounce indicator consumers can observe length change to animate
  };

  const removeItem = (id) => setItems(prev => prev.filter(p => (p.id ?? p.productId) !== id));
  const updateQuantity = (id, quantity) => setItems(prev => prev.map(p => (p.id ?? p.productId) === id ? { ...p, quantity: Math.max(0, quantity) } : p));
  const clearCart = () => setItems([]);

  const cartCount = useMemo(() => items.reduce((sum, it) => sum + (it.quantity || 0), 0), [items]);
  const cartTotal = useMemo(() => items.reduce((sum, it) => sum + (it.price || it.product?.price || 0) * (it.quantity || 0), 0), [items]);

  const value = useMemo(() => ({ items, addItem, removeItem, updateQuantity, clearCart, cartCount, cartTotal }), [items, cartCount, cartTotal]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
