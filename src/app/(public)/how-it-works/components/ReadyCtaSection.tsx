import { ArrowRight } from 'lucide-react';
import AppButton from '@/components/AppButton';
import { heroStats } from '@/app/(public)/data/landing.data';
import { siteConfig } from '@/lib/config/site.config';

/** Closing CTA — green band with sign-up + farmers buttons. */
export default function ReadyCtaSection() {
  return (
    <section className="bg-primary text-white">
      <div className="container-site flex flex-col items-center py-16 text-center lg:py-20">
        <h2 className="h2-b text-balance">Ready for fresh?</h2>
        <p className="b1-r mt-4 max-w-lg text-pretty text-white/75">
          Join {heroStats[0].value} households who have made the switch to farm-direct produce.
          Starting in {siteConfig.launchCity}, growing across Nigeria.
        </p>
        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <AppButton variant="gold" size="lg" href="/get-started" endIcon={<ArrowRight />}>
            Get Started
          </AppButton>
          <AppButton
            variant="inverse"
            size="lg"
            href="/farmers"
            className="border-transparent bg-white/15 hover:bg-white/25"
          >
            Meet Our Farmers
          </AppButton>
        </div>
      </div>
    </section>
  );
}
