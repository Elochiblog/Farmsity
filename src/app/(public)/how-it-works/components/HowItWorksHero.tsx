import { ArrowRight } from 'lucide-react';
import AppButton from '@/components/AppButton';
import { siteConfig } from '@/lib/config/site.config';

export default function HowItWorksHero() {
  return (
    <section className="bg-primary text-white">
      <div className="container-site flex flex-col items-center py-16 text-center sm:py-20 lg:py-28">
        <h1 className="h1-b max-w-3xl text-balance">The freshest route from farm to your table</h1>
        <p className="b1-r mt-5 max-w-xl text-pretty text-white/75">
          No wholesale markets. No cold-chain delays. Starting in {siteConfig.launchCity} and
          rolling out across Nigeria, {siteConfig.name} is a direct connection between verified
          smallholder farmers and the people who eat their food.
        </p>
        <AppButton
          variant="gold"
          size="lg"
          href="/buyer/browse"
          endIcon={<ArrowRight />}
          className="mt-8"
        >
          Browse Fresh Produce
        </AppButton>
      </div>
    </section>
  );
}
