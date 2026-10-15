import type { Metadata } from 'next';
import AboutHero from './components/AboutHero';
import MissionCtaSection from './components/MissionCtaSection';
import MissionSection from './components/MissionSection';
import TeamSection from './components/TeamSection';

export const metadata: Metadata = {
  title: 'About Farmsity',
  description:
    'Founded in Lagos in 2024, Farmsity connects verified smallholder farmers directly to households and food businesses — building a fairer food value chain for all of Nigeria.',
};

/** About — composed from section components in ./components. */
export default function Page() {
  return (
    <>
      <AboutHero />
      <MissionSection />
      <TeamSection />
      <MissionCtaSection />
    </>
  );
}
