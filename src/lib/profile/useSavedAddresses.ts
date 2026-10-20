'use client';

import { useSyncExternalStore } from 'react';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface SavedAddress {
  id: string;
  label: string; // "Home", "Office"
  /** Full address incl. area: "12 Admiralty Way, Lekki Phase 1" */
  address: string;
  landmark?: string;
  /** For the rider, e.g. "Call on arrival, use the side gate" — fills the checkout note */
  instructions?: string;
  primary: boolean;
}

export type SavedAddressInput = Omit<SavedAddress, 'id' | 'primary'> & { primary?: boolean };

const SEED: SavedAddress[] = [
  {
    id: 'addr_home',
    label: 'Home',
    address: '12 Admiralty Way, Lekki Phase 1',
    primary: true,
  },
  {
    id: 'addr_office',
    label: 'Office',
    address: '4th Floor, 1 Ozumba Mbadiwe Ave, Victoria Island',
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
    {
      name: 'farmsity-addresses',
      version: 1,
      // v0 kept area separately: fold it into the address line
      migrate: (persisted, version) => {
        const state = persisted as { addresses?: (SavedAddress & { area?: string })[] };
        if (version === 0 && state.addresses) {
          state.addresses = state.addresses.map(({ area, ...a }) => ({
            ...a,
            address: [a.address, area].filter(Boolean).join(', '),
          }));
        }
        return state as SavedAddressesState;
      },
    },
  ),
);

export function useSavedAddressesHydrated() {
  return useSyncExternalStore(
    (cb) => useSavedAddresses.persist.onFinishHydration(cb),
    () => useSavedAddresses.persist.hasHydrated(),
    () => false,
  );
}

/** Short area for display (top-bar subtitle): the last part of the address, if it has one. */
export function areaOf(address: string) {
  const parts = address
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean);
  return parts.length > 1 ? parts[parts.length - 1] : undefined;
}
