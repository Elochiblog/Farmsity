import { ArrowRight } from 'lucide-react';
import AppButton from '@/components/AppButton';
import { joinHref } from '@/lib/config/site.config';
import { closing } from '../data/how-it-works.data';

/** Closing banner: farm-green, one button to the waitlist. */
export default function ReadyCtaSection() {
  return (
    <section className="bg-primary text-white">
      <div className="container-site flex flex-col items-center py-16 text-center lg:py-20">
        <h2 className="h2-b text-balance">{closing.title}</h2>
        <p className="b1-r mt-4 max-w-lg text-pretty text-white/85">{closing.body}</p>
        <AppButton
          variant="gold"
          size="lg"
          href={joinHref()}
          endIcon={<ArrowRight />}
          className="mt-8 w-full sm:w-auto"
        >
          Join the waitlist
        </AppButton>
      </div>
    </section>
  );
}
