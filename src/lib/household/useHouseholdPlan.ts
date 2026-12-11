'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { useStoreHydrated } from '@/lib/hooks/useStoreHydrated';

interface HouseholdPlan {
  /** Starter basket the basket was filled from (cleared once the buyer edits it a lot) */
  basketId?: string;
  /** Put the same basket in every two weeks; the buyer can still change it until the cut-off */
  repeat: boolean;
}

interface HouseholdPlanState {
  byUser: Record<string, HouseholdPlan>;
  setPlan: (userId: string, patch: Partial<HouseholdPlan>) => void;
}

/** Household basket choice and repeat setting. TEMPORARY browser store until the plans API. */
export const useHouseholdPlans = create<HouseholdPlanState>()(
  persist(
    (set) => ({
      byUser: {},
      setPlan: (userId, patch) =>
        set((s) => ({
          byUser: {
            ...s.byUser,
            [userId]: { ...(s.byUser[userId] ?? { repeat: false }), ...patch },
          },
        })),
    }),
    { name: 'farmsity-household-plan' },
  ),
);

export function useHouseholdPlan(userId: string) {
  const hydrated = useStoreHydrated(useHouseholdPlans);
  const plan = useHouseholdPlans((s) => s.byUser[userId]);
  const setPlan = useHouseholdPlans((s) => s.setPlan);
  return {
    hydrated,
    plan: plan ?? { repeat: false },
    setPlan: (patch: Partial<HouseholdPlan>) => setPlan(userId, patch),
  };
}
