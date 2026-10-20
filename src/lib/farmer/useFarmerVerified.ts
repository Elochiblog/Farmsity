'use client';

import { useProfileEdit } from '@/lib/profile/useProfileEdits';

/** New sign-ups are unverified until the field visit; the demo farmer uses the catalogue value. */
export function useFarmerVerified(userId: string, fallback: boolean) {
  return useProfileEdit(userId)?.verified ?? fallback;
}
