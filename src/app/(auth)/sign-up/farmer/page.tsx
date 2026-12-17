import type { Metadata } from 'next';
import AuthWrapper from '@/components/AuthWrapper';
import { getOptionalSession } from '@/lib/auth/session';
import FarmerSignup from './components/FarmerSignup';
import { farmerStepMeta, farmerStepUrl, parseFarmerStep } from './steps';

export async function generateMetadata({
  searchParams,
}: PageProps<'/sign-up/farmer'>): Promise<Metadata> {
  const step = parseFarmerStep(await searchParams);
  return { title: step === 'done' ? 'Application sent' : 'Join as a farmer' };
}

export default async function FarmerSignUpPage({ searchParams }: PageProps<'/sign-up/farmer'>) {
  const step = parseFarmerStep(await searchParams);
  const { eyebrow, title, subtitle, panel, back } = farmerStepMeta(step);
  // "Application sent" thanks the farmer by name (they're signed in by then)
  const user = step === 'done' ? await getOptionalSession() : null;

  return (
    <AuthWrapper
      panel={panel}
      // The success screen has no way back into the form
      nav={
        step === 'done'
          ? undefined
          : {
              title: 'Join as a farmer',
              backHref: back === 'start' ? '/get-started' : farmerStepUrl(back),
            }
      }
      eyebrow={eyebrow}
      title={title}
      subtitle={subtitle}
      footerText={step === 'account' ? 'Already registered?' : undefined}
      footerLink={{ label: 'Sign in', href: '/sign-in?next=/farmer' }}
    >
      <FarmerSignup step={step} firstName={user?.firstName} />
    </AuthWrapper>
  );
}
