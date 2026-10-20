'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { OrderLine } from '@/types/order.types';

interface BulkOrderState {
  /** productId → quantity (only > 0 kept) */
  quantities: Record<string, number>;
  setQuantity: (productId: string, quantity: number) => void;
  clear: () => void;
}

/** Bulk order in progress — survives navigation and refresh (TEMPORARY until saved carts exist server-side). */
export const useBulkOrder = create<BulkOrderState>()(
  persist(
    (set) => ({
      quantities: {},
      setQuantity: (productId, quantity) =>
        set((s) => {
          const next = { ...s.quantities };
          if (quantity > 0) next[productId] = quantity;
          else delete next[productId];
          return { quantities: next };
        }),
      clear: () => set({ quantities: {} }),
    }),
    { name: 'farmsity-bulk-order' },
  ),
);

export const toLines = (quantities: Record<string, number>): OrderLine[] =>
  Object.entries(quantities).map(([productId, quantity]) => ({ productId, quantity }));
