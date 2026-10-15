import { ArrowRight, Sprout } from 'lucide-react';
import AppButton from '@/components/AppButton';
import SectionWrapper from '@/components/SectionWrapper';
import { cn } from '@/lib/utils';
import { ctaCards } from '../data/landing.data';

const TONES = {
  cream: {
    card: 'bg-cream',
    pill: 'bg-primary-light text-primary',
    title: 'text-text',
    body: 'text-ts',
    button: 'primary',
  },
  soil: {
    card: 'bg-soil',
    pill: 'bg-gold-light text-gold ring-1 ring-gold/30',
    title: 'text-white',
    body: 'text-white/65',
    button: 'gold',
  },
  green: {
    card: 'border border-primary/20 bg-primary-light',
    pill: 'px-0 text-primary',
    title: 'text-text',
    body: 'text-ts',
    button: 'secondary',
  },
} as const;

/** Closing call-to-action — one card per audience. */
export default function CtaSection() {
  return (
    <SectionWrapper spacing="md">
      <div className="mx-auto grid max-w-xl gap-5 lg:max-w-none lg:grid-cols-3 lg:gap-6">
        {ctaCards.map((c) => {
          const tone = TONES[c.tone];
          return (
            <article
              key={c.eyebrow}
              className={cn('flex flex-col rounded-card p-7 sm:p-9 lg:p-10', tone.card)}
            >
              <span
                className={cn(
                  'f1-m inline-flex items-center gap-1.5 self-start rounded-full px-2.5 py-1 tracking-wide uppercase',
                  tone.pill,
                )}
              >
                {c.tone === 'green' && <Sprout className="size-3.5" aria-hidden />}
                {c.eyebrow}
              </span>
              <h3 className={cn('h5-b mt-4 text-balance', tone.title)}>{c.title}</h3>
              <p className={cn('b1-r mt-3 mb-7 flex-1', tone.body)}>{c.description}</p>
              <AppButton
                variant={tone.button}
                href={c.cta.href}
                endIcon={<ArrowRight />}
                className="self-start"
              >
                {c.cta.label}
              </AppButton>
            </article>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
