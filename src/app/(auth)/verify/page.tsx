import type { Metadata } from 'next';
import AuthWrapper from '@/components/AuthWrapper';
import OtpForm from '@/app/(auth)/components/OtpForm';

export const metadata: Metadata = { title: 'Verify your number' };

export default async function VerifyPage({ searchParams }: PageProps<'/verify'>) {
  const { next } = await searchParams;
  const safeNext = typeof next === 'string' && next.startsWith('/') ? next : '/buyer';
  return (
    <AuthWrapper
      title="Check your phone."
      description="We sent a 6-digit code by SMS."
      formTitle="Enter verification code"
      formSubtitle="The code expires in 10 minutes."
    >
      <OtpForm next={safeNext} />
    </AuthWrapper>
  );
}
