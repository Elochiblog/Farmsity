'use client';

import { useApplicants } from '@/lib/admin/useApplicants';
import { useStoreHydrated } from '@/lib/hooks/useStoreHydrated';
import { useProfileEdit, useProfileEdits } from '@/lib/profile/useProfileEdits';

/** The farmer's own application in the Ops onboarding pipeline (new sign-ups), by phone. */
export function useOwnApplication(userId: string) {
  const phone = useProfileEdit(userId)?.phone;
  const applicants = useApplicants();
  return phone ? applicants.find((a) => a.phone === phone) : undefined;
}

/**
 * New sign-ups are unverified until Ops approves them after the farm visit; the demo farmer uses
 * the catalogue value. Undefined until the browser stores have loaded.
 */
export function useFarmerVerifiedState(userId: string, fallback: boolean) {
  const hydrated = useStoreHydrated(useProfileEdits);
  const edit = useProfileEdit(userId);
  const application = useOwnApplication(userId);
  if (!hydrated) return undefined;
  if (application?.stage === 'approved') return true;
  return edit?.verified ?? fallback;
}

/** Same, falling back to the catalogue value while loading (pills, profile cards). */
export function useFarmerVerified(userId: string, fallback: boolean) {
  return useFarmerVerifiedState(userId, fallback) ?? fallback;
}
