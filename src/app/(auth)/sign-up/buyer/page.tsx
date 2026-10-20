import type { Metadata } from 'next';
import { Store } from 'lucide-react';
import AuthWrapper, { type AuthWrapperProps } from '@/components/AuthWrapper';
import type { AccountType } from '@/types/auth.types';
import BuyerSignup from './components/BuyerSignup';

const STEPS: Record<AccountType, readonly { title: string; subtitle: string }[]> = {
  household: [
    { title: 'Create your account', subtitle: 'One sign-up for households and food businesses.' },
    { title: 'Your delivery details', subtitle: 'Where should we bring your fresh produce?' },
  ],
  business: [
    { title: 'Business details', subtitle: 'Tell us about your business.' },
    { title: 'Procurement needs', subtitle: 'Helps us plan supply and suggest the right plan.' },
    { title: 'Choose your plan', subtitle: 'First 3 orders free on any plan. Change anytime.' },
  ],
};

const PANEL: Record<
  AccountType,
  Pick<AuthWrapperProps, 'title' | 'description' | 'points' | 'badge'>
> = {
  household: {
    title: 'Farm-fresh food, at your door.',
    description:
      'Join 3,800+ households and businesses eating directly from verified Nigerian smallholder farmers.',
    points: [
      'Verified farmers behind every item',
      'Harvest-to-door the same morning',
      'AI meal planner included',
      'Quality guaranteed or replaced',
    ],
  },
  business: {
    title: 'Your business runs on reliable supply.',
    description:
      'Caterers, restaurants, vendors and food businesses get direct access to farm-verified produce, with the reliability you need.',
    points: [
      'Standing orders: guaranteed weekly supply',
      'Bulk pricing on all categories',
      'Dedicated account manager',
      'Priority 5am delivery slot',
      'Net-30 invoicing on Premium',
      'First 3 orders free on any plan',
    ],
    badge: { label: 'Business account', icon: Store },
  },
};

function parse(sp: Record<string, string | string[] | undefined>) {
  const type: AccountType = sp.type === 'business' ? 'business' : 'household';
  const steps = STEPS[type];
  const n = Number(sp.step);
  const step = Number.isInteger(n) && n >= 1 && n <= steps.length ? n : 1;
  return { type, step, ...steps[step - 1], total: steps.length };
}

export async function generateMetadata({
  searchParams,
}: PageProps<'/sign-up/buyer'>): Promise<Metadata> {
  return { title: parse(await searchParams).title };
}

/** ONE sign-up for households and businesses: account type is a toggle on step 1. */
export default async function BuyerSignUpPage({ searchParams }: PageProps<'/sign-up/buyer'>) {
  const { type, step, title, subtitle, total } = parse(await searchParams);
  const { badge, ...panel } = PANEL[type];

  return (
    <AuthWrapper
      {...panel}
      badge={step > 1 ? badge : undefined}
      formTitle={title}
      formSubtitle={subtitle}
      step={{ current: step, total }}
      backLink={{ label: 'Back to path selection', href: '/get-started' }}
      footerText={step === 1 ? 'Already have an account?' : undefined}
      footerLink={{ label: 'Sign in', href: '/sign-in' }}
    >
      <BuyerSignup step={step} type={type} />
    </AuthWrapper>
  );
}
