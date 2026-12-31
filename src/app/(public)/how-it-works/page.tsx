import type { Metadata } from 'next';
import HowItWorksHero from './components/HowItWorksHero';
import JourneySection from './components/JourneySection';
import PromisesSection from './components/PromisesSection';
import ReadyCtaSection from './components/ReadyCtaSection';

export const metadata: Metadata = {
  title: 'How it works',
  description:
    'How Farmsity will work: we visit every farm, you order by the cut-off, farms harvest to order, and your order arrives on Wednesday or Saturday morning.',
};

/** How it works: composed from section components in ./components. */
export default function Page() {
  return (
    <>
      <HowItWorksHero />
      <JourneySection />
      <PromisesSection />
      <ReadyCtaSection />
    </>
  );
}
