import type { Metadata } from 'next';
import AuthWrapper from '@/components/AuthWrapper';
import PhoneForm from '@/app/(auth)/components/PhoneForm';
import { SIGN_IN_PANEL } from '@/app/(auth)/components/panels';
import { safeNextPath } from '@/lib/auth/redirect';

export const metadata: Metadata = { title: 'Forgot password' };

/** Forgot password: phone → SMS code (/verify?flow=reset) → /reset-password. */
export default async function ForgotPasswordPage({ searchParams }: PageProps<'/forgot-password'>) {
  const { next } = await searchParams;
  const safeNext = safeNextPath(next);
  return (
    <AuthWrapper
      panel={SIGN_IN_PANEL}
      nav={{ title: 'Reset password', backHref: `/sign-in?next=${encodeURIComponent(safeNext)}` }}
      title="Forgot your password?"
      subtitle="Enter the number you registered with. We'll text you a code to choose a new one."
    >
      <PhoneForm flow="reset" next={safeNext} submitLabel="Send code" />
    </AuthWrapper>
  );
}
