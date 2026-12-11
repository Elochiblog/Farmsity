'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { BusinessPlanId } from '@/types/auth.types';
import { useStoreHydrated } from '@/lib/hooks/useStoreHydrated';

/** Everything optional: each screen saves only what it edits (Billing saves just `plan`). */
export interface ProfileEdit {
  firstName?: string;
  lastName?: string;
  email?: string;
  /** Business accounts — shown instead of the person's name */
  businessName?: string;
  /** Short location under the name, e.g. "Yaba" */
  location?: string;
  /** Verified login number (+234…), set at sign-up */
  phone?: string;
  /** Business accounts */
  businessType?: string;
  plan?: BusinessPlanId;
  /** Farmers: farm details from sign-up / the farmer Profile page */
  farm?: {
    farmName: string;
    farmSize: string;
    produce: string[];
    /** Empty until the farm visit for farmers who signed up without it */
    yearsFarming: string;
    /** Sign-up: nearest market or landmark, for the field officer's visit */
    landmark?: string;
    /** Sign-up: language for calls and messages */
    language?: string;
  };
  /** Farmers: false until the field team's visit + quality check are done (new sign-ups) */
  verified?: boolean;
  /** Farmers: payout account, masked (the full number is never kept in the browser) */
  payout?: { bank: string; last4: string; accountName: string; verified: boolean };
  /** Notification toggles by id (see NotificationSettings); missing = the default */
  notifications?: Record<string, boolean>;
}

interface ProfileEditsState {
  /** Keyed by user id so demo accounts (household / business) don't share edits */
  byUser: Record<string, ProfileEdit>;
  /** Merges into the user's existing edit */
  saveEdit: (userId: string, edit: ProfileEdit) => void;
}

/**
 * Profile edits shared by the Profile page, sign-up and the top-bar avatar menu.
 * TEMPORARY browser store until PATCH /me exists — then refresh the session user instead.
 */
export const useProfileEdits = create<ProfileEditsState>()(
  persist(
    (set) => ({
      byUser: {},
      saveEdit: (userId, edit) =>
        set((s) => ({ byUser: { ...s.byUser, [userId]: { ...s.byUser[userId], ...edit } } })),
    }),
    { name: 'farmsity-profile' },
  ),
);

/** The user's saved edit — undefined until hydrated (keeps server and first client render identical). */
export function useProfileEdit(userId: string) {
  const hydrated = useStoreHydrated(useProfileEdits);
  const edit = useProfileEdits((s) => s.byUser[userId]);
  return hydrated ? edit : undefined;
}

export const fullName = (e: Pick<ProfileEdit, 'firstName' | 'lastName'>) =>
  `${e.firstName ?? ''} ${e.lastName ?? ''}`.trim();
