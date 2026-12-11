'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { useApplicantsStore } from '@/lib/admin/useApplicants';
import { applyAccount, DEMO_USER_ID, saveAccount, type DemoAccount } from '@/lib/auth/demoAccounts';
import { useBasket } from '@/lib/basket/useBasket';
import { useStandingOrders } from '@/lib/business/useStandingOrders';
import { areaOf } from '@/lib/profile/useSavedAddresses';
import { stapleLines } from '@/lib/signup/staples';
import type {
  BusinessDetailsValues,
  FarmerApplicationValues,
  HomeDetailsValues,
  SignupPhoneValues,
  StaplesValues,
} from '@/lib/validations/signup.schema';
import type { AccountType } from '@/types/auth.types';
import { useStoreHydrated } from '@/lib/hooks/useStoreHydrated';

export type SignupPath = 'buyer' | 'farmer';

interface SignupDraftState {
  buyer: {
    /** Step 1 — as typed */
    contact?: SignupPhoneValues;
    /** Step 2 */
    accountType?: AccountType;
    /** Step 3 — one of these, by account type */
    business?: BusinessDetailsValues;
    home?: HomeDetailsValues;
    /** Step 4 */
    staples?: StaplesValues;
  };
  farmer: { contact?: SignupPhoneValues; farm?: FarmerApplicationValues };
  /** Normalised +234 number the last code was sent to */
  phone?: string;
  /** Sign-up: the number the SMS code confirmed — later steps need it to match `phone` */
  verifiedPhone?: string;
  /** Forgot password: number confirmed by SMS code, allowed to set a new password (memory only) */
  resetPhone?: string;
  setResetPhone: (phone: string | undefined) => void;
  setBuyer: (patch: Partial<SignupDraftState['buyer']>) => void;
  setFarmer: (patch: Partial<SignupDraftState['farmer']>) => void;
  setPhone: (phone: string) => void;
  setVerifiedPhone: (phone: string) => void;
  clear: (path: SignupPath) => void;
}

/**
 * Sign-up answers between steps. Kept in sessionStorage so a refresh or the back button doesn't wipe
 * the form, and gone when the tab closes.
 */
export const useSignupDraft = create<SignupDraftState>()(
  persist(
    (set) => ({
      buyer: {},
      farmer: {},
      setBuyer: (patch) => set((s) => ({ buyer: { ...s.buyer, ...patch } })),
      setFarmer: (patch) => set((s) => ({ farmer: { ...s.farmer, ...patch } })),
      // A new number has to be confirmed again
      setPhone: (phone) =>
        set((s) => ({ phone, verifiedPhone: s.verifiedPhone === phone ? phone : undefined })),
      setVerifiedPhone: (verifiedPhone) => set({ verifiedPhone }),
      setResetPhone: (resetPhone) => set({ resetPhone }),
      clear: (path) => set({ [path]: {}, phone: undefined, verifiedPhone: undefined }),
    }),
    {
      name: 'farmsity-signup-v2',
      storage: createJSONStorage(() => sessionStorage),
      partialize: ({ buyer, farmer, phone, verifiedPhone }) => ({
        buyer,
        farmer,
        phone,
        verifiedPhone,
      }),
    },
  ),
);

export function useSignupDraftHydrated() {
  return useStoreHydrated(useSignupDraft);
}

/** True when `phone` is the number the sign-up code confirmed. */
export const isVerified = (phone: string | undefined) =>
  !!phone && useSignupDraft.getState().verifiedPhone === phone;

const splitName = (name = '') => {
  const [firstName = '', ...rest] = name.trim().split(/\s+/);
  return { firstName, lastName: rest.join(' ') };
};

/**
 * DEMO: save the sign-up answers as this phone's account and load it, so the dashboard greets the
 * new user by name. Buyers' staples become a standing order (business) or the first basket (home).
 * Then clears the draft.
 * TODO(Phase 2): POST the draft to the sign-up API instead.
 */
