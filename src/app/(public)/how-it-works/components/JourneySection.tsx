import Image from 'next/image';
import { Clock, MapPin, Truck } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';
import { cn } from '@/lib/utils';
import { journeySteps } from '../data/how-it-works.data';

/** Brand rules: green dominant, gold accent, no purple — step 02 uses info blue. */
const TONES = {
  green: { number: 'text-primary/15', tile: 'bg-primary-light text-primary' },
  blue: { number: 'text-info/15', tile: 'bg-info-light text-info' },
  gold: { number: 'text-gold/20', tile: 'bg-gold-light text-gold-dark' },
} as const;

/** "The journey of your food" — four alternating image/text rows. */
export default function JourneySection() {
  return (
    <SectionWrapper displayType="center" subheader="The journey of your food">
      <ol className="flex flex-col gap-14 sm:gap-16 lg:gap-24">
        {journeySteps.map((step, i) => {
          const tone = TONES[step.tone];
          const Icon = step.icon;
          const reversed = i % 2 === 1;
          return (
            <li
              key={step.title}
              className="grid items-center gap-7 md:grid-cols-2 md:gap-10 lg:gap-16"
            >
              <div
                className={cn(
                  'relative aspect-[4/3] overflow-hidden rounded-card bg-primary-light shadow-sm',
                  reversed ? 'md:order-1' : 'md:order-2',
                )}
              >
                {step.photo ? (
                  <Image
                    src={step.photo.src}
                    alt={step.photo.alt}
                    fill
                    sizes="(min-width: 1280px) 560px, (min-width: 768px) 45vw, 100vw"
                    style={{ objectPosition: step.photo.position }}
                    className="object-cover"
                  />
                ) : (
                  <DeliveryPanel />
                )}
              </div>

              <div className={cn(reversed ? 'md:order-2' : 'md:order-1')}>
                <span
                  aria-hidden
                  className={cn('num block text-6xl leading-none font-extrabold', tone.number)}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span
                  className={cn(
                    'mt-4 inline-flex size-11 items-center justify-center rounded-xl [&_svg]:size-5',
                    tone.tile,
                  )}
                >
                  <Icon aria-hidden />
                </span>
                <h3 className="h4-b mt-5 text-text">
                  <span className="sr-only">Step {i + 1}: </span>
                  {step.title}
                </h3>
                <p className="b1-r mt-3 max-w-lg text-pretty text-ts">{step.body}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </SectionWrapper>
  );
}

/** Stand-in for step 04 until a real delivery photo is supplied. */
function DeliveryPanel() {
  return (
    <div className="relative flex size-full flex-col items-center justify-center gap-5 overflow-hidden bg-gradient-to-br from-gold-light via-cream to-primary-light p-6 text-center">
      <div
        aria-hidden
        className="absolute inset-x-8 top-1/2 border-t-2 border-dashed border-gold/30"
      />
      <span className="relative inline-flex size-20 items-center justify-center rounded-full bg-white text-gold-dark shadow-md sm:size-24">
        <Truck className="size-9 sm:size-11" aria-hidden />
      </span>
      <div className="relative flex flex-wrap justify-center gap-2">
        <span className="f1-m inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-text shadow-xs">
          <Clock className="size-3.5 text-gold" aria-hidden />
          2-hour delivery window
        </span>
        <span className="f1-m inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-text shadow-xs">
          <MapPin className="size-3.5 text-primary" aria-hidden />
          Live tracking
        </span>
      </div>
    </div>
  );
}
