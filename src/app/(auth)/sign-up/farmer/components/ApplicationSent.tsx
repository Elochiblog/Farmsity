'use client';

import { ArrowRight, Check, CalendarDays, Phone } from 'lucide-react';
import AppButton from '@/components/AppButton';
import { DEMO_USER_ID } from '@/lib/auth/demoAccounts';
import { useProfileEdit } from '@/lib/profile/useProfileEdits';

const NEXT_STEPS = [
  { icon: Phone, text: 'A call from your field officer to book the visit' },
  { icon: CalendarDays, text: 'A farm visit: soil, water, harvest and storage checks' },
  { icon: Check, text: 'Once verified, you start receiving order requests' },
] as const;

/** After a farmer applies (they're signed in already): what happens next + Track my application. */
export default function ApplicationSent() {
  const firstName = useProfileEdit(DEMO_USER_ID.farmer)?.firstName;

  return (
    <div className="mt-4 flex animate-in flex-col items-center text-center duration-500 fade-in lg:mt-14">
      <span className="flex size-18 items-center justify-center rounded-full bg-primary text-white">
        <Check className="size-9" strokeWidth={2.5} aria-hidden />
      </span>
      <h1 className="h2-b mt-6 text-text">Application sent</h1>
      <p className="b1-r mt-3 max-w-xl text-ts sm:text-lg sm:leading-8">
        Thank you{firstName ? `, ${firstName}` : ''}. A Farmsity field officer will call you within
        3 working days to book a farm visit.
      </p>

      <section className="mt-6 w-full rounded-card border bg-white p-5 text-left sm:p-6">
        <h2 className="b1-b text-text sm:text-lg">What happens next</h2>
        <ul className="mt-4 space-y-4">
          {NEXT_STEPS.map(({ icon: Icon, text }) => (
            <li key={text} className="b2-r flex items-start gap-3 text-text sm:text-base">
              <Icon className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
              {text}
            </li>
          ))}
        </ul>
      </section>

      <AppButton
        href="/farmer"
        variant="outline"
        size="lg"
        fullWidth
        endIcon={<ArrowRight />}
        className="mt-5 h-13 rounded-xl border-primary text-base sm:text-lg"
      >
        Track my application
      </AppButton>
    </div>
  );
}
