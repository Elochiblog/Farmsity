import { ArrowRight, Leaf } from 'lucide-react';
import AppButton from '@/components/AppButton';
import { joinHref, siteConfig } from '@/lib/config/site.config';

/** Closing banner, in farm-green */
export default function MissionCtaSection() {
  return (
    <section className="bg-primary text-white">
      <div className="container-site flex flex-col items-center py-16 text-center lg:py-20">
        <Leaf className="size-6 text-white/70" aria-hidden />
        <h2 className="h2-b mt-4 text-balance">Come along from the start</h2>
        <p className="b1-r mt-4 max-w-md text-pretty text-white/80">
          Whether you run a kitchen or a farm, there&apos;s a place for you on {siteConfig.name}.
        </p>
        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <AppButton variant="gold" size="lg" href={joinHref()} endIcon={<ArrowRight />}>
            Join the waitlist
          </AppButton>
          <AppButton
            variant="inverse"
            size="lg"
            href={joinHref('farmer')}
            className="border-transparent bg-white/10 hover:bg-white/20"
          >
            Join as a farmer
          </AppButton>
        </div>
      </div>
    </section>
  );
}
