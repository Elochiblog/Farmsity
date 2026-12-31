import type { Metadata } from 'next';
import AboutHero from './components/AboutHero';
import MissionCtaSection from './components/MissionCtaSection';
import MissionSection from './components/MissionSection';
import StartingSection from './components/StartingSection';
import TeamSection from './components/TeamSection';

export const metadata: Metadata = {
  title: 'About Farmsity',
  description:
    'Built in Lagos, for the people who feed it. Farmsity will connect Lagos kitchens with the farms that grow their food, with the farm named on every order.',
};

/** About: composed from section components in ./components. */
export default function Page() {
  return (
    <>
      <AboutHero />
      <MissionSection />
      <TeamSection />
      <StartingSection />
      <MissionCtaSection />
    </>
  );
}
