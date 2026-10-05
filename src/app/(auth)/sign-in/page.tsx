import type { Metadata } from 'next';
import AuthWrapper from '@/components/AuthWrapper';
import PhoneForm from '@/app/(auth)/components/PhoneForm';

export const metadata: Metadata = { title: 'Sign in' };

export default function SignInPage() {
  return (
    <AuthWrapper
      title="Welcome back."
      description="Sign in with your phone number. We'll text you a one-time code."
      formTitle="Sign in"
      formSubtitle="Enter the number you registered with."
      footerText="New to Farmsity?"
      footerLink={{ label: 'Get started', href: '/get-started' }}
    >
      <PhoneForm flow="signin" next="/buyer" submitLabel="Send code" />
    </AuthWrapper>
  );
}
