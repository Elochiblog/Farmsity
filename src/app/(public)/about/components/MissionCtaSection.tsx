import { ArrowRight, Leaf } from 'lucide-react';
import AppButton from '@/components/AppButton';
import { siteConfig } from '@/lib/config/site.config';

export default function MissionCtaSection() {
  return (
    <section className="bg-soil text-white">
      <div className="container-site flex flex-col items-center py-16 text-center lg:py-20">
        <Leaf className="size-6 text-secondary" aria-hidden />
        <h2 className="h2-b mt-4 text-balance">Ready to be part of the mission?</h2>
        <p className="b1-r mt-4 max-w-md text-pretty text-white/60">
          Whether you&apos;re a household, a caterer, or a farmer — there&apos;s a place for you on{' '}
          {siteConfig.name}.
        </p>
        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <AppButton variant="gold" size="lg" href="/sign-up/buyer" endIcon={<ArrowRight />}>
            Order Fresh Produce
          </AppButton>
          <AppButton
            variant="inverse"
            size="lg"
            href="/sign-up/farmer"
            className="border-transparent bg-white/10 hover:bg-white/20"
          >
            Join as a Farmer
          </AppButton>
        </div>
      </div>
    </section>
  );
}