export async function completeSignup(path: SignupPath): Promise<{
  firstName?: string;
  accountType?: AccountType;
}> {
  const { buyer, farmer, verifiedPhone: phone, clear } = useSignupDraft.getState();
  const account = path === 'farmer' ? farmerAccount(farmer) : buyerAccount(buyer);
  clear(path);
  if (!account || !phone) return {};
  account.profile.phone = phone;
  account.createdAt = new Date().toISOString();
  saveAccount(phone, account);
  applyAccount(account);
  if (path === 'buyer') seedFromStaples(buyer);
  else addToVerification(account, phone);
  return { firstName: account.profile.firstName, accountType: account.accountType };
}

function farmerAccount({ contact, farm }: SignupDraftState['farmer']): DemoAccount | undefined {
  if (!contact || !farm) return undefined;
  return {
    path: 'farmer',
    profile: {
      ...splitName(contact.name),
      email: '',
      location: farm.location.trim(),
      verified: false, // a field officer visits before the farm goes live
      farm: {
        farmName: farm.farmName.trim(),
        farmSize: farm.farmSize.trim(),
        // Crop farms list their crops; fish / meat farms list what they supply
        produce: farm.supplies.includes('Crops') ? [...farm.crops] : [...farm.supplies],
        yearsFarming: '', // asked on the farm visit
        landmark: farm.landmark.trim(),
        language: farm.language || undefined,
      },
      // No payout account yet: it's added after the farm visit
    },
  };
}

function buyerAccount({
  contact,
  accountType,
  business,
  home,
}: SignupDraftState['buyer']): DemoAccount | undefined {
  if (!contact || !accountType) return undefined;
  const name = splitName(contact.name);

  if (accountType === 'business') {
    if (!business) return undefined;
    return {
      path: 'buyer',
      accountType,
      profile: {
        ...name,
        email: '',
        businessName: business.businessName.trim(),
        businessType: business.businessType,
        plan: 'growth',
        location: areaOf(business.addresses[0] ?? ''),
      },
      addresses: business.addresses.map((address, i) => ({
        id: `addr_signup_${i}`,
        label: i === 0 ? 'Kitchen' : `Kitchen ${i + 1}`,
        address: address.trim(),
        instructions: business.receivingWindow ? `Receiving ${business.receivingWindow}` : '',
        primary: i === 0,
      })),
    };
  }

  if (!home) return undefined;
  return {
    path: 'buyer',
    accountType,
    profile: {
      firstName: home.firstName.trim(),
      lastName: name.lastName,
      email: '',
      location: areaOf(home.address),
    },
    addresses: [
      { id: 'addr_signup_0', label: 'Home', address: home.address.trim(), primary: true },
    ],
  };
}

/** New farmer → Ops' Farmer verification board (stage "Applied"), ready for a farm visit. */
function addToVerification({ profile }: DemoAccount, phone: string) {
  useApplicantsStore.getState().add({
    name: [profile.firstName, profile.lastName].filter(Boolean).join(' '),
    location: profile.location ?? '',
    specialty: profile.farm?.produce.join(', ') ?? '',
    phone,
    yearsFarming: 0, // asked on the farm visit
    acreage: profile.farm?.farmSize ?? '',
  });
}

/** Staples in the catalogue → a weekly standing order (business) or the first basket (home). */
function seedFromStaples({ accountType, staples }: SignupDraftState['buyer']) {
  if (!staples) return;
  const lines = stapleLines(staples.items);
  if (!lines.length) return;

  if (accountType === 'business') {
    useStandingOrders.setState((s) => ({
      byUser: {
        ...s.byUser,
        [DEMO_USER_ID.business]: [
          { id: 'so_staples', name: 'Weekly staples', days: staples.days, lines, active: true },
        ],
      },
    }));
    return;
  }
  const basket = useBasket.getState();
  basket.clear();
  for (const l of lines) basket.add(l.productId, l.quantity);
}
