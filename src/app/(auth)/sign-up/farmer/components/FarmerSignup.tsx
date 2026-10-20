'use client';

import StepSkeleton from '@/app/(auth)/components/StepSkeleton';
import { useSignupStep } from '@/app/(auth)/components/useSignupStep';
import { useSendCode } from '@/lib/auth/useSendCode';
import { useSignupDraft } from '@/lib/auth/useSignupDraft';
import { farmerAboutSchema, farmerFarmSchema } from '@/lib/validations/signup.schema';
import FarmerAboutStep from './FarmerAboutStep';
import FarmerBankStep from './FarmerBankStep';
import FarmerFarmStep from './FarmerFarmStep';

/** Farmer sign-up: 1 About you → 2 Your farm → 3 Verification → SMS code (/verify) → /farmer. */
export default function FarmerSignup({ step }: { step: 1 | 2 | 3 }) {
  const draft = useSignupDraft((s) => s.farmer);
  const setFarmer = useSignupDraft((s) => s.setFarmer);
  const sendCode = useSendCode();
  const about = farmerAboutSchema.safeParse(draft.about);
  const farmDone = farmerFarmSchema.safeParse(draft.farm).success;
  const earlierDone = step === 1 || (about.success && (step === 2 || farmDone));
  const { ready, go } = useSignupStep('farmer', earlierDone);

  if (!ready) return <StepSkeleton fields={step === 2 ? 4 : 3} />;

  if (step === 1) {
    return (
      <FarmerAboutStep
        defaults={{ fullName: '', phone: '', email: '', location: '', ...draft.about }}
        onDone={(values) => {
          setFarmer({ about: values });
          go(2);
        }}
      />
    );
  }

  if (step === 2) {
    return (
      <FarmerFarmStep
        defaults={{
          farmName: '',
          farmSize: '',
          produce: [],
          yearsFarming: '',
          ...draft.farm,
        }}
        onBack={(values) => {
          setFarmer({ farm: values });
          go(1);
        }}
        onDone={(values) => {
          setFarmer({ farm: values });
          go(3);
        }}
      />
    );
  }

  return (
    <FarmerBankStep
      defaults={{
        accountNumber: '',
        bank: '',
        accountName: '',
        agreeCharter: false,
        confirmAccount: false,
        ...draft.bank,
      }}
      onBack={(values) => {
        setFarmer({ bank: values });
        go(2);
      }}
      onDone={(values) => {
        setFarmer({ bank: values });
        if (about.success) sendCode(about.data.phone, { flow: 'signup', next: '/farmer' });
      }}
    />
  );
}
