'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import OtpCodeForm from '@/app/(auth)/components/OtpCodeForm';
import SignupPhoneStep from '@/app/(auth)/components/SignupPhoneStep';
import StepSkeleton from '@/app/(auth)/components/StepSkeleton';
import { useSignupStep } from '@/app/(auth)/components/useSignupStep';
import { useToast } from '@/components/ToastProvider';
import { startDemoSession } from '@/lib/auth/actions';
import { useSendCode } from '@/lib/auth/useSendCode';
import { completeSignup, isVerified, useSignupDraft } from '@/lib/auth/useSignupDraft';
import StarterBasketPicker from '@/app/(protected)/buyer/components/StarterBasketPicker';
import { DEMO_USER_ID } from '@/lib/auth/demoAccounts';
import { useBasket } from '@/lib/basket/useBasket';
import { DELIVERY_DAYS, zoneFor } from '@/lib/delivery/zones';
import { useHouseholdPlans } from '@/lib/household/useHouseholdPlan';
import { defaultStaples, stapleLines } from '@/lib/signup/staples';
import {
  businessDetailsSchema,
  homeDetailsSchema,
  signupPhoneSchema,
} from '@/lib/validations/signup.schema';
import type { AccountType } from '@/types/auth.types';
import { buyerStepUrl, type BuyerStep } from '../steps';
import AccountTypeStep from './AccountTypeStep';
import HomeDetailsStep from './HomeDetailsStep';
import KitchenSetupStep from './KitchenSetupStep';
import WaitlistStep from './WaitlistStep';

const SKELETON_FIELDS: Record<BuyerStep, number> = {
  phone: 2,
  verify: 1,
  type: 2,
  details: 6,
  waitlist: 1,
  staples: 3,
};

/**
 * Buyer sign-up (steps and copy in ../steps.ts). The SMS code is confirmed on step 1, then the
 * account is created at the end with the session started straight away:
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
  const { showSuccess } = useToast();
  const sendCode = useSendCode();
  const draft = useSignupDraft((s) => s.buyer);
  const sentTo = useSignupDraft((s) => s.phone);
  const verifiedPhone = useSignupDraft((s) => s.verifiedPhone);
  const { setBuyer, setVerifiedPhone, clear } = useSignupDraft.getState();
  // Set while the account is created / the waitlist joined: the draft is cleared then, and the step
  // guard mustn't send the user back to step 1 before the redirect lands
  const [finishing, setFinishing] = useState(false);

  const contact = signupPhoneSchema.safeParse(draft.contact);
  const phone = contact.success ? contact.data.phone : undefined;
  const verified = !!phone && verifiedPhone === phone;
  const type = draft.accountType;
  const business = type === 'business';
  const address = business ? draft.business?.addresses?.[0] : draft.home?.address;
  const detailsDone = (business ? businessDetailsSchema : homeDetailsSchema).safeParse(
    business ? draft.business : draft.home,
  ).success;
  const onType = verified && !!type && type === urlType;

  const earlierDone: Record<BuyerStep, boolean> = {
    phone: true,
    verify: !!phone && sentTo === phone,
    type: verified,
    details: onType,
    waitlist: onType && !!address,
    staples: onType && detailsDone && !!zoneFor(address),
  };
  const { ready, go } = useSignupStep(
    earlierDone[step] || finishing,
    buyerStepUrl('phone', urlType),
  );
  const to = (s: BuyerStep, t = type ?? urlType) => go(buyerStepUrl(s, t));

  /** Creates the account, starts the session and lands on the first order. */
  const finish = async (redirect: string, after: () => void, message: string) => {
    setFinishing(true);
    try {
      const { redirectTo } = await startDemoSession(redirect, type);
      const { firstName } = await completeSignup('buyer');
      after();
      showSuccess(`Welcome to Farmsity${firstName ? `, ${firstName}` : ''}!`, message);
      router.replace(redirectTo);
    } catch (e) {
      setFinishing(false);
      throw e;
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
    case 'phone':
      return (
        <SignupPhoneStep
          defaults={{ phone: '', name: '', ...draft.contact }}
          note="We send order updates by SMS and WhatsApp. You can change this later."
          onDone={async (normalised, values) => {
            setBuyer({ contact: values });
            // Came back after confirming this number: no need for a new code
            if (isVerified(normalised)) return to('type');
            if (!(await sendCode(normalised))) throw new Error('not-sent');
            to('verify');
          }}
        />
      );

    case 'verify':
      return (
        <OtpCodeForm
          phone={phone}
          changeHref={buyerStepUrl('phone', urlType)}
          note="Next: tell us who you are ordering for."
          onVerify={async () => {
            setVerifiedPhone(phone!);
            showSuccess('Number confirmed');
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
            // TODO(Phase 2): POST /waitlist { phone, address: where, accountType }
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
              () => {
                useBasket.getState().replace(basket.lines);
                useHouseholdPlans
                  .getState()
                  .setPlan(DEMO_USER_ID.household, { basketId: basket.id });
              },
              `Your ${basket.name.toLowerCase()} is ready. Check the delivery and pay.`,
            )
          }
        />
      );
  }
}
