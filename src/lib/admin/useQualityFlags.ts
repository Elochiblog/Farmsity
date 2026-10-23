'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { type QualityFlag, qualityFlags } from '@/lib/data/mock.data';
import { useStoreHydrated } from '@/lib/hooks/useStoreHydrated';

export const FLAG_RESOLUTIONS = [
  {
    value: 'full_refund',
    label: 'Full refund',
    description: 'Refund the buyer the whole order value',
  },
  {
    value: 'partial_refund',
    label: 'Partial refund',
    description: 'Refund the affected items only',
  },
  {
    value: 'replacement',
    label: 'Replacement',
    description: 'Send fresh produce on the next delivery window',
  },
  { value: 'dismiss', label: 'Dismiss', description: 'No issue found after review' },
] as const;
export type FlagResolution = (typeof FLAG_RESOLUTIONS)[number]['value'];

export interface FlagOutcome {
  resolution: FlagResolution;
  /** Amount refunded to the buyer (refunds only) */
  refundKobo?: number;
}

interface QualityFlagsState {
  /** How Ops resolved each flag (missing = still open, unless the flag came resolved) */
  resolved: Record<string, FlagOutcome>;
  /** Farmers removed from the platform, by farmer id → ISO date */
  offboarded: Record<string, string>;
  resolve: (id: string, outcome: FlagOutcome) => void;
  offboard: (farmerId: string) => void;
}

/**
 * Ops decisions on quality flags — TEMPORARY until /admin/quality-flags/:id/resolve and
 * /admin/farmers/:id/offboard exist. Shared by the dashboard and the Quality Flags page.
 */
export const useQualityFlags = create<QualityFlagsState>()(
  persist(
    (set) => ({
      resolved: {},
      offboarded: {},
      resolve: (id, outcome) => set((s) => ({ resolved: { ...s.resolved, [id]: outcome } })),
      offboard: (farmerId) =>
        set((s) => ({ offboarded: { ...s.offboarded, [farmerId]: new Date().toISOString() } })),
    }),
    { name: 'farmsity-quality-flags-v2' },
  ),
);

export type ReviewedFlag = QualityFlag & { farmerOffboarded: boolean };

/** Every flag with Ops' decisions applied — the seed data until loaded (SSR-safe). */
export function useFlags(): ReviewedFlag[] {
  const hydrated = useStoreHydrated(useQualityFlags);
  const resolved = useQualityFlags((s) => s.resolved);
  const offboarded = useQualityFlags((s) => s.offboarded);
  return qualityFlags.map((f) => ({
    ...f,
    outcome: (hydrated && resolved[f.id]) || f.outcome,
    farmerOffboarded: hydrated && !!offboarded[f.farmerId],
  }));
}

/** Flags still waiting for a decision. */
export function useOpenFlags() {
  return useFlags().filter((f) => !f.outcome);
}

export const resolutionLabel = (o: FlagOutcome) =>
  FLAG_RESOLUTIONS.find((r) => r.value === o.resolution)!.label;
