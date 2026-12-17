import type { Metadata } from 'next';
import AuthWrapper from '@/components/AuthWrapper';
import VerifyEmail from '@/app/(auth)/components/VerifyEmail';
import { SIGN_IN_PANEL } from '@/app/(auth)/components/panels';
import { getOptionalSession } from '@/lib/auth/session';

// The URL holds a verification token: never send it to other sites in the Referer header
export const metadata: Metadata = { title: 'Confirm your email', referrer: 'no-referrer' };

/** Opened from the verification email: /verify-email?token=… */
export default async function VerifyEmailPage({ searchParams }: PageProps<'/verify-email'>) {
  const { token } = await searchParams;
  // Signed in on this device → back to the dashboard; otherwise (e.g. opened on a phone) → sign in
  const user = await getOptionalSession();
  return (
    <AuthWrapper panel={SIGN_IN_PANEL} align="center">
      <VerifyEmail
        token={typeof token === 'string' ? token : undefined}
        home={user ? `/${user.role}` : '/sign-in'}
      />
    </AuthWrapper>
  );
}
