import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { Garment, Variation } from '@/data/collections';

export type BenchItem = {
  key: string;
  garment: Garment;
  variation: Variation;
  size: string;
};

type CartContextValue = {
  items: BenchItem[];
  count: number;
  placeOnBench: (garment: Garment, variation: Variation, size: string) => void;
  removeFromBench: (key: string) => void;
  clearBench: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<BenchItem[]>([]);

  const placeOnBench = (garment: Garment, variation: Variation, size: string) => {
    setItems((prev) => {
      const key = `${garment.id}-${variation.name}-${size}`;
      if (prev.some((i) => i.key === key)) return prev;
      return [...prev, { key, garment, variation, size }];
    });
  };

  const removeFromBench = (key: string) =>
    setItems((prev) => prev.filter((i) => i.key !== key));

  const clearBench = () => setItems([]);

  const value = useMemo(
    () => ({ items, count: items.length, placeOnBench, removeFromBench, clearBench }),
    [items],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
