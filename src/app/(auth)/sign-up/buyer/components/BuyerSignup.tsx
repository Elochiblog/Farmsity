'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import SignupAccountStep from '@/app/(auth)/components/SignupAccountStep';
import StepSkeleton from '@/app/(auth)/components/StepSkeleton';
import { useSignupStep } from '@/app/(auth)/components/useSignupStep';
import { useToast } from '@/components/ToastProvider';
import { ApiError, errorMessage } from '@/lib/api/client';
import { waitlistApi } from '@/lib/api/waitlist.api';
import { completeSignup, contactFrom, useSignupDraft } from '@/lib/auth/useSignupDraft';
import StarterBasketPicker from '@/app/(protected)/buyer/components/StarterBasketPicker';
import { useBasket } from '@/lib/basket/useBasket';
import { DELIVERY_DAYS, zoneFor } from '@/lib/delivery/zones';
import { useHouseholdPlans } from '@/lib/household/useHouseholdPlan';
import { defaultStaples, stapleLines } from '@/lib/signup/staples';
import { businessDetailsSchema, homeDetailsSchema } from '@/lib/validations/signup.schema';
import type { AccountType, SessionUser } from '@/types/auth.types';
import { buyerStepUrl, type BuyerStep } from '../steps';
import AccountTypeStep from './AccountTypeStep';
import HomeDetailsStep from './HomeDetailsStep';
import KitchenSetupStep from './KitchenSetupStep';
import WaitlistStep from './WaitlistStep';

const SKELETON_FIELDS: Record<BuyerStep, number> = {
  account: 4,
  type: 2,
  details: 6,
  waitlist: 1,
  staples: 3,
};

/**
 * Buyer sign-up (steps and copy in ../steps.ts). Step 1 collects the sign-in details; the account
 * is created in the API on the last step, which also signs the user in:
 * business → kitchen setup (details + staples, saved as a standing order) → /buyer/basket, where
 * step 3 is checking the first order · home → starter basket → /buyer/checkout.
 */
