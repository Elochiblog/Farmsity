'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { useApplicantsStore } from '@/lib/admin/useApplicants';
import { authApi } from '@/lib/api/auth.api';
import { useStandingOrders } from '@/lib/business/useStandingOrders';
import { useProfileEdits } from '@/lib/profile/useProfileEdits';
import { useSavedAddresses } from '@/lib/profile/useSavedAddresses';
import { stapleLines } from '@/lib/signup/staples';
import {
  signupContactSchema,
  type BusinessDetailsValues,
  type FarmerApplicationValues,
  type HomeDetailsValues,
  type SignupContactValues,
  type StaplesValues,
} from '@/lib/validations/signup.schema';
import type { AccountType, SessionUser } from '@/types/auth.types';
import { useStoreHydrated } from '@/lib/hooks/useStoreHydrated';

export type SignupPath = 'buyer' | 'farmer';

interface SignupDraftState {
  buyer: {
    /** Step 1 — name, email, phone as typed */
    contact?: SignupContactValues;
    /** Step 2 */
    accountType?: AccountType;
    /** Step 3 — one of these, by account type */
    business?: BusinessDetailsValues;
    home?: HomeDetailsValues;
    /** Step 4 */
    staples?: StaplesValues;
  };
  farmer: { contact?: SignupContactValues; farm?: FarmerApplicationValues };
  /** Step 1's password. Memory only: never written to storage, so a refresh asks for it again. */
  password?: string;
  setBuyer: (patch: Partial<SignupDraftState['buyer']>) => void;
  setFarmer: (patch: Partial<SignupDraftState['farmer']>) => void;
  setPassword: (password: string) => void;
  clear: (path: SignupPath) => void;
}

/**
 * Sign-up answers between steps. Kept in sessionStorage so a refresh or the back button doesn't wipe
 * the form, and gone when the tab closes. The account itself is created on the last step.
 */
export const useSignupDraft = create<SignupDraftState>()(
  persist(
    (set) => ({
      buyer: {},
      farmer: {},
      setBuyer: (patch) => set((s) => ({ buyer: { ...s.buyer, ...patch } })),
      setFarmer: (patch) => set((s) => ({ farmer: { ...s.farmer, ...patch } })),
      setPassword: (password) => set({ password }),
      clear: (path) => set({ [path]: {}, password: undefined }),
    }),
    {
      name: 'farmsity-signup-v3',
      storage: createJSONStorage(() => sessionStorage),
      partialize: ({ buyer, farmer }) => ({ buyer, farmer }),
    },
  ),
);

export function useSignupDraftHydrated() {
  return useStoreHydrated(useSignupDraft);
}

const splitName = (name = '') => {
  const [firstName = '', ...rest] = name.trim().split(/\s+/);
  return { firstName, lastName: rest.join(' ') };
};

/** Step 1 is done when its answers are valid and the password is still in memory. */
export function contactFrom(contact: SignupContactValues | undefined) {
  const parsed = signupContactSchema.safeParse(contact);
  return parsed.success ? parsed.data : undefined;
}

/**
 * Last step: create the account in the API (it signs the user in), then load the sign-up answers
 * into the screens that don't read from the API yet (saved addresses, standing orders, the farm
 * card, Ops' farmer board), under the new user's id. Clears the draft only once the account exists,
 * so a failure (e.g. EMAIL_TAKEN) keeps every answer.
 * Throws ApiError on failure.
 */
export async function completeSignup(path: SignupPath): Promise<SessionUser> {
  const { buyer, farmer, password, clear } = useSignupDraft.getState();
  const contact = contactFrom(path === 'farmer' ? farmer.contact : buyer.contact);
  if (!contact || !password) throw new Error('Sign-up step 1 is incomplete');

  const user =
    path === 'farmer'
      ? await signupFarmer(contact, password, farmer)
      : await signupBuyer(contact, password, buyer);
  clear(path);
  return user;
}

type Contact = NonNullable<ReturnType<typeof contactFrom>>;

async function signupBuyer(
  contact: Contact,
  password: string,
  { accountType, business, home, staples }: SignupDraftState['buyer'],
) {
  if (!accountType || (accountType === 'business' ? !business : !home)) {
    throw new Error('Sign-up details are incomplete');
  }
  const name = splitName(contact.name);
  const { user } = await authApi.signupBuyer({
    email: contact.email,
    password,
    phone: contact.phone,
    firstName: accountType === 'household' ? home!.firstName.trim() : name.firstName,
    lastName: name.lastName,
    accountType,
    ...(accountType === 'business'
      ? {
          business: { ...business!, tin: business!.tin?.trim() || undefined },
          plan: 'growth',
        }
      : {
          home: {
            address: home!.address,
            householdSize: home!.householdSize,
            deliveryDay: home!.deliveryDay,
          },
        }),
  });

  // TODO(Phase 3): saved addresses + standing orders come from the API (GET /me/addresses…)
  if (accountType === 'business') {
    useSavedAddresses.setState({
      addresses: business!.addresses.map((address, i) => ({
        id: `addr_signup_${i}`,
        label: i === 0 ? 'Kitchen' : `Kitchen ${i + 1}`,
        address: address.trim(),
        instructions: business!.receivingWindow ? `Receiving ${business!.receivingWindow}` : '',
        primary: i === 0,
      })),
    });
    const lines = stapleLines(staples?.items ?? []);
    if (staples && lines.length) {
      useStandingOrders.setState((s) => ({
        byUser: {
          ...s.byUser,
          [user.id]: [
            { id: 'so_staples', name: 'Weekly staples', days: staples.days, lines, active: true },
          ],
        },
      }));
    }
  } else {
    useSavedAddresses.setState({
      addresses: [
        { id: 'addr_signup_0', label: 'Home', address: home!.address.trim(), primary: true },
      ],
    });
  }
  return user;
}

async function signupFarmer(
  contact: Contact,
  password: string,
  { farm }: SignupDraftState['farmer'],
) {
  if (!farm) throw new Error('Sign-up details are incomplete');
  const { user } = await authApi.signupFarmer({
    email: contact.email,
    password,
    phone: contact.phone,
    fullName: contact.name.trim(),
    farm,
  });

  // TODO(Phase 4): the farmer portal reads the farm profile and onboarding board from the API
  const produce = farm.supplies.includes('Crops') ? [...farm.crops] : [...farm.supplies];
  useProfileEdits.getState().saveEdit(user.id, {
    phone: user.phone,
    location: farm.location.trim(),
    verified: false, // a field officer visits before the farm goes live
    farm: {
      farmName: farm.farmName.trim(),
      farmSize: farm.farmSize.trim(),
      produce,
      yearsFarming: '', // asked on the farm visit
      landmark: farm.landmark.trim(),
      language: farm.language || undefined,
    },
    // No payout account yet: it's added after the farm visit
  });
  useApplicantsStore.getState().add({
    name: user.name,
    location: farm.location.trim(),
    specialty: produce.join(', '),
    phone: user.phone,
    yearsFarming: 0, // asked on the farm visit
    acreage: farm.farmSize.trim(),
  });
  return user;
}
