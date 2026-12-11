'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface BasketLine {
  productId: string;
  quantity: number;
}

/** What to do when a farm comes up short on a line (business orders). */
export const SUBSTITUTIONS = {
  similar: 'Similar grade',
  none: "Don't substitute",
  call: 'Call me',
} as const;
export type Substitution = keyof typeof SUBSTITUTIONS;

interface BasketState {
  lines: BasketLine[];
  /** "If short" choice per product; missing = similar grade */
  subs: Record<string, Substitution>;
  add: (productId: string, quantity?: number) => void;
  setQuantity: (productId: string, quantity: number) => void;
  setSub: (productId: string, sub: Substitution) => void;
  remove: (productId: string) => void;
  /** Swap the whole basket (starter baskets, loading a standing order) */
  replace: (lines: BasketLine[]) => void;
  clear: () => void;
}

/** Client basket — persisted locally until checkout syncs it to the server. */
export const useBasket = create<BasketState>()(
  persist(
    (set) => ({
      lines: [],
      subs: {},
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
      setSub: (productId, sub) => set((s) => ({ subs: { ...s.subs, [productId]: sub } })),
      remove: (productId) =>
        set((s) => ({ lines: s.lines.filter((l) => l.productId !== productId) })),
      replace: (lines) => set({ lines: lines.filter((l) => l.quantity > 0) }),
      clear: () => set({ lines: [], subs: {} }),
    }),
    { name: 'farmsity-basket' },
  ),
);
