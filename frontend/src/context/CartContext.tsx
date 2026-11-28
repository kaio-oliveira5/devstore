/** Cart state: localStorage persistence, quantity changes, removal and totals. */

import { createContext, useContext, useEffect, useMemo, useState } from "react";

import type { ReactNode } from "react";
import type { CartItem, Product } from "../types";

type CartContextType = {
  items: CartItem[];
  count: number;
  subtotal: number;
  add: (p: Product) => void;
  setQty: (id: number, q: number) => void;
  remove: (id: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextType | null>(null);

const KEY = "devstore-cart-v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY) || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items));
  }, [items]);

  const add = (product: Product) =>
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);

      return existing
        ? prev.map((i) =>
            i.product.id === product.id
              ? {
                  ...i,
                  quantity: Math.min(20, i.quantity + 1),
                }
              : i,
          )
        : [...prev, { product, quantity: 1 }];
    });

  const setQty = (id: number, q: number) =>
    setItems((prev) =>
      q <= 0
        ? prev.filter((i) => i.product.id !== id)
        : prev.map((i) =>
            i.product.id === id
              ? {
                  ...i,
                  quantity: Math.min(20, q),
                }
              : i,
          ),
    );

  const remove = (id: number) =>
    setItems((prev) => prev.filter((i) => i.product.id !== id));

  const clear = () => setItems([]);

  const count = items.reduce((sum, i) => sum + i.quantity, 0);

  const subtotal = items.reduce(
    (sum, i) => sum + Number(i.product.effective_price) * i.quantity,
    0,
  );

  const value = useMemo(
    () => ({
      items,
      count,
      subtotal,
      add,
      setQty,
      remove,
      clear,
    }),
    [items, count, subtotal],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);

  if (!value) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return value;
}
