import type { Metadata } from 'next';
import { Suspense } from 'react';
import AuthWrapper from '@/components/AuthWrapper';
import SignInForm from '@/app/(auth)/components/SignInForm';
import SignInNotices from '@/app/(auth)/components/SignInNotices';
import { SIGN_IN_PANEL } from '@/app/(auth)/components/panels';
import { safeNextPath } from '@/lib/auth/redirect';

export const metadata: Metadata = { title: 'Sign in' };

export default async function SignInPage({ searchParams }: PageProps<'/sign-in'>) {
  const { next } = await searchParams;
  return (
    <AuthWrapper
      panel={SIGN_IN_PANEL}
      align="center"
      title="Welcome back"
      subtitle="Sign in with the phone number on your account."
    >
      <Suspense>
        <SignInNotices />
      </Suspense>
      {/* Returns the user to the page route protection sent them from */}
      <SignInForm next={safeNextPath(next)} />
    </AuthWrapper>
  );
}
