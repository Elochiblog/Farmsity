'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import SignupAccountStep from '@/app/(auth)/components/SignupAccountStep';
import StepSkeleton from '@/app/(auth)/components/StepSkeleton';
import { useSignupStep } from '@/app/(auth)/components/useSignupStep';
import { useToast } from '@/components/ToastProvider';
import { ApiError, errorMessage } from '@/lib/api/client';
import { completeSignup, contactFrom, useSignupDraft } from '@/lib/auth/useSignupDraft';
import { farmerStepUrl, type FarmerStep } from '../steps';
import ApplicationSent from './ApplicationSent';
import FarmerFarmStep from './FarmerFarmStep';

/**
 * Farmer sign-up (steps and copy in ../steps.ts): the account, then the farm. Sending the
 * application creates the account in the API and signs the farmer in (no bank details: they're
 * added after the field officer's visit).
 */
export default function FarmerSignup({
  step,
  firstName,
}: {
  step: FarmerStep;
  /** Signed-in farmer's first name, for the "Application sent" screen */
  firstName?: string;
}) {
  const router = useRouter();
  const { showError } = useToast();
  const draft = useSignupDraft((s) => s.farmer);
  const password = useSignupDraft((s) => s.password);
  const { setFarmer, setPassword } = useSignupDraft.getState();
  // The draft is cleared on submit: don't let the guard bounce back to step 1 mid-redirect
  const [finishing, setFinishing] = useState(false);

  const earlierDone: Record<FarmerStep, boolean> = {
    account: true,
    // Step 1 counts as done only while its password is in memory (it's never stored)
    farm: !!contactFrom(draft.contact) && !!password,
    done: true,
  };
  const { ready, go } = useSignupStep(earlierDone[step] || finishing, farmerStepUrl('account'));

  if (step === 'done') return <ApplicationSent firstName={firstName} />;
  if (!ready) return <StepSkeleton fields={step === 'farm' ? 5 : 4} />;

  if (step === 'account') {
    return (
      <SignupAccountStep
        defaults={{ name: '', email: '', phone: '', password: password ?? '', ...draft.contact }}
        nameLabel="Your full name"
        phoneHint="Order requests and your field officer's calls come to this number."
        note="We send order requests by SMS and WhatsApp, in the language you choose."
        signInHref="/sign-in?next=/farmer"
        onDone={(contact, pw) => {
          setFarmer({ contact });
          setPassword(pw);
          go(farmerStepUrl('farm'));
        }}
      />
    );
  }

  return (
    <FarmerFarmStep
      defaults={{
        farmName: '',
        location: '',
        landmark: '',
        supplies: ['Crops'],
        crops: [],
        farmSize: '',
        language: '',
        agreeTerms: false,
        ...draft.farm,
      }}
      onDone={async (farm) => {
        setFarmer({ farm });
        setFinishing(true);
        try {
          await completeSignup('farmer');
          router.replace(farmerStepUrl('done'));
          router.refresh();
        } catch (e) {
          setFinishing(false);
          if (e instanceof ApiError && e.code === 'EMAIL_TAKEN') {
            showError(
              'This email already has an account',
              'Sign in instead, or use another email.',
            );
            go(farmerStepUrl('account'));
          } else {
            showError("Couldn't send your application", errorMessage(e));
          }
          throw e; // lets the button work again
        }
      }}
    />
  );
}
