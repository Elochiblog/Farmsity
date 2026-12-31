import type { Metadata } from 'next';
import TraceabilitySection from '@/app/(public)/components/TraceabilitySection';
import { siteConfig } from '@/lib/config/site.config';
import AudienceSection from './components/AudienceSection';
import FaqSection from './components/FaqSection';
import FinalCtaSection from './components/FinalCtaSection';
import FoundingSection from './components/FoundingSection';
import StepsSection from './components/StepsSection';
import WaitlistHero from './components/WaitlistHero';
import { hero } from './data/waitlist.data';

const title = `Join the ${siteConfig.name} waitlist`;
const description = `Vegetables, tubers, poultry, eggs and fish from farms you know by name. Starting with ${siteConfig.launchCity} restaurants: join the waitlist to be first in line.`;

/**
 * Shared on social media: the card is ./opengraph-image.png (and the identical twitter-image.png),
 * 1200×630, with alt text in the .alt.txt files. They're plain files, not generated on request,
 * because Cloudflare Workers can't read the fonts from disk.
 */
export const metadata: Metadata = {
  title: { absolute: `${title} · ${hero.title}` },
  description,
  alternates: { canonical: '/waitlist' },
  openGraph: { title, description, url: '/waitlist', type: 'website' },
  twitter: { card: 'summary_large_image', site: '@farmsity', title, description },
};

/**
 * Pre-launch waitlist page, built for social campaigns. Links can carry:
 *   ?utm_source=instagram&utm_medium=social&utm_campaign=prelaunch  (saved with each sign-up)
 *   ?as=household|business|farmer                                   (preselects who's joining)
 *   ?ref=<code>                                                      (a friend's share link)
 */
export default function WaitlistPage() {
  return (
    <>
      <WaitlistHero />
      <AudienceSection />
      <StepsSection />
      <TraceabilitySection />
      <FoundingSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
