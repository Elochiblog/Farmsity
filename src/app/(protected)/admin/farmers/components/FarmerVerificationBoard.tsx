'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useMemo, useRef, useState } from 'react';
import { Camera, Check, Square, UserPlus } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppPageHeader from '@/components/AppPageHeader';
import AppModal from '@/components/AppModal';
import AppPill, { type AppPillTone } from '@/components/AppPill';
import AppTextarea from '@/components/AppTextarea';
import { useToast } from '@/components/ToastProvider';
import { mockLatency } from '@/lib/api/mockLatency';
import {
  checklistComplete,
  type PipelineApplicant,
  useApplicants,
  useApplicantsStore,
} from '@/lib/admin/useApplicants';
import { siteConfig } from '@/lib/config/site.config';
import { routeFor, stateOf } from '@/lib/delivery/routes';
import {
  type ApplicantStage,
  farmers,
  fieldOfficer,
  VISIT_CHECKS,
  type VisitChecklist,
} from '@/lib/data/mock.data';
import { cn } from '@/lib/utils';
import ApplicationForm from './ApplicationForm';
import ScheduleVisitDialog from './ScheduleVisitDialog';

const FORM_ID = 'new-application';

const STATUS: Record<ApplicantStage, { label: string; tone: AppPillTone }> = {
  applied: { label: 'Applied', tone: 'neutral' },
  visit_booked: { label: 'Visit booked', tone: 'info' },
  visited: { label: 'Under review', tone: 'secondary' },
  changes: { label: 'Changes needed', tone: 'warning' },
  approved: { label: 'Verified', tone: 'success' },
};

/** "Thu 17 Dec" from an ISO date */
const shortDay = (iso: string) =>
  new Intl.DateTimeFormat('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  }).format(new Date(`${iso.slice(0, 10)}T00:00:00Z`));

const visitCell = (a: PipelineApplicant) =>
  a.stage === 'applied'
    ? 'Not booked'
    : a.stage === 'visit_booked' && a.visit
      ? shortDay(a.visit.date)
      : a.visitedAt || a.stage === 'approved'
        ? 'Done'
        : '—';

const checkLabel = (id: string, label: string, a: PipelineApplicant) =>
  id === 'capacity' && a.capacity ? `${label}: ${a.capacity}` : label;

/** Stat tile that filters the table to its stage (pressed = filtered). */
function StageTile({
  label,
  value,
  hint,
  pressed,
  onClick,
}: {
  label: string;
  value: number;
  hint: string;
  pressed: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        'flex min-w-0 cursor-pointer flex-col rounded-card border bg-white p-4 text-left transition-colors focus-visible:ring-[3px] focus-visible:ring-primary/30 focus-visible:outline-none sm:p-5',
        pressed ? 'border-primary ring-1 ring-primary' : 'hover:border-primary/30',
      )}
    >
      <span className="b2-r text-ts sm:text-base">{label}</span>
      <span className="num mt-1.5 text-3xl leading-none font-bold text-text sm:text-[2.5rem]">
        {value}
      </span>
      <span className="f1-r mt-2 truncate text-ts sm:text-sm">{hint}</span>
    </button>
  );
}

