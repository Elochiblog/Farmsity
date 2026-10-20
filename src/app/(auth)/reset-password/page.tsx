import type { Metadata } from 'next';
import AuthWrapper from '@/components/AuthWrapper';
import ResetPasswordForm from '@/app/(auth)/components/ResetPasswordForm';
import { safeNextPath } from '@/lib/auth/redirect';

export const metadata: Metadata = { title: 'Choose a new password' };

export default async function ResetPasswordPage({ searchParams }: PageProps<'/reset-password'>) {
  const { next } = await searchParams;
  return (
    <AuthWrapper
      title="Almost done."
      description="Choose a new password. You'll be signed in straight after."
      formTitle="Choose a new password"
      backLink={{ label: 'Back to sign in', href: '/sign-in' }}
    >
      <ResetPasswordForm next={safeNextPath(next)} />
    </AuthWrapper>
  );
}
