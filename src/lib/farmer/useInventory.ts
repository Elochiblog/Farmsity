'use client';

import { useSyncExternalStore } from 'react';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product, StockStatus } from '@/types/catalogue.types';

export interface ListingChange {
  available?: boolean;
  priceKobo?: number;
  stock?: StockStatus;
}

interface InventoryState {
  /** Farmer's changes per product (missing = the catalogue values) */
  byProduct: Record<string, ListingChange>;
  update: (productId: string, change: ListingChange) => void;
  /** New produce sent for Ops review */
  requests: { id: string; name: string; unit: string; priceKobo: number; sentAt: string }[];
  request: (r: { name: string; unit: string; priceKobo: number }) => void;
}

/**
 * Farmer inventory: availability, stock level, price per unit, new-listing requests (dashboard + Inventory).
 * TEMPORARY browser store until PATCH /farmer/products/:id and POST /farmer/listing-requests exist.
 */
export const useInventory = create<InventoryState>()(
  persist(
    (set) => ({
      byProduct: {},
      update: (productId, change) =>
        set((s) => ({
          byProduct: { ...s.byProduct, [productId]: { ...s.byProduct[productId], ...change } },
        })),
      requests: [],
      request: (r) =>
        set((s) => ({
          requests: [
            { ...r, id: `req_${Date.now().toString(36)}`, sentAt: new Date().toISOString() },
            ...s.requests,
          ],
        })),
    }),
    { name: 'farmsity-inventory' },
  ),
);

export function useInventoryHydrated() {
  return useSyncExternalStore(
    (cb) => useInventory.persist.onFinishHydration(cb),
    () => useInventory.persist.hasHydrated(),
    () => false,
  );
}

/** A product with the farmer's changes applied. */
export function withChanges(product: Product, change: ListingChange | undefined) {
  const stock = change?.stock ?? product.stock;
  return {
    ...product,
    priceKobo: change?.priceKobo ?? product.priceKobo,
    stock,
    available: change?.available ?? stock !== 'out_of_stock',
  };
}

/** DEMO market guide: ±15% around the catalogue price (the API will return live Lagos prices). */
export function marketRange(basePriceKobo: number) {
  const round = (k: number) => Math.round(k / 5_000) * 5_000; // nearest ₦50
  return { lowKobo: round(basePriceKobo * 0.85), highKobo: round(basePriceKobo * 1.15) };
}