/** Right-hand panel for the selected farmer: visit, checklist, photos and the next action. */
function ChecklistPanel({
  a,
  onBook,
  onChanges,
}: {
  a: PipelineApplicant;
  onBook: () => void;
  onChanges: () => void;
}) {
  const { recordVisit, setChecklist, approve } = useApplicantsStore.getState();
  const { showSuccess } = useToast();
  const [draft, setDraft] = useState<VisitChecklist>(a.checklist ?? {});
  const [busy, setBusy] = useState(false);
  const editable = a.stage === 'visit_booked' || a.stage === 'visited' || a.stage === 'changes';
  const list = a.stage === 'visit_booked' ? draft : (a.checklist ?? {});
  const complete = checklistComplete(list);

  const toggle = (id: keyof VisitChecklist) => {
    const next = { ...list, [id]: !list[id] };
    if (a.stage === 'visit_booked') setDraft(next);
    else setChecklist(a.id, next); // TODO(Phase 4): PATCH /admin/applicants/:id/report
  };

  const subtitle =
    a.stage === 'applied'
      ? `Applied ${shortDay(a.appliedAt)} · waiting for a visit date`
      : a.stage === 'visit_booked' && a.visit
        ? `Visit ${shortDay(a.visit.date)}, ${a.visit.window.split(' (')[0].toLowerCase()} with ${fieldOfficer.name}`
        : a.visitedAt
          ? `Visited ${shortDay(a.visitedAt)} by ${a.visitedBy ?? fieldOfficer.name}`
          : '';

  return (
    <section
      id="visit-checklist"
      aria-labelledby="checklist-title"
      className="scroll-mt-24 rounded-card border bg-white p-5 sm:p-6 xl:sticky xl:top-8"
    >
      <h2 id="checklist-title" className="h6-b text-text sm:text-xl">
        {a.name} · visit checklist
      </h2>
      {subtitle && <p className="b2-r mt-1.5 text-ts sm:text-base">{subtitle}</p>}

      {a.stage === 'applied' ? (
        <div className="mt-5 space-y-4">
          <p className="b2-r text-text">
            {a.produce ?? a.specialty} · {a.location} ·{' '}
            {routeFor(a.location)?.name ?? 'No pickup route yet'} ·{' '}
            {a.yearsFarming ? `${a.yearsFarming} years farming` : a.acreage}
          </p>
          <AppButton onClick={onBook}>Book farm visit</AppButton>
        </div>
      ) : (
        <>
          <ul className="mt-4 space-y-3" aria-label="Checklist">
            {VISIT_CHECKS.map((c) => {
              const done = !!list[c.id];
              const content = (
                <>
                  {done ? (
                    <Check
                      className="mt-0.5 size-5 shrink-0 text-primary"
                      strokeWidth={3}
                      aria-hidden
                    />
                  ) : (
                    <Square className="mt-0.5 size-5 shrink-0 text-stroke" aria-hidden />
                  )}
                  <span className={cn('b2-r sm:text-base', done ? 'text-text' : 'text-ts')}>
                    {checkLabel(c.id, c.label, a)}
                    {'optional' in c && !done && <span className="sr-only"> (optional)</span>}
                  </span>
                </>
              );
              return (
                <li key={c.id}>
                  {editable ? (
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={done}
                      onClick={() => toggle(c.id)}
                      className="flex w-full cursor-pointer items-start gap-3 rounded-md text-left focus-visible:ring-[3px] focus-visible:ring-primary/30 focus-visible:outline-none"
                    >
                      {content}
                    </button>
                  ) : (
                    <span className="flex items-start gap-3">{content}</span>
                  )}
                </li>
              );
            })}
          </ul>

          {!!a.photos && (
            <p className="b2-r mt-5 flex items-center gap-3 rounded-xl bg-cream/70 px-4 py-3.5 text-text sm:text-base">
              <Camera className="size-5 shrink-0 text-ts" aria-hidden />
              {a.photos} photos from the visit
            </p>
          )}

          {a.stage === 'changes' && a.changes && (
            <p className="b2-r mt-4 rounded-xl bg-gold-light px-4 py-3 text-text">
              <span className="font-bold text-gold-dark">Changes needed:</span> {a.changes}
            </p>
          )}

          <div className="mt-5 flex flex-wrap gap-3">
            {a.stage === 'visit_booked' && (
              <>
                <AppButton
                  loading={busy}
                  onClick={async () => {
                    setBusy(true);
                    // TODO(Phase 4): the field officer's app posts the report
                    await mockLatency();
                    recordVisit(a.id, draft);
                    setBusy(false);
                    showSuccess('Visit report saved', `${a.name}'s checklist is ready for review.`);
                  }}
                >
                  Save visit report
                </AppButton>
                <AppButton variant="outline" onClick={onBook}>
                  Move visit
                </AppButton>
              </>
            )}
            {(a.stage === 'visited' || a.stage === 'changes') && (
              <>
                <AppButton
                  loading={busy}
                  disabled={!complete}
                  onClick={async () => {
                    setBusy(true);
                    // TODO(Phase 4): POST /admin/applicants/:id/approve
                    await mockLatency();
                    approve(a.id);
                    setBusy(false);
                    showSuccess(
                      `${a.name} is ${siteConfig.verifiedLabel}`,
                      'They can start receiving order requests.',
                    );
                  }}
                >
                  Approve
                </AppButton>
                {a.stage === 'visited' ? (
                  <AppButton variant="outline" onClick={onChanges}>
                    Request changes
                  </AppButton>
                ) : (
                  <AppButton variant="outline" onClick={onBook}>
                    Book revisit
                  </AppButton>
                )}
              </>
            )}
          </div>
          {(a.stage === 'visited' || a.stage === 'changes') && !complete && (
            <p className="f1-r mt-3 text-ts">
              Tick every check (photo consent is optional) to approve.
            </p>
          )}
          {a.stage === 'approved' && a.approvedAt && (
            <p className="b2-r mt-5 text-primary">
              Verified {shortDay(a.approvedAt)}. Order requests are open.
            </p>
          )}
        </>
      )}
    </section>
  );
}

