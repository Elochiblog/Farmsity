import type { Metadata } from 'next';
import AuthWrapper from '@/components/AuthWrapper';
import OtpForm from '@/app/(auth)/components/OtpForm';
import { roleForPath, safeNextPath } from '@/lib/auth/redirect';

export const metadata: Metadata = { title: 'Verify your number' };

export default async function VerifyPage({ searchParams }: PageProps<'/verify'>) {
  const { next, flow } = await searchParams;
  const safeNext = safeNextPath(next);
  const safeFlow = flow === 'signup' || flow === 'reset' ? flow : 'signin';
  const farmer = roleForPath(safeNext) === 'farmer';
  // "Change number" returns to where the number was typed
  const changeHref = {
    signin: `/sign-in?next=${encodeURIComponent(safeNext)}`,
    reset: `/forgot-password?next=${encodeURIComponent(safeNext)}`,
    signup: farmer ? '/sign-up/farmer' : '/sign-up/buyer',
  }[safeFlow];

  return (
    <AuthWrapper
      title="Check your phone."
      description="We sent a 6-digit code by SMS to confirm the number is yours."
      formTitle={
        {
          signup: 'Confirm your number',
          reset: "Confirm it's you",
          signin: 'Enter verification code',
        }[safeFlow]
      }
      formSubtitle="Enter the 6-digit code. It expires in 10 minutes."
    >
      <OtpForm flow={safeFlow} next={safeNext} changeHref={changeHref} />
    </AuthWrapper>
  );
}
