import Link from 'next/link';
import AppButton from '@/components/AppButton';
import SectionWrapper from '@/components/SectionWrapper';
import { cn } from '@/lib/utils';
import { foundingOffers } from '../data/landing.data';

/** Founding 100 — early fee-free offer for the first restaurants and farmers. */
export default function FoundingSection() {
  return (
    <SectionWrapper background="page" spacing="md">
      <div className="rounded-app-radius bg-gold-light px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
        <p className="eyebrow text-text">Founding 100</p>
        <h2 className="h3-b mt-3 text-balance text-text">Join early, pay less while we grow</h2>

        <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:mt-8 lg:gap-5">
          {foundingOffers.map((o) => (
            <li key={o.title} className="flex flex-col rounded-card bg-surface p-5 sm:p-6">
              <h3 className="h6-m text-text">{o.title}</h3>
              <p className="b2-r mt-2 mb-5 flex-1 text-ts">{o.body}</p>
              <AppButton
                variant={o.variant}
                href={o.cta.href}
                className={cn(
                  'w-full whitespace-normal sm:w-auto sm:self-start',
                  o.variant === 'outline' && 'border-primary',
                )}
              >
                {o.cta.label}
              </AppButton>
            </li>
          ))}
        </ul>

        <p className="f1-r mt-6 text-text">
          <Link href="/terms" className="underline-offset-2 hover:underline">
            Terms and conditions apply.
          </Link>
        </p>
      </div>
    </SectionWrapper>
  );
}
