import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Product } from '../data/products';

export type CartItem = { product: Product; size: string; quantity: number };
type CartContextType = {
  items: CartItem[];
  count: number;
  subtotal: number;
  addItem: (product: Product, size: string) => void;
  removeItem: (id: number, size: string) => void;
  changeQuantity: (id: number, size: string, delta: number) => void;
  clearCart: () => void;
};
const CartContext = createContext<CartContextType | null>(null);
const STORAGE_KEY = 'cora-canela-cart';
function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((x): x is CartItem => !!x && typeof x === 'object' && !!x.product && typeof x.product.id === 'number' && typeof x.size === 'string' && Number.isInteger(x.quantity) && x.quantity > 0);
  } catch { return []; }
}
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadCart);
  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); }, [items]);
  function addItem(product: Product, size: string) {
    setItems(previous => {
      const exists = previous.some(x => x.product.id === product.id && x.size === size);
      return exists
        ? previous.map(x => x.product.id === product.id && x.size === size ? { ...x, quantity: x.quantity + 1 } : x)
        : [...previous, { product, size, quantity: 1 }];
    });
  }
  function removeItem(id: number, size: string) { setItems(previous => previous.filter(x => !(x.product.id === id && x.size === size))); }
  function changeQuantity(id: number, size: string, delta: number) {
    setItems(previous => previous.map(x => x.product.id === id && x.size === size ? { ...x, quantity: Math.max(1, x.quantity + delta) } : x));
  }
  const count = items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = items.reduce((total, item) => total + item.product.price * item.quantity, 0);
  function clearCart() { setItems([]); }
  return <CartContext.Provider value={{items, count, subtotal, addItem, removeItem, changeQuantity, clearCart}}>{children}</CartContext.Provider>;
}
export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart deve ser usado dentro de CartProvider');
  return context;
}
