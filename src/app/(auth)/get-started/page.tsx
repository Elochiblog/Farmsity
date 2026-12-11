import type { Metadata } from 'next';
import { Sprout, Store } from 'lucide-react';
import AppChoiceCard from '@/components/AppChoiceCard';
import AuthWrapper from '@/components/AuthWrapper';
import { siteConfig } from '@/lib/config/site.config';

export const metadata: Metadata = { title: 'Get started' };

export default function GetStartedPage() {
  return (
    <AuthWrapper
      panel={{
        title: 'Weekly fresh produce for your kitchen, from verified farms.',
        points: [
          'Set your staples once; every order pre-fills',
          'Every crate weighed before delivery',
          'Prices fixed Monday to Sunday',
        ],
      }}
      align="center"
      title={`How will you use ${siteConfig.name}?`}
      subtitle="One phone number, one account. Choose a path to start."
      footerText="Already have an account?"
      footerLink={{ label: 'Sign in', href: '/sign-in' }}
    >
      <div className="space-y-4">
        <AppChoiceCard
          href="/sign-up/buyer"
          icon={Store}
          highlight
          title="Order fresh produce"
          description="For restaurants, caterers, food vendors and homes. Deliveries on Wednesday and Saturday."
        />
        <AppChoiceCard
          href="/sign-up/farmer"
          icon={Sprout}
          title="Join as a farmer"
          description={`Sell your harvest to ${siteConfig.launchCity} kitchens. Bring it to a nearby cluster point; you are paid within 24 hours of delivery.`}
        />
      </div>
    </AuthWrapper>
  );
}