export default function BuyerSignup({
  step,
  type: urlType,
}: {
  step: BuyerStep;
  type?: AccountType;
}) {
  const router = useRouter();
  const { showSuccess, showError } = useToast();
  const draft = useSignupDraft((s) => s.buyer);
  const password = useSignupDraft((s) => s.password);
  const { setBuyer, setPassword, clear } = useSignupDraft.getState();
  // Set while the account is created / the waitlist joined: the draft is cleared then, and the step
  // guard mustn't send the user back to step 1 before the redirect lands
  const [finishing, setFinishing] = useState(false);

  // Step 1 counts as done only while its password is in memory (it's never stored)
  const accountDone = !!contactFrom(draft.contact) && !!password;
  const type = draft.accountType;
  const business = type === 'business';
  const address = business ? draft.business?.addresses?.[0] : draft.home?.address;
  const detailsDone = (business ? businessDetailsSchema : homeDetailsSchema).safeParse(
    business ? draft.business : draft.home,
  ).success;
  const onType = accountDone && !!type && type === urlType;

  const earlierDone: Record<BuyerStep, boolean> = {
    account: true,
    type: accountDone,
    details: onType,
    waitlist: onType && !!address,
    staples: onType && detailsDone && !!zoneFor(address),
  };
  const { ready, go } = useSignupStep(
    earlierDone[step] || finishing,
    buyerStepUrl('account', urlType),
  );
  const to = (s: BuyerStep, t = type ?? urlType) => go(buyerStepUrl(s, t));

  /** Creates the account (signed in straight away) and lands on the first order. */
  const finish = async (redirect: string, after: (user: SessionUser) => void, message: string) => {
    setFinishing(true);
    try {
      const user = await completeSignup('buyer');
      after(user);
      showSuccess(`Welcome to Farmsity, ${user.firstName}!`, message);
      router.replace(redirect);
      router.refresh();
    } catch (e) {
      setFinishing(false);
      if (e instanceof ApiError && e.code === 'EMAIL_TAKEN') {
        showError('This email already has an account', 'Sign in instead, or use another email.');
        to('account');
      } else {
        showError("Couldn't create your account", errorMessage(e));
      }
      throw e; // lets the step's button work again
    }
  };

  /** Kitchen: staples become the standing order and pre-fill the first week's order. */
  const finishBusiness = () => {
    const lines = stapleLines(useSignupDraft.getState().buyer.staples?.items ?? []);
    return finish(
      '/buyer/basket',
      () => useBasket.getState().replace(lines),
      'Step 3: check your first order. Your account manager will call before it goes out.',
    );
  };

  const kitchenStep = (
    <KitchenSetupStep
      defaults={{
        businessName: '',
        businessType: '',
        addresses: [''],
        deliveryDays: [...DELIVERY_DAYS],
        receivingWindow: '',
        tin: '',
        ...draft.business,
      }}
      staples={draft.staples?.items ?? defaultStaples('business')}
      onDone={async (business, staples, served) => {
        setBuyer({ business, staples });
        if (served) await finishBusiness();
        else to('waitlist');
      }}
    />
  );

  if (!ready) return <StepSkeleton fields={SKELETON_FIELDS[step]} />;

  switch (step) {
    case 'account':
      return (
        <SignupAccountStep
          defaults={{ name: '', email: '', phone: '', password: password ?? '', ...draft.contact }}
          phoneHint="Your rider calls this number on delivery day."
          note="We send order updates by SMS and WhatsApp. You can change this later."
          signInHref="/sign-in"
          onDone={(contact, pw) => {
            setBuyer({ contact });
            setPassword(pw);
            to('type');
          }}
        />
      );

    case 'type':
      return (
        <AccountTypeStep
          defaultType={type ?? urlType}
          onDone={(t) => {
            setBuyer({ accountType: t });
            to('details', t);
          }}
        />
      );

    case 'details':
      return business ? (
        kitchenStep
      ) : (
        <HomeDetailsStep
          defaults={{
            firstName: draft.contact?.name.trim().split(/\s+/)[0] ?? '',
            address: '',
            householdSize: '',
            deliveryDay: '',
            ...draft.home,
          }}
          onDone={(home, served) => {
            setBuyer({ home });
            to(served ? 'staples' : 'waitlist');
          }}
        />
      );

    case 'waitlist':
      return (
        <WaitlistStep
          defaultAddress={address ?? ''}
          home={!business}
          onChangeAddress={() => to('details')}
          onContinue={(fixed) => {
            if (business && draft.business) {
              const [, ...rest] = draft.business.addresses;
              setBuyer({ business: { ...draft.business, addresses: [fixed, ...rest] } });
              if (detailsDone && draft.staples) {
                finishBusiness().catch(() => undefined); // finish() re-enables the step
                return;
              }
            } else if (draft.home) {
              setBuyer({ home: { ...draft.home, address: fixed } });
            }
            to(detailsDone ? 'staples' : 'details');
          }}
          onJoin={async (where) => {
            const contact = draft.contact;
            if (!contact) return to('account');
            try {
              await waitlistApi.join({
                firstName: contact.name.trim().split(/\s+/)[0],
                email: contact.email,
                role: business ? 'business' : 'household',
                area: where,
                businessName: business ? draft.business?.businessName : undefined,
                phone: contact.phone || undefined,
                // The step promises a WhatsApp message when deliveries reach them
                whatsappOptIn: !!contact.phone,
              });
            } catch (e) {
              showError("Couldn't join the waitlist", errorMessage(e));
              throw e; // WaitlistStep re-enables its button
            }
            showSuccess(
              "You're on the waitlist",
              `We'll message you on WhatsApp when deliveries reach ${where.split(',').at(-1)?.trim() || 'you'}.`,
            );
            setFinishing(true);
            clear('buyer');
            router.push('/');
          }}
        />
      );

    case 'staples':
      // Kitchens set their staples on the kitchen step; homes pick a starter basket here
      return business ? (
        kitchenStep
      ) : (
        <StarterBasketPicker
          onContinue={(basket) =>
            finish(
              '/buyer/checkout',
              (user) => {
                useBasket.getState().replace(basket.lines);
                useHouseholdPlans.getState().setPlan(user.id, { basketId: basket.id });
              },
              `Your ${basket.name.toLowerCase()} is ready. Check the delivery and pay.`,
            )
          }
        />
      );
  }
}
