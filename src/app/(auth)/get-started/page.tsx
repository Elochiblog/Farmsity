import type { Metadata } from 'next';
import { Leaf, Sprout } from 'lucide-react';
import AppChoiceCard from '@/components/AppChoiceCard';
import AuthWrapper from '@/components/AuthWrapper';

export const metadata: Metadata = { title: 'Get started' };

export default function GetStartedPage() {
  return (
    <AuthWrapper
      title="Nigeria's food chain, reimagined."
      description="Starting in Lagos, on a mission to transform how food moves from farm to table across Nigeria."
      points={[
        'Order fresh produce — for households and businesses',
        'Join as a farmer — sell faster, earn fairly',
        'Full traceability from farm to doorstep',
        'No middlemen, no waste, no compromise',
      ]}
      formTitle="How will you use Farmsity?"
      formSubtitle="Choose your path to get started."
      footerText="Already have an account?"
      footerLink={{ label: 'Sign in', href: '/sign-in' }}
    >
      <div className="space-y-3">
        <AppChoiceCard
          href="/sign-up/buyer"
          icon={Leaf}
          title="Order Fresh Produce"
          description="For households and food businesses — one sign-up, choose your account type inside"
        />
        <AppChoiceCard
          href="/sign-up/farmer"
          icon={Sprout}
          title="Join as a Farmer"
          description="Sell your harvest directly to buyers across Nigeria. Get paid fairly and on time."
        />
      </div>
    </AuthWrapper>
  );
}
