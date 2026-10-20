import type { Metadata } from 'next';
import AuthWrapper from '@/components/AuthWrapper';
import PhoneForm from '@/app/(auth)/components/PhoneForm';
import { safeNextPath } from '@/lib/auth/redirect';

export const metadata: Metadata = { title: 'Forgot password' };

/** Forgot password: phone → SMS code (/verify?flow=reset) → /reset-password. */
export default async function ForgotPasswordPage({ searchParams }: PageProps<'/forgot-password'>) {
  const { next } = await searchParams;
  return (
    <AuthWrapper
      title="Forgot your password?"
      description="No problem. We'll text a code to your phone so you can choose a new one."
      formTitle="Reset your password"
      formSubtitle="Enter the number you registered with."
      backLink={{ label: 'Back to sign in', href: '/sign-in' }}
    >
      <PhoneForm flow="reset" next={safeNextPath(next)} submitLabel="Send code" />
    </AuthWrapper>
  );
}
