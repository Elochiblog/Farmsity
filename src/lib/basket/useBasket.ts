'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface BasketLine {
  productId: string;
  quantity: number;
}

interface BasketState {
  lines: BasketLine[];
  add: (productId: string, quantity?: number) => void;
  setQuantity: (productId: string, quantity: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
}

/** Client basket — persisted locally until checkout syncs it to the server. */
export const useBasket = create<BasketState>()(
  persist(
    (set) => ({
      lines: [],
      add: (productId, quantity = 1) =>
        set((s) => {
          const existing = s.lines.find((l) => l.productId === productId);
          return {
            lines: existing
              ? s.lines.map((l) =>
                  l.productId === productId ? { ...l, quantity: l.quantity + quantity } : l,
                )
              : [...s.lines, { productId, quantity }],
          };
        }),
      setQuantity: (productId, quantity) =>
        set((s) => ({
          lines: s.lines
            .map((l) => (l.productId === productId ? { ...l, quantity } : l))
            .filter((l) => l.quantity > 0),
        })),
      remove: (productId) =>
        set((s) => ({ lines: s.lines.filter((l) => l.productId !== productId) })),
      clear: () => set({ lines: [] }),
    }),
    { name: 'farmsity-basket' },
  ),
);
