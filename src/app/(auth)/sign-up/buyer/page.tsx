import type { Metadata } from 'next';
import AuthWrapper from '@/components/AuthWrapper';
import BuyerSignup from './components/BuyerSignup';
import { buyerStepMeta, buyerStepUrl, parseBuyerStep } from './steps';

export async function generateMetadata({
  searchParams,
}: PageProps<'/sign-up/buyer'>): Promise<Metadata> {
  const { step, type } = parseBuyerStep(await searchParams);
  return { title: buyerStepMeta(step, type).title };
}

/** ONE sign-up for homes and food businesses: the account type is chosen on step 2. */
export default async function BuyerSignUpPage({ searchParams }: PageProps<'/sign-up/buyer'>) {
  const { step, type } = parseBuyerStep(await searchParams);
  const { eyebrow, title, subtitle, panel, back } = buyerStepMeta(step, type);

  return (
    <AuthWrapper
      panel={panel}
      nav={{
        title: 'Create your account',
        backHref: back === 'start' ? '/get-started' : buyerStepUrl(back, type),
      }}
      eyebrow={eyebrow}
      title={title}
      subtitle={subtitle}
      footerText={step === 'account' ? 'Already have an account?' : undefined}
      footerLink={{ label: 'Sign in', href: '/sign-in' }}
    >
      <BuyerSignup step={step} type={type} />
    </AuthWrapper>
  );
}
