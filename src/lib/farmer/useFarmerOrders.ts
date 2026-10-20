'use client';

import { useSyncExternalStore } from 'react';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type FarmerOrderStatus = 'accepted' | 'ready' | 'declined';
export const DECLINE_REASONS = [
  'Not enough stock',
  'Not ready to harvest',
  'Can’t meet the pickup time',
  'Other',
] as const;

interface FarmerOrdersState {
  /** Changes the farmer made to incoming orders (missing = as received) */
  status: Record<string, FarmerOrderStatus>;
  accept: (id: string) => void;
  markReady: (id: string) => void;
  decline: (id: string) => void;
}

/**
 * Farmer actions on incoming orders — TEMPORARY until /farmer/orders/:id/{accept,decline,ready} exist.
 * Shared by the dashboard and My Orders.
 */
export const useFarmerOrders = create<FarmerOrdersState>()(
  persist(
    (set) => ({
      status: {},
      accept: (id) => set((s) => ({ status: { ...s.status, [id]: 'accepted' } })),
      markReady: (id) => set((s) => ({ status: { ...s.status, [id]: 'ready' } })),
      decline: (id) => set((s) => ({ status: { ...s.status, [id]: 'declined' } })),
    }),
    { name: 'farmsity-farmer-orders-v2' },
  ),
);

/** Status changes — empty until loaded (keeps server and first client render identical). */
export function useFarmerOrderStatus() {
  const hydrated = useSyncExternalStore(
    (cb) => useFarmerOrders.persist.onFinishHydration(cb),
    () => useFarmerOrders.persist.hasHydrated(),
    () => false,
  );
  const status = useFarmerOrders((s) => s.status);
  return hydrated ? status : {};
}

/** Where an incoming order stands now: 'new' (needs accepting), 'accepted', 'ready' or 'declined'. */
export function stageOf(
  order: { id: string; isNew?: boolean },
  status: Record<string, FarmerOrderStatus>,
): 'new' | FarmerOrderStatus {
  return status[order.id] ?? (order.isNew ? 'new' : 'accepted');
}
