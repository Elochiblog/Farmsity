'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { type ApplicantStage, type FarmerApplicant, farmerApplicants } from '@/lib/data/mock.data';
import type { FieldVisitValues } from '@/lib/validations/admin.schema';
import { useStoreHydrated } from '@/lib/hooks/useStoreHydrated';

const NEXT_STAGE: Record<ApplicantStage, ApplicantStage> = {
  doc_review: 'field_visit',
  field_visit: 'approved',
  approved: 'approved',
};

interface ApplicantsState {
  /** Applicants Ops added from the dashboard (newest first) */
  added: FarmerApplicant[];
  /** Stage changes (missing = as received) */
  stage: Record<string, ApplicantStage>;
  visits: Record<string, FieldVisitValues>;
  add: (a: Omit<FarmerApplicant, 'id' | 'appliedAt' | 'stage'>) => void;
  advance: (id: string, from: ApplicantStage) => void;
  schedule: (id: string, visit: FieldVisitValues) => void;
}

/**
 * Farmer onboarding pipeline — TEMPORARY until POST /admin/applicants and
 * /admin/applicants/:id/{approve,visit} exist.
 */
export const useApplicantsStore = create<ApplicantsState>()(
  persist(
    (set) => ({
      added: [],
      stage: {},
      visits: {},
      add: (a) =>
        set((s) => ({
          added: [
            {
              ...a,
              id: `APP-${Date.now().toString(36).toUpperCase()}`,
              appliedAt: new Date().toISOString().slice(0, 10),
              stage: 'doc_review',
            },
            ...s.added,
          ],
        })),
      advance: (id, from) => set((s) => ({ stage: { ...s.stage, [id]: NEXT_STAGE[from] } })),
      schedule: (id, visit) => set((s) => ({ visits: { ...s.visits, [id]: visit } })),
    }),
    { name: 'farmsity-applicants-v1' },
  ),
);

export type PipelineApplicant = FarmerApplicant & { visit?: FieldVisitValues };

/** Every applicant with Ops' changes applied — the mock list until loaded (SSR-safe). */
export function useApplicants(): PipelineApplicant[] {
  const hydrated = useStoreHydrated(useApplicantsStore);
  const { added, stage, visits } = useApplicantsStore();
  if (!hydrated) return farmerApplicants;
  return [...added, ...farmerApplicants].map((a) => ({
    ...a,
    stage: stage[a.id] ?? a.stage,
    visit: visits[a.id],
  }));
}
