import { ArrowRight, CircleCheck } from 'lucide-react';
import AppButton from '@/components/AppButton';
import SectionWrapper from '@/components/SectionWrapper';
import { cn } from '@/lib/utils';
import { audienceColumns } from '../data/landing.data';

/** Per-audience accent. Brand rules: green dominant, gold accent, no purple — vendors use gold. */
const TONES = {
  green: {
    card: 'border-primary/20 hover:border-primary/40',
    tint: 'bg-primary-light text-primary',
    check: 'text-primary',
    button: 'secondary',
  },
  blue: {
    card: 'border-info/20 hover:border-info/40',
    tint: 'bg-info-light text-info',
    check: 'text-info',
    button: 'primary',
  },
  gold: {
    card: 'border-gold/25 hover:border-gold/50',
    tint: 'bg-gold-light text-gold-dark',
    check: 'text-gold',
    button: 'gold',
  },
} as const;

/** Three equal columns — farmers, consumers, vendors (correction brief §1). */
export default function WhyFarmsitySection() {
  return (
    <SectionWrapper
      background="cream"
      displayType="center"
      header="Why Farmsity"
      subheader="Built for everyone in the food chain"
      description="Farmsity serves three groups equally — farmers who grow, food businesses that cook, and households who eat. Starting in Lagos, on a mission to transform Nigeria's food value chain."
    >
      <div className="mx-auto grid max-w-md gap-5 md:max-w-none md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {audienceColumns.map((col) => {
          const tone = TONES[col.tone];
          const Icon = col.icon;
          return (
            <article
              key={col.eyebrow}
              className={cn(
                'flex flex-col rounded-card border bg-white p-6 shadow-xs transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-0.5 hover:shadow-md sm:p-7',
                tone.card,
              )}
            >
              <span
                className={cn(
                  'inline-flex size-12 items-center justify-center rounded-xl [&_svg]:size-5',
                  tone.tint,
                )}
              >
                <Icon aria-hidden />
              </span>

              <span
                className={cn(
                  'f1-m mt-5 inline-flex self-start rounded-full px-2.5 py-1 tracking-wide uppercase',
                  tone.tint,
                )}
              >
                {col.eyebrow}
              </span>
              <h3 className="h6-b mt-3 text-text">{col.title}</h3>

              <ul className="mt-4 mb-6 flex-1 space-y-3">
                {col.points.map((p) => (
                  <li key={p} className="b2-r flex gap-2.5 text-ts">
                    <CircleCheck className={cn('mt-0.5 size-4 shrink-0', tone.check)} aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>

              <AppButton
                variant={tone.button}
                href={col.cta.href}
                endIcon={<ArrowRight />}
                className="self-start"
              >
                {col.cta.label}
              </AppButton>
            </article>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
