import type { Metadata } from 'next';
import AuthWrapper from '@/components/AuthWrapper';
import VerifyCodeForm from '@/app/(auth)/components/VerifyCodeForm';
import { SIGN_IN_PANEL } from '@/app/(auth)/components/panels';
import { safeNextPath } from '@/lib/auth/redirect';

export const metadata: Metadata = { title: 'Enter your code' };

/** Code screen for sign-in and password reset (sign-up confirms its code inside the wizard). */
export default async function VerifyPage({ searchParams }: PageProps<'/verify'>) {
  const { next, flow } = await searchParams;
  const safeNext = safeNextPath(next);
  const safeFlow = flow === 'reset' ? 'reset' : 'signin';
  // "Wrong number?" returns to where the number was typed
  const changeHref = `${safeFlow === 'reset' ? '/forgot-password' : '/sign-in'}?next=${encodeURIComponent(safeNext)}`;

  return (
    <AuthWrapper
      panel={SIGN_IN_PANEL}
      nav={{ title: safeFlow === 'reset' ? 'Reset password' : 'Sign in', backHref: changeHref }}
      title="Enter the code"
      subtitle="We sent a 6-digit code to your phone. It expires in 10 minutes."
    >
      <VerifyCodeForm flow={safeFlow} next={safeNext} changeHref={changeHref} />
    </AuthWrapper>
  );
}
