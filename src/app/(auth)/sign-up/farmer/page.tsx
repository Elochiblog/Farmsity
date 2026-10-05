import type { Metadata } from 'next';
import AuthWrapper from '@/components/AuthWrapper';
import PhoneForm from '@/app/(auth)/components/PhoneForm';

export const metadata: Metadata = { title: 'Join as a farmer' };

export default function FarmerSignUpPage() {
  return (
    <AuthWrapper
      title="Sell your harvest faster. Get paid fairly."
      description="Join Farmsity's network of verified farmers."
      points={[
        'No middleman cut — transparent pricing',
        'Escrow-backed payment to your bank',
        'Order alerts on WhatsApp',
      ]}
      eyebrow="Step 1 of 3"
      formTitle="Your phone number"
      footerText="Already have an account?"
      footerLink={{ label: 'Sign in', href: '/sign-in' }}
    >
      {/* Next steps (Phase 2): name, farm location (state/LGA), produce categories, farm details */}
      <PhoneForm flow="signup" next="/farmer" />
    </AuthWrapper>
  );
}
