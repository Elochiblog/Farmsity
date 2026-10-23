'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { useProfileEdits, type ProfileEdit } from '@/lib/profile/useProfileEdits';
import { useSavedAddresses, type SavedAddress } from '@/lib/profile/useSavedAddresses';
import type { PasswordHash } from '@/lib/auth/password';
import type { AccountType } from '@/types/auth.types';
import { useStoreHydrated } from '@/lib/hooks/useStoreHydrated';

/**
 * DEMO stand-in for the accounts database, so a signed-up phone number keeps its account type, name
 * and addresses across logout → sign-in on this device.
 * TODO(Phase 2): delete this file; sign-up/sign-in return the account from the API.
 */
export interface DemoAccount {
  path: 'buyer' | 'farmer';
  /** Buyers only — fixed at sign-up */
  accountType?: AccountType;
  profile: ProfileEdit;
  addresses?: SavedAddress[];
  /** Salted hash; absent = signs in with an SMS code only (farmers) */
  password?: PasswordHash;
  /** ISO date of sign-up (accounts created before this was recorded don't have it) */
  createdAt?: string;
}

interface DemoAccountsState {
  /** Keyed by normalised phone (+234…) */
  byPhone: Record<string, DemoAccount>;
}

const useDemoAccounts = create<DemoAccountsState>()(
  persist(() => ({ byPhone: {} }), { name: 'farmsity-accounts' }),
);

/** The mock users getSession() returns — the dashboard user each kind of account maps to. */
export const DEMO_USER_ID = { household: 'c_1', business: 'b_1', farmer: 'f_1' } as const;

const userIdFor = (a: Pick<DemoAccount, 'path' | 'accountType'>) =>
  a.path === 'farmer' ? DEMO_USER_ID.farmer : DEMO_USER_ID[a.accountType ?? 'household'];

/** The account for a phone, live — undefined until loaded from the browser; `ready` tells which. */
export function useDemoAccount(phone: string | undefined) {
  const ready = useStoreHydrated(useDemoAccounts);
  const account = useDemoAccounts((s) => (phone ? s.byPhone[phone] : undefined));
  return { ready, account: ready ? account : undefined };
}

/** Every account signed up on this device, live — empty until loaded (Ops Users list). */
export function useDemoAccountList() {
  const ready = useStoreHydrated(useDemoAccounts);
  const byPhone = useDemoAccounts((s) => s.byPhone);
  return ready ? Object.entries(byPhone) : [];
}

export function findAccount(phone: string | undefined) {
  return phone ? useDemoAccounts.getState().byPhone[phone] : undefined;
}

/** Forgot password: replace the stored hash. Returns false for an unknown number. */
export function setAccountPassword(phone: string, password: PasswordHash) {
  const account = findAccount(phone);
  if (!account) return false;
  saveAccount(phone, { ...account, password });
  return true;
}

export function saveAccount(phone: string, account: DemoAccount) {
  useDemoAccounts.setState((s) => ({ byPhone: { ...s.byPhone, [phone]: account } }));
}

/** Loads an account into the session stores (name in the top bar, Profile page, checkout addresses). */
export function applyAccount(account: DemoAccount) {
  useProfileEdits.getState().saveEdit(userIdFor(account), account.profile);
  if (account.addresses) useSavedAddresses.setState({ addresses: account.addresses });
}

/** Before logout: write Profile-page edits and address changes back, so the next sign-in has them. */
export function snapshotAccounts() {
  const { byUser } = useProfileEdits.getState();
  const { addresses } = useSavedAddresses.getState();
  const { byPhone } = useDemoAccounts.getState();
  for (const [phone, account] of Object.entries(byPhone)) {
    const profile = byUser[userIdFor(account)];
    if (profile?.phone !== phone) continue; // not the account signed in now
    saveAccount(phone, {
      ...account,
      profile,
      addresses: account.path === 'buyer' ? addresses : undefined,
    });
  }
}
