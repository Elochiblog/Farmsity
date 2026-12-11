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
import { signupPhoneSchema } from '@/lib/validations/signup.schema';
import { farmerStepUrl, type FarmerStep } from '../steps';
import ApplicationSent from './ApplicationSent';
import FarmerFarmStep from './FarmerFarmStep';

/**
 * Farmer sign-up (steps and copy in ../steps.ts): phone + SMS code, then the farm. Sending the
 * application creates the account (no bank details: they're added after the field officer's visit).
 */
export default function FarmerSignup({ step }: { step: FarmerStep }) {
  const router = useRouter();
  const { showSuccess } = useToast();
  const sendCode = useSendCode();
  const draft = useSignupDraft((s) => s.farmer);
  const sentTo = useSignupDraft((s) => s.phone);
  const verifiedPhone = useSignupDraft((s) => s.verifiedPhone);
  const { setFarmer, setVerifiedPhone } = useSignupDraft.getState();
  // The draft is cleared on submit: don't let the guard bounce back to step 1 mid-redirect
  const [finishing, setFinishing] = useState(false);

  const contact = signupPhoneSchema.safeParse(draft.contact);
  const phone = contact.success ? contact.data.phone : undefined;
  const earlierDone: Record<FarmerStep, boolean> = {
    phone: true,
    verify: !!phone && sentTo === phone,
    farm: !!phone && verifiedPhone === phone,
    done: true,
  };
  const { ready, go } = useSignupStep(earlierDone[step] || finishing, farmerStepUrl('phone'));

  if (step === 'done') return <ApplicationSent />;
  if (!ready) return <StepSkeleton fields={step === 'farm' ? 5 : 2} />;

  if (step === 'phone') {
    return (
      <SignupPhoneStep
        defaults={{ phone: '', name: '', ...draft.contact }}
        nameLabel="Your full name"
        note="We send order requests by SMS and WhatsApp, in the language you choose."
        onDone={async (normalised, values) => {
          setFarmer({ contact: values });
          if (isVerified(normalised)) return go(farmerStepUrl('farm'));
          if (!(await sendCode(normalised))) throw new Error('not-sent');
          go(farmerStepUrl('verify'));
        }}
      />
    );
  }

  if (step === 'verify') {
    return (
      <OtpCodeForm
        phone={phone}
        changeHref={farmerStepUrl('phone')}
        note="Next: tell us about your farm."
        onVerify={async () => {
          setVerifiedPhone(phone!);
          showSuccess('Number confirmed');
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
        await startDemoSession('/farmer');
        await completeSignup('farmer');
        router.replace(farmerStepUrl('done'));
      }}
    />
  );
}
