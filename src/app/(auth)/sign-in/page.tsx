import type { Metadata } from 'next';
import { Suspense } from 'react';
import AuthWrapper from '@/components/AuthWrapper';
import SignInForm from '@/app/(auth)/components/SignInForm';
import SignInNotices from '@/app/(auth)/components/SignInNotices';
import { safeNextPath } from '@/lib/auth/redirect';

export const metadata: Metadata = { title: 'Sign in' };

export default async function SignInPage({ searchParams }: PageProps<'/sign-in'>) {
  const { next } = await searchParams;
  return (
    <AuthWrapper
      title="Welcome back."
      description="Sign in with your phone number and password, or get a one-time code by SMS."
      formTitle="Sign in"
      formSubtitle="Use the number you registered with."
      footerText="New to Farmsity?"
      footerLink={{ label: 'Get started', href: '/get-started' }}
    >
      <Suspense>
        <SignInNotices />
      </Suspense>
      {/* Returns the user to the page route protection sent them from */}
      <SignInForm next={safeNextPath(next)} />
    </AuthWrapper>
  );
}
