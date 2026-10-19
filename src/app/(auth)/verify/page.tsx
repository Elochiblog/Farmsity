import type { Metadata } from 'next';
import AuthWrapper from '@/components/AuthWrapper';
import OtpForm from '@/app/(auth)/components/OtpForm';
import { safeNextPath } from '@/lib/auth/redirect';

export const metadata: Metadata = { title: 'Verify your number' };

export default async function VerifyPage({ searchParams }: PageProps<'/verify'>) {
  const { next, flow } = await searchParams;
  const safeNext = safeNextPath(next);
  const safeFlow = flow === 'signup' ? 'signup' : 'signin';
  return (
    <AuthWrapper
      title="Check your phone."
      description="We sent a 6-digit code by SMS."
      formTitle="Enter verification code"
      formSubtitle="The code expires in 10 minutes."
    >
      <OtpForm flow={safeFlow} next={safeNext} />
    </AuthWrapper>
  );
}
