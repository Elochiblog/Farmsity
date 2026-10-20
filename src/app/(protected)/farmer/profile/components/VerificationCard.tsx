'use client';

import { ArrowUpRight, CircleCheck, CircleDashed } from 'lucide-react';
import AppButton from '@/components/AppButton';
import { siteConfig } from '@/lib/config/site.config';
import { useFarmerVerified } from '@/lib/farmer/useFarmerVerified';
import { cn } from '@/lib/utils';

const VERIFIED = [
  'Field visit completed',
  'Quality charter signed',
  'Harvest logging active',
  'No quality flags in 12 months',
];
const PENDING = [
  { label: 'Application submitted', done: true },
  { label: 'Farm visit · within 3 working days', done: false },
  { label: 'Quality check', done: false },
  { label: 'Your farm goes live for buyers', done: false },
];

/** Verified checklist + public profile link, or the steps left for a new farmer. */
export default function VerificationCard({
  userId,
  fallback,
  publicHref,
}: {
  userId: string;
  fallback: boolean;
  publicHref: string;
}) {
  const verified = useFarmerVerified(userId, fallback);
  const steps = verified ? VERIFIED.map((label) => ({ label, done: true })) : PENDING;

  return (
    <section
      aria-labelledby="verification"
      className={cn(
        'rounded-card border p-5 sm:p-6',
        verified ? 'border-primary/20 bg-primary-light' : 'border-gold/30 bg-gold/10',
      )}
    >
      <h2 id="verification" className={cn('b1-b', verified ? 'text-primary' : 'text-gold-dark')}>
        {verified ? siteConfig.verifiedLabel : 'Verification in progress'}
      </h2>
      {!verified && (
        <p className="f1-r mt-1 text-ts">Our field team will call you to arrange the visit.</p>
      )}
      <ul className="mt-4 space-y-3">
        {steps.map((s) => (
          <li
            key={s.label}
            className={cn('b2-m flex items-center gap-2.5', s.done ? 'text-primary' : 'text-ts')}
          >
            {s.done ? (
              <CircleCheck className="size-5 shrink-0 fill-primary text-white" aria-hidden />
            ) : (
              <CircleDashed className="size-5 shrink-0" aria-hidden />
            )}
            {s.label}
            <span className="sr-only">{s.done ? ' (done)' : ' (to do)'}</span>
          </li>
        ))}
      </ul>
      {verified && (
        <AppButton
          variant="outline"
          size="sm"
          href={publicHref}
          endIcon={<ArrowUpRight />}
          className="mt-5"
        >
          View public profile
        </AppButton>
      )}
    </section>
  );
}
