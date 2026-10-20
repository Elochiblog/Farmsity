import type { Metadata } from 'next';
import { Sprout } from 'lucide-react';
import AuthWrapper from '@/components/AuthWrapper';
import FarmerSignup from './components/FarmerSignup';

const STEPS = [
  { title: 'About you', subtitle: 'Takes about 3 minutes. Have your bank details ready.' },
  { title: 'Your farm', subtitle: 'Tell buyers what you grow.' },
  { title: 'Verification', subtitle: 'Where should we pay you?' },
] as const;

const stepFrom = (v: string | string[] | undefined) => (v === '3' ? 3 : v === '2' ? 2 : 1);

export async function generateMetadata({
  searchParams,
}: PageProps<'/sign-up/farmer'>): Promise<Metadata> {
  return { title: `${STEPS[stepFrom((await searchParams).step) - 1].title} · Farmer registration` };
}

export default async function FarmerSignUpPage({ searchParams }: PageProps<'/sign-up/farmer'>) {
  const step = stepFrom((await searchParams).step);
  const { title, subtitle } = STEPS[step - 1];

  return (
    <AuthWrapper
      title="Sell your harvest. Get paid fairly."
      description="Join Nigeria's fastest-growing farm-direct marketplace. Starting in Lagos, rolling out city by city."
      points={[
        'No middleman cut: sell at a fair market price',
        'Escrow-backed payments, direct to your bank',
        'Sell your full harvest, nothing goes to waste',
        'Simple phone app to track orders and earnings',
      ]}
      badge={{ label: 'Farmer registration', icon: Sprout }}
      formTitle={title}
      formSubtitle={subtitle}
      step={{ current: step, total: STEPS.length }}
      backLink={{ label: 'Back to path selection', href: '/get-started' }}
      footerText={step === 1 ? 'Already registered?' : undefined}
      footerLink={{ label: 'Sign in', href: '/sign-in?next=/farmer' }}
    >
      <FarmerSignup step={step} />
    </AuthWrapper>
  );
}
