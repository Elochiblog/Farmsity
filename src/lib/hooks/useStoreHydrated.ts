'use client';

import { useSyncExternalStore } from 'react';

interface PersistedStore {
  persist: { onFinishHydration: (fn: () => void) => () => void; hasHydrated: () => boolean };
}

/**
 * True once a persisted zustand store has loaded from browser storage; always false on the server
 * and the first client render, so both render the same HTML (no hydration mismatch).
 */
export function useStoreHydrated(store: PersistedStore) {
  return useSyncExternalStore(
    (cb) => store.persist.onFinishHydration(cb),
    () => store.persist.hasHydrated(),
    () => false,
  );
}
