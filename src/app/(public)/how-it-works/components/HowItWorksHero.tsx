import { ArrowRight } from 'lucide-react';
import AppButton from '@/components/AppButton';
import { joinHref } from '@/lib/config/site.config';
import { hero } from '../data/how-it-works.data';

export default function HowItWorksHero() {
  return (
    <section className="bg-primary text-white">
      <div className="container-site flex flex-col items-center py-16 text-center sm:py-20 lg:py-28">
        <h1 className="h1-b max-w-3xl text-balance">{hero.title}</h1>
        <p className="b1-r mt-5 max-w-xl text-pretty text-white/85">{hero.body}</p>
        <AppButton
          variant="gold"
          size="lg"
          href={joinHref()}
          endIcon={<ArrowRight />}
          className="mt-8"
        >
          Join the waitlist
        </AppButton>
      </div>
    </section>
  );
}
