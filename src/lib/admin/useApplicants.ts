'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  type FarmerApplicant,
  farmerApplicants,
  fieldOfficer,
  VISIT_CHECKS,
  type VisitChecklist,
} from '@/lib/data/mock.data';
import type { FieldVisitValues } from '@/lib/validations/admin.schema';
import { useStoreHydrated } from '@/lib/hooks/useStoreHydrated';

type ApplicantPatch = Partial<
  Pick<
    FarmerApplicant,
    'stage' | 'visit' | 'visitedAt' | 'visitedBy' | 'checklist' | 'changes' | 'approvedAt'
  >
>;

interface ApplicantsState {
  /** Applicants Ops added, or farmers who signed up (newest first) */
  added: FarmerApplicant[];
  /** Ops' changes per applicant, over the data as received */
  patches: Record<string, ApplicantPatch>;
  add: (
    a: Omit<FarmerApplicant, 'id' | 'appliedAt' | 'stage'> &
      Partial<Pick<FarmerApplicant, 'stage'>>,
  ) => void;
  /** Book (or move) the farm visit; a farm waiting for a revisit goes back to "visit booked" */
  schedule: (id: string, visit: FieldVisitValues) => void;
  /** The field officer's report is in: checklist under review */
  recordVisit: (id: string, checklist: VisitChecklist) => void;
  setChecklist: (id: string, checklist: VisitChecklist) => void;
  approve: (id: string) => void;
  requestChanges: (id: string, note: string) => void;
}

const today = () => new Date().toISOString().slice(0, 10);

/**
 * Farmer verification pipeline — TEMPORARY until /admin/applicants and its
 * /visit, /report, /approve, /changes endpoints exist.
 */
export const useApplicantsStore = create<ApplicantsState>()(
  persist(
    (set) => {
      const patch = (id: string, p: ApplicantPatch) =>
        set((s) => ({ patches: { ...s.patches, [id]: { ...s.patches[id], ...p } } }));
      return {
        added: [],
        patches: {},
        add: (a) =>
          set((s) => ({
            added: [
              {
                cluster: a.location.split(',')[0]?.trim(),
                produce: a.specialty,
                ...a,
                id: `APP-${Date.now().toString(36).toUpperCase()}`,
                appliedAt: today(),
                stage: a.stage ?? 'applied',
              },
              ...s.added,
            ],
          })),
        schedule: (id, visit) => patch(id, { visit, stage: 'visit_booked' }),
        recordVisit: (id, checklist) =>
          patch(id, {
            checklist,
            stage: 'visited',
            visitedAt: today(),
            visitedBy: fieldOfficer.name,
          }),
        setChecklist: (id, checklist) => patch(id, { checklist }),
        approve: (id) => patch(id, { stage: 'approved', approvedAt: today(), changes: undefined }),
        requestChanges: (id, note) => patch(id, { stage: 'changes', changes: note }),
      };
    },
    // v2: five verification stages (was doc review → field visit → approved)
    { name: 'farmsity-applicants-v2' },
  ),
);

export type PipelineApplicant = FarmerApplicant;

/** Every applicant with Ops' changes applied — the mock list until loaded (SSR-safe). */
export function useApplicants(): PipelineApplicant[] {
  const hydrated = useStoreHydrated(useApplicantsStore);
  const added = useApplicantsStore((s) => s.added);
  const patches = useApplicantsStore((s) => s.patches);
  if (!hydrated) return farmerApplicants;
  return [...added, ...farmerApplicants].map((a) => ({ ...a, ...patches[a.id] }));
}

/** Every required check is ticked (photo consent is optional). */
export function checklistComplete(checklist: VisitChecklist | undefined) {
  return VISIT_CHECKS.every((c) => ('optional' in c && c.optional) || checklist?.[c.id]);
}
