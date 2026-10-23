'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { DELIVERY_FEE_KOBO, DELIVERY_WINDOWS, FREE_DELIVERY_MIN_KOBO } from '@/lib/constants';
import { useStoreHydrated } from '@/lib/hooks/useStoreHydrated';

export type DeliveryWindow = (typeof DELIVERY_WINDOWS)[number];

export interface DeliverySettings {
  /** Windows buyers can pick at checkout, in day order (never empty) */
  windows: DeliveryWindow[];
  /** Flat fee for baskets under `freeMinKobo` */
  feeKobo: number;
  freeMinKobo: number;
}

export const DEFAULT_DELIVERY: DeliverySettings = {
  windows: [...DELIVERY_WINDOWS],
  feeKobo: DELIVERY_FEE_KOBO,
  freeMinKobo: FREE_DELIVERY_MIN_KOBO,
};

interface PlatformSettingsState {
  delivery: DeliverySettings;
  setWindow: (window: DeliveryWindow, on: boolean) => void;
  setPricing: (pricing: Pick<DeliverySettings, 'feeKobo' | 'freeMinKobo'>) => void;
  resetDelivery: () => void;
}

/**
 * Ops platform settings (admin Settings page) read by the buyer app's basket and checkout.
 * TEMPORARY browser store until GET/PATCH /admin/settings exists. Public pages still quote the
 * defaults from lib/constants (How It Works) until they read settings from the API.
 */
export const usePlatformSettings = create<PlatformSettingsState>()(
  persist(
    (set) => ({
      delivery: DEFAULT_DELIVERY,
      setWindow: (window, on) =>
        set((s) => {
          const next = DELIVERY_WINDOWS.filter((w) =>
            w === window ? on : s.delivery.windows.includes(w),
          );
          // At least one window must stay open, or buyers couldn't check out
          return next.length ? { delivery: { ...s.delivery, windows: next } } : s;
        }),
      setPricing: (pricing) => set((s) => ({ delivery: { ...s.delivery, ...pricing } })),
      resetDelivery: () => set({ delivery: DEFAULT_DELIVERY }),
    }),
    { name: 'farmsity-platform-settings-v1' },
  ),
);

export function usePlatformSettingsHydrated() {
  return useStoreHydrated(usePlatformSettings);
}

/** Delivery windows + pricing in force — the defaults until loaded (SSR-safe). */
export function useDeliverySettings(): DeliverySettings {
  const hydrated = usePlatformSettingsHydrated();
  const delivery = usePlatformSettings((s) => s.delivery);
  return hydrated ? delivery : DEFAULT_DELIVERY;
}
