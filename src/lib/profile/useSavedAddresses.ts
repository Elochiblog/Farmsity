'use client';

import { useSyncExternalStore } from 'react';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface SavedAddress {
  id: string;
  label: string; // "Home", "Office"
  address: string; // street
  area: string; // area / LGA
  landmark?: string;
  primary: boolean;
}

export type SavedAddressInput = Omit<SavedAddress, 'id' | 'primary'> & { primary?: boolean };

const SEED: SavedAddress[] = [
  {
    id: 'addr_home',
    label: 'Home',
    address: '12 Admiralty Way',
    area: 'Lekki Phase 1',
    primary: true,
  },
  {
    id: 'addr_office',
    label: 'Office',
    address: '4th Floor, 1 Ozumba Mbadiwe Ave',
    area: 'Victoria Island',
    primary: false,
  },
];

interface SavedAddressesState {
  addresses: SavedAddress[];
  save: (input: SavedAddressInput, id?: string) => void;
  remove: (id: string) => void;
  makePrimary: (id: string) => void;
}

/** Keeps exactly one primary (listed first) when there is at least one address. */
function normalise(list: SavedAddress[], primaryId?: string) {
  const pid = primaryId ?? list.find((a) => a.primary)?.id ?? list[0]?.id;
  return list
    .map((a) => ({ ...a, primary: a.id === pid }))
    .sort((a, b) => Number(b.primary) - Number(a.primary));
}

/**
 * Saved delivery addresses — TEMPORARY browser store until the profile API exists.
 * Used by the Profile page and offered as one-tap choices at checkout.
 */
export const useSavedAddresses = create<SavedAddressesState>()(
  persist(
    (set) => ({
      addresses: SEED,
      save: (input, id) =>
        set((s) => {
          const newId = id ?? `addr_${Date.now().toString(36)}`;
          const next = id
            ? s.addresses.map((a) => (a.id === id ? { ...a, ...input, primary: a.primary } : a))
            : [...s.addresses, { ...input, id: newId, primary: false }];
          return { addresses: normalise(next, input.primary ? newId : undefined) };
        }),
      remove: (id) =>
        set((s) => ({ addresses: normalise(s.addresses.filter((a) => a.id !== id)) })),
      makePrimary: (id) => set((s) => ({ addresses: normalise(s.addresses, id) })),
    }),
    { name: 'farmsity-addresses' },
  ),
);

export function useSavedAddressesHydrated() {
  return useSyncExternalStore(
    (cb) => useSavedAddresses.persist.onFinishHydration(cb),
    () => useSavedAddresses.persist.hasHydrated(),
    () => false,
  );
}

export const formatAddress = (a: Pick<SavedAddress, 'address' | 'area'>) =>
  [a.address, a.area].filter(Boolean).join(', ');
