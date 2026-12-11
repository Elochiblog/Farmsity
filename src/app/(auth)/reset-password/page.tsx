import type { Metadata } from 'next';
import AuthWrapper from '@/components/AuthWrapper';
import ResetPasswordForm from '@/app/(auth)/components/ResetPasswordForm';
import { SIGN_IN_PANEL } from '@/app/(auth)/components/panels';
import { safeNextPath } from '@/lib/auth/redirect';

export const metadata: Metadata = { title: 'Choose a new password' };

export default async function ResetPasswordPage({ searchParams }: PageProps<'/reset-password'>) {
  const { next } = await searchParams;
  const safeNext = safeNextPath(next);
  return (
    <AuthWrapper
      panel={SIGN_IN_PANEL}
      nav={{ title: 'Reset password', backHref: `/sign-in?next=${encodeURIComponent(safeNext)}` }}
      title="Choose a new password"
      subtitle="You'll be signed in straight after."
    >
      <ResetPasswordForm next={safeNext} />
    </AuthWrapper>
  );
}
