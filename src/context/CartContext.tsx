// SCRUM-21: Shopping Cart Management
// SCRUM-34: Cart state stored in session storage, user-scoped, persists across navigations

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from 'react';

export interface CartItem {
  productId: number;
  quantity: number;
}

const CART_KEY = 'saucedemo_cart';

interface CartContextValue {
  items: CartItem[];
  addToCart: (productId: number) => void;
  removeFromCart: (productId: number) => void;
  isInCart: (productId: number) => boolean;
  cartCount: number;
  resetCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function loadCartFromSession(): CartItem[] {
  try {
    const raw = sessionStorage.getItem(CART_KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

function saveCartToSession(items: CartItem[]) {
  sessionStorage.setItem(CART_KEY, JSON.stringify(items));
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadCartFromSession);

  const addToCart = useCallback((productId: number) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.productId === productId);
      const next = existing
        ? prev.map((i) =>
            i.productId === productId ? { ...i, quantity: i.quantity + 1 } : i
          )
        : [...prev, { productId, quantity: 1 }];
      saveCartToSession(next);
      return next;
    });
  }, []);

  const removeFromCart = useCallback((productId: number) => {
    setItems((prev) => {
      const next = prev.filter((i) => i.productId !== productId);
      saveCartToSession(next);
      return next;
    });
  }, []);

  const isInCart = useCallback(
    (productId: number) => items.some((i) => i.productId === productId),
    [items]
  );

  const cartCount = items.reduce((sum, i) => sum + i.quantity, 0);

  // SCRUM-34: Reset App State — clears cart without logging out
  const resetCart = useCallback(() => {
    sessionStorage.removeItem(CART_KEY);
    setItems([]);
  }, []);

  return (
    <CartContext.Provider
      value={{ items, addToCart, removeFromCart, isInCart, cartCount, resetCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
