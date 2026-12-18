'use client';

import { create } from 'zustand';
import type { WaitlistRole } from '@/lib/validations/waitlist.schema';

interface WaitlistRoleState {
  /** Set by the page's "Join for my home / business / farm" buttons; the form follows it */
  role?: WaitlistRole;
  /** Bumps on every pick, so picking the same role again still re-applies it */
  pickedAt: number;
  pick: (role: WaitlistRole) => void;
}

/** Lets buttons anywhere on /waitlist choose the form's role (not saved between visits). */
export const useWaitlistRole = create<WaitlistRoleState>()((set) => ({
  role: undefined,
  pickedAt: 0,
  pick: (role) => set({ role, pickedAt: Date.now() }),
}));

/** The form's anchor id: every "Join" button scrolls here */
export const JOIN_ID = 'join';
