import { ArrowRight, Sprout } from 'lucide-react';
import AppButton from '@/components/AppButton';
import { joinHref } from '@/lib/config/site.config';

/** Closing band for farmers who want to join. */
export default function JoinFarmersBand() {
  return (
    <section className="bg-primary text-white">
      <div className="container-site flex flex-col items-center gap-6 py-14 text-center md:flex-row md:justify-between md:text-left lg:py-16">
        <div className="flex flex-col items-center gap-4 md:flex-row md:items-center">
          <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
            <Sprout className="size-6" aria-hidden />
          </span>
          <div>
            <h2 className="h5-b text-white">Are you a farmer?</h2>
            <p className="b2-r mt-1 max-w-md text-white/85">
              Sell to Lagos restaurants every week. Our team visits your farm first, at no cost to
              you.
            </p>
          </div>
        </div>
        <AppButton
          variant="gold"
          href={joinHref('farmer')}
          size="lg"
          endIcon={<ArrowRight />}
          className="shrink-0"
        >
          Join as a farmer
        </AppButton>
      </div>
    </section>
  );
}
