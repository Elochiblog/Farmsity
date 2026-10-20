'use client';

import { useSyncExternalStore } from 'react';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { applyAccount, saveAccount, type DemoAccount } from '@/lib/auth/demoAccounts';
import { hashPassword } from '@/lib/auth/password';
import { areaOf } from '@/lib/profile/useSavedAddresses';
import type {
  BusinessNeedsValues,
  BuyerAccountValues,
  BuyerDeliveryValues,
  FarmerAboutValues,
  FarmerBankValues,
  FarmerFarmValues,
} from '@/lib/validations/signup.schema';
import type { AccountType, BusinessPlanId } from '@/types/auth.types';

export type SignupPath = 'buyer' | 'farmer';

interface SignupDraftState {
  buyer: {
    account?: BuyerAccountValues;
    /** Household step 2 */
    delivery?: BuyerDeliveryValues;
    /** Business steps 2 + 3 */
    needs?: BusinessNeedsValues;
    plan?: BusinessPlanId;
  };
  farmer: { about?: FarmerAboutValues; farm?: FarmerFarmValues; bank?: FarmerBankValues };
  /** Normalised +234 number the OTP was sent to — shown on /verify */
  phone?: string;
  /** Forgot password: number confirmed by SMS code, allowed to set a new password (memory only) */
  resetPhone?: string;
  setResetPhone: (phone: string | undefined) => void;
  setBuyer: (patch: Partial<SignupDraftState['buyer']>) => void;
  setFarmer: (patch: Partial<SignupDraftState['farmer']>) => void;
  setPhone: (phone: string) => void;
  clear: (path: SignupPath) => void;
}

/**
 * Sign-up answers between steps. Kept in sessionStorage so a refresh or the back button doesn't wipe
 * the form, and gone when the tab closes. Passwords and bank details stay in memory only (never written
 * to storage), so after a refresh the password is asked for again.
 */
export const useSignupDraft = create<SignupDraftState>()(
  persist(
    (set) => ({
      buyer: {},
      farmer: {},
      setBuyer: (patch) => set((s) => ({ buyer: { ...s.buyer, ...patch } })),
      setFarmer: (patch) => set((s) => ({ farmer: { ...s.farmer, ...patch } })),
      setPhone: (phone) => set({ phone }),
      setResetPhone: (resetPhone) => set({ resetPhone }),
      clear: (path) => set({ [path]: {}, phone: undefined }),
    }),
    {
      name: 'farmsity-signup',
      storage: createJSONStorage(() => sessionStorage),
      // Never persist the password or bank details: they stay in memory for this page session only
      partialize: ({ buyer, farmer, phone }) => ({
        buyer: { ...buyer, account: buyer.account && { ...buyer.account, password: '' } },
        farmer: { about: farmer.about, farm: farmer.farm },
        phone,
      }),
    },
  ),
);

export function useSignupDraftHydrated() {
  return useSyncExternalStore(
    (cb) => useSignupDraft.persist.onFinishHydration(cb),
    () => useSignupDraft.persist.hasHydrated(),
    () => false,
  );
}

/**
 * DEMO: after the OTP, save the sign-up answers as this phone's account and load it, so the dashboard
 * greets the new user by name; then clear the draft.
 * TODO(Phase 2): POST the draft to the sign-up API instead (bank details → farmer onboarding).
 */
export async function completeSignup(path: SignupPath): Promise<{
  firstName?: string;
  accountType?: AccountType;
}> {
  const { buyer, farmer, phone, clear } = useSignupDraft.getState();
  const account = path === 'farmer' ? farmerAccount(farmer) : buyerAccount(buyer);
  const password = path === 'buyer' ? buyer.account?.password : undefined;
  clear(path);
  if (!account || !phone) return {};
  account.profile.phone = phone;
  if (password) account.password = await hashPassword(password);
  saveAccount(phone, account);
  applyAccount(account);
  return { firstName: account.profile.firstName, accountType: account.accountType };
}

function farmerAccount({ about, farm, bank }: SignupDraftState['farmer']): DemoAccount | undefined {
  if (!about) return undefined;
  const [firstName, ...rest] = about.fullName.trim().split(/\s+/);
  return {
    path: 'farmer',
    profile: {
      firstName,
      lastName: rest.join(' '),
      email: about.email.trim(),
      location: about.location.trim(),
      verified: false, // the field team visits within 3 working days
      farm: farm && {
        farmName: farm.farmName.trim(),
        farmSize: farm.farmSize.trim(),
        produce: farm.produce,
        yearsFarming: farm.yearsFarming,
      },
      // TODO(Phase 2): the full number goes to the payouts API; the browser keeps only a mask
      payout: bank && {
        bank: bank.bank,
        last4: bank.accountNumber.slice(-4),
        accountName: bank.accountName.trim(),
        verified: false,
      },
    },
  };
}

function buyerAccount({
  account,
  delivery,
  plan,
}: SignupDraftState['buyer']): DemoAccount | undefined {
  if (!account) return undefined;
  const business = account.accountType === 'business';
  // Households give a delivery address on step 2; businesses give theirs on step 1
  const where = business ? { address: account.address, landmark: '' } : delivery;
  return {
    path: 'buyer',
    accountType: account.accountType,
    profile: {
      firstName: account.firstName.trim(),
      lastName: account.lastName.trim(),
      email: account.email.trim(),
      location: where && areaOf(where.address),
      ...(business && {
        businessName: account.businessName.trim(),
        businessType: account.businessType,
        plan: plan ?? 'growth',
      }),
    },
    addresses: where && [
      {
        id: 'addr_signup',
        label: business ? 'Business' : 'Home',
        address: where.address.trim(),
        landmark: where.landmark?.trim() || undefined,
        primary: true,
      },
    ],
  };
}
