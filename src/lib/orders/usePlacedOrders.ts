'use client';

import { useSyncExternalStore } from 'react';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { OrderDetail } from '@/types/order.types';

/** Snapshot of an order placed at checkout (no images — products are re-resolved by ID). */
export type PlacedOrder = Omit<OrderDetail, 'thumbnail'>;

interface PlacedOrdersState {
  orders: PlacedOrder[];
  addOrder: (order: PlacedOrder) => void;
}

/**
 * TEMPORARY in-browser order store so checkout → "Track Order" works before the orders API exists.
 * Remove once orders are persisted server-side (POST /orders) and read via getOrder().
 */
export const usePlacedOrders = create<PlacedOrdersState>()(
  persist(
    (set) => ({
      orders: [],
      addOrder: (order) =>
        set((s) => ({
          orders: [order, ...s.orders.filter((o) => o.id !== order.id)].slice(0, 20),
        })),
    }),
    { name: 'farmsity-placed-orders' },
  ),
);

/** False until the persisted orders have loaded from localStorage (server render is always empty). */
export function usePlacedOrdersHydrated() {
  return useSyncExternalStore(
    (cb) => usePlacedOrders.persist.onFinishHydration(cb),
    () => usePlacedOrders.persist.hasHydrated(),
    () => false,
  );
}
