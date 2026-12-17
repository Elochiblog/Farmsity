import type { Metadata } from 'next';
import AuthWrapper from '@/components/AuthWrapper';
import ForgotPasswordForm from '@/app/(auth)/components/ForgotPasswordForm';
import { SIGN_IN_PANEL } from '@/app/(auth)/components/panels';
import { safeNextPath } from '@/lib/auth/redirect';

export const metadata: Metadata = { title: 'Forgot password' };

/** Forgot password: email → a reset link by email → /reset-password?token=… */
export default async function ForgotPasswordPage({ searchParams }: PageProps<'/forgot-password'>) {
  const { next } = await searchParams;
  const safeNext = safeNextPath(next);
  return (
    <AuthWrapper
      panel={SIGN_IN_PANEL}
      nav={{ title: 'Reset password', backHref: `/sign-in?next=${encodeURIComponent(safeNext)}` }}
      title="Forgot your password?"
      subtitle="Enter the email you signed up with. We'll send you a link to choose a new one."
    >
      <ForgotPasswordForm next={safeNext} />
    </AuthWrapper>
  );
}
