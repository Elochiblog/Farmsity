import type { Metadata } from 'next';
import HowItWorksHero from './components/HowItWorksHero';
import JourneySection from './components/JourneySection';
import PromisesSection from './components/PromisesSection';
import ReadyCtaSection from './components/ReadyCtaSection';

export const metadata: Metadata = {
  title: 'How It Works',
  description:
    'From verified farm to your door in four steps — farmer verification, ordering, pick-to-order harvest and 2-hour doorstep delivery.',
};

/** How It Works — composed from section components in ./components. */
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
