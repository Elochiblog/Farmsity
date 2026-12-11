'use client';

import { Check, LockKeyhole } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppCard from '@/components/AppCard';
import AppNote from '@/components/AppNote';
import AppRadioChips from '@/components/AppRadioChips';
import { useToast } from '@/components/ToastProvider';
import { whatsappUrl } from '@/lib/config/site.config';
import { fieldOfficer } from '@/lib/data/mock.data';
import { useOwnApplication } from '@/lib/farmer/useFarmerVerified';
import { useProfileEdit, useProfileEdits } from '@/lib/profile/useProfileEdits';
import { cn } from '@/lib/utils';
import { FARMER_LANGUAGES } from '@/lib/validations/signup.schema';
import FarmerPageHeader from './FarmerPageHeader';

/** "2026-11-02" → "Mon 2 Nov" */
const shortDay = (iso: string) =>
  new Intl.DateTimeFormat('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  }).format(new Date(iso));

/** "Morning (8am – 12pm)" → "morning, 8am to 12pm" */
const windowLabel = (w: string) =>
  w.replace(
    /^(\w+) \((.+) – (.+)\)$/,
    (_, part: string, from: string, to: string) => `${part.toLowerCase()}, ${from} to ${to}`,
  );

type StepState = 'done' | 'current' | 'todo';

/**
 * A new farmer's progress from application to Farmsity Verified, read from Ops' onboarding
 * pipeline (the farm visit Ops books shows up here), plus who visits and the call language.
 */
export default function FarmerVerification({
  userId,
  name,
  location,
}: {
  userId: string;
  name: string;
  location: string;
}) {
  const edit = useProfileEdit(userId);
  const saveEdit = useProfileEdits((s) => s.saveEdit);
  const application = useOwnApplication(userId);
  const { showSuccess } = useToast();
  const visit = application?.visit;
  const farm = edit?.farm;
  const farmName = farm?.farmName || 'your farm';
  const officerFirst = fieldOfficer.name.split(' ')[0];

  const stage = application?.stage ?? (visit ? 'visit_booked' : 'applied');
  const visited = stage === 'visited' || stage === 'changes' || stage === 'approved';
  const steps: { title: string; detail: string; state: StepState }[] = [
    {
      title: 'Application received',
      detail: application ? shortDay(application.appliedAt) : 'Thank you for applying',
      state: 'done',
    },
    {
      title: 'Farm visit booked',
      detail: visit
        ? `${shortDay(visit.date)}, ${windowLabel(visit.window)}`
        : 'Your field officer will call within 3 working days to book it',
      state: visit ? 'done' : 'current',
    },
    {
      title: 'Farm visit and quality check',
      detail:
        stage === 'changes' && application?.changes
          ? `Changes needed: ${application.changes}. Your field officer will visit again.`
          : stage === 'visited'
            ? 'Visit done. We are reviewing the checklist.'
            : 'Field officer checks soil, water, harvest and storage',
      state: stage === 'approved' ? 'done' : visit || visited ? 'current' : 'todo',
    },
    {
      title: 'Verified',
      detail: 'You can start receiving orders',
      state: stage === 'approved' ? 'done' : 'todo',
    },
  ];

  const changeLanguage = (language: string) => {
    if (!farm) return;
    // TODO(Phase 4): PATCH /farmer/profile { language }
    saveEdit(userId, { farm: { ...farm, language } });
    showSuccess('Language saved', `We'll call and message you in ${language}.`);
  };

  return (
    <div className="max-w-4xl space-y-6">
      <FarmerPageHeader
        title="Your verification"
        subtitle={`Thank you for applying, ${name}. Here is where your application is.`}
        bell={false}
      />

      <section
        aria-label="Verification steps"
        className="rounded-card border bg-surface px-4 py-2 sm:px-6"
      >
        <ol className="divide-y">
          {steps.map((s, i) => (
            <li key={s.title} className="flex items-start gap-4 py-5 sm:gap-5">
              <span
                className={cn(
                  'num flex size-11 shrink-0 items-center justify-center rounded-full text-base font-semibold',
                  s.state === 'done' && 'bg-primary text-white',
                  s.state === 'current' && 'bg-gold-light text-gold',
                  s.state === 'todo' && 'bg-cream/60 text-ts',
                )}
              >
                {s.state === 'done' ? (
                  <Check className="size-5" strokeWidth={3} aria-hidden />
                ) : (
                  i + 1
                )}
              </span>
              <div className="min-w-0 pt-0.5">
                <p className={cn('b1-b sm:text-lg', s.state === 'todo' ? 'text-ts' : 'text-text')}>
                  {s.title}
                  <span className="sr-only">
                    {{ done: ' (done)', current: ' (in progress)', todo: ' (to come)' }[s.state]}
                  </span>
                </p>
                <p className="b2-r mt-0.5 text-ts sm:text-base">{s.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <AppCard
        as="section"
        title={<span className="text-lg">Your field officer</span>}
        className="shadow-none"
      >
        <p className="b1-r text-text sm:text-lg">
          {visit ? (
            <>
              {fieldOfficer.name} will visit {farmName}
              {location && `, ${location}`}, on {shortDay(visit.date)}, {windowLabel(visit.window)}.
            </>
          ) : (
            <>
              {fieldOfficer.name} will call you
              {edit?.phone && ' on the number you signed up with'} to book a visit to {farmName}.
            </>
          )}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
          <AppButton
            variant="outline"
            size="lg"
            href={`tel:${fieldOfficer.phone}`}
            className="rounded-xl border-primary px-6"
          >
            Call {officerFirst}
          </AppButton>
          {visit && (
            <AppButton
              variant="link"
              href={`${whatsappUrl}?text=${encodeURIComponent(
                `Hello, I'd like to change the date of my farm visit (${farmName}).`,
              )}`}
              target="_blank"
              className="b1-m"
            >
              Change date
            </AppButton>
          )}
        </div>
      </AppCard>

      <AppNote icon={LockKeyhole} tone="cream">
        You will add your payout account after verification. Bank, OPay, Moniepoint and PalmPay are
        accepted.
      </AppNote>

      <AppCard
        as="section"
        title={<span className="text-lg">Language</span>}
        className="shadow-none"
      >
        <AppRadioChips
          variant="soft"
          ariaLabel="Language for calls and messages"
          options={FARMER_LANGUAGES}
          value={(farm?.language as (typeof FARMER_LANGUAGES)[number] | undefined) ?? undefined}
          onChange={changeLanguage}
        />
      </AppCard>
    </div>
  );
}
