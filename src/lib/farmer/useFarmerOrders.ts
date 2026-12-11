'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { farmerOrderRequests } from '@/lib/data/mock.data';
import { useStoreHydrated } from '@/lib/hooks/useStoreHydrated';

export type FarmerOrderStatus = 'accepted' | 'ready' | 'declined';
export const DECLINE_REASONS = [
  'Not enough stock',
  'Not ready to harvest',
  'Can’t make the drop-off time',
  'Price has changed',
  'Other',
] as const;

interface FarmerOrdersState {
  /** Changes the farmer made to order requests (missing = as received) */
  status: Record<string, FarmerOrderStatus>;
  accept: (id: string) => void;
  markReady: (id: string) => void;
  decline: (id: string) => void;
}

/**
 * Farmer answers to order requests — TEMPORARY until /farmer/requests/:id/{accept,decline,ready}
 * exist. Shared by Today, Orders, the request page and Payouts.
 */
export const useFarmerOrders = create<FarmerOrdersState>()(
  persist(
    (set) => ({
      status: {},
      accept: (id) => set((s) => ({ status: { ...s.status, [id]: 'accepted' } })),
      markReady: (id) => set((s) => ({ status: { ...s.status, [id]: 'ready' } })),
      decline: (id) => set((s) => ({ status: { ...s.status, [id]: 'declined' } })),
    }),
    { name: 'farmsity-farmer-orders-v3' },
  ),
);

/** Status changes — empty until loaded (keeps server and first client render identical). */
export function useFarmerOrderStatus() {
  const hydrated = useStoreHydrated(useFarmerOrders);
  const status = useFarmerOrders((s) => s.status);
  return hydrated ? status : {};
}

/** Where a request stands now: 'new' (needs an answer), 'accepted', 'ready' or 'declined'. */
export function stageOf(
  order: { id: string; isNew?: boolean },
  status: Record<string, FarmerOrderStatus>,
): 'new' | FarmerOrderStatus {
  return status[order.id] ?? (order.isNew ? 'new' : 'accepted');
}

/** Requests grouped by stage, with the farmer's answers applied. */
export function useFarmerRequests() {
  const status = useFarmerOrderStatus();
  const withStage = farmerOrderRequests.map((r) => ({ ...r, stage: stageOf(r, status) }));
  return {
    status,
    fresh: withStage.filter((r) => r.stage === 'new'),
    /** Accepted or packed: on the next drop-off */
    accepted: withStage.filter((r) => r.stage === 'accepted' || r.stage === 'ready'),
  };
}