/**
 * Admin "Farmer verification" (Figma): stage tiles (click to filter), the applicant table and
 * the visit checklist of the selected farmer, with Approve / Request changes. Ops can also add
 * an applicant (phone sign-ups land here on their own) and book farm visits.
 */
export default function FarmerVerificationBoard({ startOpen = false }: { startOpen?: boolean }) {
  const applicants = useApplicants();
  const { add, schedule, requestChanges } = useApplicantsStore.getState();
  const { showSuccess } = useToast();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const addButton = useRef<HTMLButtonElement>(null);
  const [formOpen, setFormOpen] = useState(startOpen);
  const [filter, setFilter] = useState<ApplicantStage | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [booking, setBooking] = useState<PipelineApplicant | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [changesOpen, setChangesOpen] = useState(false);
  const [note, setNote] = useState('');
  const [noteError, setNoteError] = useState<string>();

  const by = (stage: ApplicantStage) => applicants.filter((a) => a.stage === stage);
  const booked = by('visit_booked')
    .map((a) => a.visit?.date)
    .filter(Boolean)
    .sort() as string[];
  // Verified = farmers already selling + applicants approved since
  const verifiedFarmers = farmers.filter((f) => f.verified);
  const newlyVerified = by('approved').filter(
    (a) => !verifiedFarmers.some((f) => f.name === a.name),
  );
  const verifiedLocations = [
    ...verifiedFarmers.map((f) => f.location),
    ...newlyVerified.map((a) => a.location),
  ];
  const states = new Set(verifiedLocations.map(stateOf));
  const routes = new Set(verifiedLocations.map((l) => routeFor(l)?.id).filter(Boolean));
  const tiles: { stage: ApplicantStage; label: string; value: number; hint: string }[] = [
    {
      stage: 'applied',
      label: 'Applied',
      value: by('applied').length,
      hint: 'Waiting for a visit date',
    },
    {
      stage: 'visit_booked',
      label: 'Visit booked',
      value: booked.length,
      hint: booked[0] ? `Next: ${shortDay(booked[0])}` : 'None booked',
    },
    {
      stage: 'visited',
      label: 'Visited',
      value: by('visited').length,
      hint: 'Checklist under review',
    },
    {
      stage: 'changes',
      label: 'Changes needed',
      value: by('changes').length,
      hint: by('changes')[0]?.changes ?? 'Nothing waiting',
    },
    {
      stage: 'approved',
      label: 'Verified',
      value: verifiedFarmers.length + newlyVerified.length,
      hint: `${states.size} states · ${routes.size} pickup routes`,
    },
  ];

  const rows = filter ? by(filter) : applicants;
  const selected = useMemo(
    () =>
      applicants.find((a) => a.id === selectedId) ??
      rows.find((a) => a.stage === 'visited') ??
      rows[0],
    [applicants, rows, selectedId],
  );
  const select = (a: PipelineApplicant) => {
    setSelectedId(a.id);
    // Below xl the panel sits under the list
    if (window.matchMedia('(max-width: 1279px)').matches) {
      requestAnimationFrame(() =>
        document.getElementById('visit-checklist')?.scrollIntoView({ behavior: 'smooth' }),
      );
    }
  };

  const openBooking = (a: PipelineApplicant | undefined) => {
    if (!a) return;
    setBooking(a);
    setBookingOpen(true);
  };
  // "Book farm visits": the selected farmer if they need one, else the longest waiting
  const nextToBook =
    selected && (selected.stage === 'applied' || selected.stage === 'changes')
      ? selected
      : [...by('applied')].sort((x, y) => x.appliedAt.localeCompare(y.appliedAt))[0];

  const closeForm = () => {
    setFormOpen(false);
    addButton.current?.focus();
    if (searchParams.has('new')) {
      const next = new URLSearchParams(searchParams);
      next.delete('new');
      router.replace(next.size ? `${pathname}?${next}` : pathname, { scroll: false });
    }
  };

  return (
    <div className="space-y-6 lg:space-y-8">
      <AppPageHeader
        title="Farmer verification"
        subtitle="Applications from discovery interview to verified farmer"
        actions={
          <>
            <AppButton
              ref={addButton}
              variant="outline"
              size="lg"
              startIcon={<UserPlus />}
              aria-expanded={formOpen}
              aria-controls={FORM_ID}
              onClick={() =>
                formOpen
                  ? document.getElementById(FORM_ID)?.scrollIntoView({ behavior: 'smooth' })
                  : setFormOpen(true)
              }
            >
              Add applicant
            </AppButton>
            <AppButton size="lg" disabled={!nextToBook} onClick={() => openBooking(nextToBook)}>
              Book farm visits
            </AppButton>
          </>
        }
      />

      {formOpen && (
        <ApplicationForm
          id={FORM_ID}
          onCancel={closeForm}
          onSubmit={async (v) => {
            // TODO(Phase 4): POST /admin/applicants
            await mockLatency();
            add({
              name: v.fullName,
              location: v.location,
              specialty: v.specialty,
              phone: v.phone,
              yearsFarming: v.yearsFarming,
              acreage: v.acreage,
              farmNote: v.acreage,
            });
            showSuccess('Application added', `${v.fullName} is waiting for a visit date.`);
            closeForm();
          }}
        />
      )}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-5">
        {tiles.map((t) => (
          <StageTile
            key={t.stage}
            label={t.label}
            value={t.value}
            hint={t.hint}
            pressed={filter === t.stage}
            onClick={() => setFilter((f) => (f === t.stage ? null : t.stage))}
          />
        ))}
      </div>

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_25rem] 2xl:grid-cols-[minmax(0,1fr)_28rem]">
        <section aria-label="Applications" className="min-w-0 space-y-3">
          {filter && (
            <p className="f1-r flex items-center gap-2 text-ts" aria-live="polite">
              Showing {STATUS[filter].label.toLowerCase()} ({rows.length})
              <button
                type="button"
                onClick={() => setFilter(null)}
                className="f1-m cursor-pointer text-primary hover:underline"
              >
                Show all
              </button>
            </p>
          )}

          {/* Desktop table */}
          <div className="hidden overflow-hidden rounded-card border bg-white md:block">
            <table className="w-full text-left">
              <caption className="sr-only">Farmer applications</caption>
              <thead className="bg-cream/70">
                <tr className="b2-r text-ts">
                  <th scope="col" className="px-5 py-4 font-normal">
                    Farmer
                  </th>
                  <th scope="col" className="px-3 py-4 font-normal">
                    Town and route
                  </th>
                  <th scope="col" className="px-3 py-4 font-normal">
                    Produce
                  </th>
                  <th scope="col" className="px-3 py-4 font-normal">
                    Visit
                  </th>
                  <th scope="col" className="px-5 py-4 font-normal">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {rows.map((a) => {
                  const active = selected?.id === a.id;
                  return (
                    <tr
                      key={a.id}
                      onClick={() => select(a)}
                      className={cn(
                        'cursor-pointer align-middle transition-colors',
                        active ? 'bg-primary-light/50' : 'hover:bg-muted/60',
                      )}
                    >
                      <td className="px-5 py-4">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            select(a);
                          }}
                          aria-pressed={active}
                          className="b1-r cursor-pointer text-left whitespace-nowrap text-text focus-visible:underline focus-visible:outline-none"
                        >
                          {a.name}
                        </button>
                        {a.farmNote && (
                          <p className="b2-r whitespace-nowrap text-ts">{a.farmNote}</p>
                        )}
                      </td>
                      <td className="b1-r px-3 py-4 whitespace-nowrap text-text">
                        {a.location}
                        <span className="f1-r block text-ts">
                          {routeFor(a.location)?.name ?? 'No pickup route yet'}
                        </span>
                      </td>
                      <td className="b1-r px-3 py-4 text-text">{a.produce ?? a.specialty}</td>
                      <td className="b1-r px-3 py-4 whitespace-nowrap text-text">{visitCell(a)}</td>
                      <td className="px-5 py-4">
                        <AppPill tone={STATUS[a.stage].tone} className="text-sm">
                          {STATUS[a.stage].label}
                        </AppPill>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Phone cards */}
          <ul className="space-y-3 md:hidden">
            {rows.map((a) => {
              const active = selected?.id === a.id;
              return (
                <li key={a.id}>
                  <button
                    type="button"
                    onClick={() => select(a)}
                    aria-pressed={active}
                    className={cn(
                      'w-full cursor-pointer space-y-2 rounded-card border bg-white p-4 text-left',
                      active && 'border-primary ring-1 ring-primary',
                    )}
                  >
                    <span className="flex items-start justify-between gap-3">
                      <span className="min-w-0">
                        <span className="b1-b block text-text">{a.name}</span>
                        <span className="f1-r block text-ts">
                          {[a.farmNote, a.location, routeFor(a.location)?.name]
                            .filter(Boolean)
                            .join(' · ')}
                        </span>
                      </span>
                      <AppPill tone={STATUS[a.stage].tone}>{STATUS[a.stage].label}</AppPill>
                    </span>
                    <span className="f1-r block text-ts">
                      {a.produce ?? a.specialty} · Visit: {visitCell(a)}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {rows.length === 0 && (
            <p className="b2-r rounded-card border bg-white p-6 text-center text-ts">
              No farmers at this stage.
            </p>
          )}
        </section>

        {selected && (
          <ChecklistPanel
            key={`${selected.id}-${selected.stage}`}
            a={selected}
            onBook={() => openBooking(selected)}
            onChanges={() => {
              setNote('');
              setNoteError(undefined);
              setChangesOpen(true);
            }}
          />
        )}
      </div>

      <ScheduleVisitDialog
        applicant={booking}
        open={bookingOpen}
        onOpenChange={setBookingOpen}
        onSubmit={(visit) => {
          if (!booking) return;
          // TODO(Phase 4): POST /admin/applicants/:id/visit
          schedule(booking.id, visit);
          setSelectedId(booking.id);
          showSuccess(
            'Farm visit booked',
            `${booking.name} · ${shortDay(visit.date)}, ${visit.window.split(' (')[0].toLowerCase()} with ${fieldOfficer.name}`,
          );
        }}
      />

      <AppModal
        open={changesOpen}
        onOpenChange={setChangesOpen}
        title={selected ? `Request changes from ${selected.name}` : 'Request changes'}
        description="Say what to fix before the revisit. The field officer shares it with the farmer."
        footer={
          <>
            <AppButton variant="outline" onClick={() => setChangesOpen(false)}>
              Cancel
            </AppButton>
            <AppButton
              onClick={() => {
                const text = note.trim();
                if (text.length < 4) return setNoteError('Say what needs to change');
                if (!selected) return;
                // TODO(Phase 4): POST /admin/applicants/:id/changes
                requestChanges(selected.id, text);
                setChangesOpen(false);
                showSuccess('Changes requested', `${selected.name}: ${text}`);
              }}
            >
              Send to field officer
            </AppButton>
          </>
        }
      >
        <AppTextarea
          label="What needs to change"
          placeholder="Storage needs shade"
          value={note}
          maxLength={160}
          error={noteError}
          onChange={(e) => {
            setNote(e.target.value);
            setNoteError(undefined);
          }}
        />
      </AppModal>
    </div>
  );
}
