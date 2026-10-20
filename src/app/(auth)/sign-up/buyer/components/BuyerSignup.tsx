'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import StepSkeleton from '@/app/(auth)/components/StepSkeleton';
import { useSignupStep } from '@/app/(auth)/components/useSignupStep';
import { useSendCode } from '@/lib/auth/useSendCode';
import { useSignupDraft, useSignupDraftHydrated } from '@/lib/auth/useSignupDraft';
import { recommendedPlan } from '@/lib/business/plans';
import { buyerAccountSchema, businessNeedsSchema } from '@/lib/validations/signup.schema';
import type { AccountType } from '@/types/auth.types';
import BuyerAccountStep from './BuyerAccountStep';
import BuyerDeliveryStep from './BuyerDeliveryStep';
import BusinessNeedsStep from './BusinessNeedsStep';
import BusinessPlanStep from './BusinessPlanStep';

const urlForType = (type: AccountType) =>
  type === 'business' ? '/sign-up/buyer?type=business' : '/sign-up/buyer';

/**
 * Buyer sign-up, then SMS code (/verify) → /buyer.
 *   Household: 1 Account → 2 Delivery
 *   Business:  1 Business details → 2 Procurement needs → 3 Plan
 * The account type is in the URL (?type=business) so the page header shows the right step count.
 */
export default function BuyerSignup({ step, type }: { step: number; type: AccountType }) {
  const router = useRouter();
  const hydrated = useSignupDraftHydrated();
  const draft = useSignupDraft((s) => s.buyer);
  const setBuyer = useSignupDraft((s) => s.setBuyer);
  const sendCode = useSendCode();
  const business = type === 'business';

  const account = buyerAccountSchema.safeParse(draft.account);
  const accountDone = account.success && account.data.accountType === type;
  const needs = businessNeedsSchema.safeParse(draft.needs);
  const earlierDone = step === 1 || (accountDone && (step === 2 || needs.success));
  const { ready, go } = useSignupStep('buyer', earlierDone, business ? { type: 'business' } : {});

  // Returning to /sign-up/buyer with a saved business draft: show the business steps.
  // Checked once on load, so switching the toggle to Household afterwards sticks.
  const resumed = useRef(false);
  const savedType = draft.account?.accountType;
  useEffect(() => {
    if (!hydrated || resumed.current) return;
    resumed.current = true;
    if (step === 1 && savedType === 'business' && !business) {
      router.replace(urlForType('business'), { scroll: false });
    }
  }, [hydrated, step, savedType, business, router]);

  if (!ready) return <StepSkeleton fields={step === 1 ? 5 : 3} />;

  const finish = () => {
    if (account.success) sendCode(account.data.phone, { flow: 'signup', next: '/buyer' });
  };

  if (step === 1) {
    return (
      <BuyerAccountStep
        askPasswordAgain={!!draft.account && !draft.account.password}
        defaults={{
          firstName: '',
          lastName: '',
          phone: '',
          email: '',
          password: '',
          businessName: '',
          businessType: '',
          address: '',
          ...draft.account,
          accountType: type,
        }}
        onTypeChange={(t) => router.replace(urlForType(t), { scroll: false })}
        onDone={(values) => {
          setBuyer({ account: values });
          go(2);
        }}
      />
    );
  }

  if (!business) {
    return (
      <BuyerDeliveryStep
        defaults={{ address: '', landmark: '', ...draft.delivery }}
        onBack={(values) => {
          setBuyer({ delivery: values });
          go(1);
        }}
        onDone={(values) => {
          setBuyer({ delivery: values });
          finish();
        }}
      />
    );
  }

  if (step === 2) {
    return (
      <BusinessNeedsStep
        defaults={{ monthlyVolume: '', produce: [], ordersPerWeek: '', ...draft.needs }}
        onBack={(values) => {
          setBuyer({ needs: values });
          go(1);
        }}
        onDone={(values) => {
          setBuyer({ needs: values });
          go(3);
        }}
      />
    );
  }

  const recommended = recommendedPlan(draft.needs?.monthlyVolume);
  return (
    <BusinessPlanStep
      defaultPlan={draft.plan ?? recommended}
      recommended={recommended}
      onBack={(plan) => {
        setBuyer({ plan });
        go(2);
      }}
      onDone={(plan) => {
        setBuyer({ plan });
        finish();
      }}
    />
  );
}
