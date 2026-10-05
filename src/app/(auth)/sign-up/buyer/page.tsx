import type { Metadata } from 'next';
import { Home, Store } from 'lucide-react';
import AppChoiceCard from '@/components/AppChoiceCard';
import AuthWrapper from '@/components/AuthWrapper';
import PhoneForm from '@/app/(auth)/components/PhoneForm';

export const metadata: Metadata = { title: 'Order fresh produce' };

/** ONE sign-up for households and vendors — account type is a selector inside the flow. */
export default async function BuyerSignUpPage({ searchParams }: PageProps<'/sign-up/buyer'>) {
  const { type } = await searchParams;
  const accountType = type === 'vendor' ? 'vendor' : 'household';
  return (
    <AuthWrapper
      title="Fresh produce, straight to your door."
      description="One sign-up for households and food businesses."
      points={[
        'Verified farmers on every order',
        'Standing orders & bulk pricing for businesses',
        'First 3 orders free on any business plan',
      ]}
      eyebrow="Step 1 of 3"
      formTitle="Create your account"
      footerText="Already have an account?"
      footerLink={{ label: 'Sign in', href: '/sign-in' }}
    >
      <fieldset className="space-y-3">
        <legend className="b2-b mb-3">Account type</legend>
        <AppChoiceCard
          href="?type=household"
          icon={Home}
          title="Household"
          description="Fresh produce for your home"
          selected={accountType === 'household'}
        />
        <AppChoiceCard
          href="?type=vendor"
          icon={Store}
          title="Food business"
          description="Caterers, restaurants & food trucks"
          selected={accountType === 'vendor'}
        />
      </fieldset>
      <div className="mt-6">
        <PhoneForm flow="signup" next="/buyer" />
      </div>
    </AuthWrapper>
  );
}
