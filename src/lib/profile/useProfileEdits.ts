'use client';

import { useSyncExternalStore } from 'react';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface ProfileEdit {
  firstName: string;
  lastName: string;
  email: string;
}

interface ProfileEditsState {
  /** Keyed by user id so demo accounts (household / business) don't share edits */
  byUser: Record<string, ProfileEdit>;
  saveEdit: (userId: string, edit: ProfileEdit) => void;
}

/**
 * Profile edits shared by the Profile page and the top-bar avatar menu.
 * TEMPORARY browser store until PATCH /me exists — then refresh the session user instead.
 */
export const useProfileEdits = create<ProfileEditsState>()(
  persist(
    (set) => ({
      byUser: {},
      saveEdit: (userId, edit) => set((s) => ({ byUser: { ...s.byUser, [userId]: edit } })),
    }),
    { name: 'farmsity-profile' },
  ),
);

/** The user's saved edit — undefined until hydrated (keeps server and first client render identical). */
export function useProfileEdit(userId: string) {
  const hydrated = useSyncExternalStore(
    (cb) => useProfileEdits.persist.onFinishHydration(cb),
    () => useProfileEdits.persist.hasHydrated(),
    () => false,
  );
  const edit = useProfileEdits((s) => s.byUser[userId]);
  return hydrated ? edit : undefined;
}

export const fullName = (e: Pick<ProfileEdit, 'firstName' | 'lastName'>) =>
  `${e.firstName} ${e.lastName}`.trim();
