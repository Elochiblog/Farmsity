'use client';

import { useState } from 'react';
import { CalendarCheck, CircleCheck, Clock } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppList from '@/components/AppList';
import AppPagination from '@/components/AppPagination';
import AppPill, { type AppPillTone } from '@/components/AppPill';
import AppTable from '@/components/AppTable';
import { useToast } from '@/components/ToastProvider';
import { mockLatency } from '@/lib/api/mockLatency';
import { type PipelineApplicant, useApplicantsStore } from '@/lib/admin/useApplicants';
import type { ApplicantStage } from '@/lib/data/mock.data';
import { siteConfig } from '@/lib/config/site.config';
import { PAGE_SIZES } from '@/lib/constants';
import { useDialogTarget } from '@/lib/hooks/useDialogTarget';
import { usePagedList } from '@/lib/hooks/usePagedList';
import { formatDate, pageSummary } from '@/lib/utils';
import ScheduleVisitDialog from './ScheduleVisitDialog';

const STAGE: Record<ApplicantStage, { label: string; tone: AppPillTone }> = {
  doc_review: { label: 'Doc Review', tone: 'warning' },
  field_visit: { label: 'Field Visit', tone: 'gold' },
  approved: { label: 'Approved', tone: 'success' },
};

const shortDate = (iso: string) =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' }).format(new Date(iso));

/**
 * Applicants as a table from `xl` (Applicant · Specialty · Applied · Stage · actions); below that the
 * sidebar leaves too little room for two action buttons, so it's stacked cards (see AppTable).
 * Approve moves an applicant one stage on; Schedule books the field visit.
 */
export default function ApplicantPipeline({ applicants }: { applicants: PipelineApplicant[] }) {
  // Own param: the Verified Farmers list on the same page uses ?page=
  const paged = usePagedList(applicants, PAGE_SIZES.applicants, {
    param: 'applicants',
    anchor: 'applicants',
  });
  const advance = useApplicantsStore((s) => s.advance);
  const schedule = useApplicantsStore((s) => s.schedule);
  const { showSuccess } = useToast();
  const [busy, setBusy] = useState<string | null>(null);
  const visitDialog = useDialogTarget<PipelineApplicant>();
  const scheduling = visitDialog.target;

  const approve = async (a: PipelineApplicant) => {
    setBusy(a.id);
    // TODO(Phase 4): POST /admin/applicants/:id/approve
    await mockLatency();
    advance(a.id, a.stage);
    setBusy(null);
    if (a.stage === 'doc_review') {
      showSuccess('Documents approved', `Next, schedule a field visit to ${a.name}'s farm.`);
    } else {
      showSuccess(`${a.name} is ${siteConfig.verifiedLabel}`, 'Their badge is live on WhatsApp.');
    }
  };

  const actionsFor = (a: PipelineApplicant) => {
    if (a.stage === 'approved') return null;
    return (
      <>
        <AppButton
          size="sm"
          startIcon={<CircleCheck />}
          loading={busy === a.id}
          onClick={() => approve(a)}
          aria-label={`Approve ${a.name} (${STAGE[a.stage].label})`}
        >
          Approve
        </AppButton>
        {a.stage === 'field_visit' && (
          <AppButton
            variant="secondary"
            size="sm"
            startIcon={a.visit ? <CalendarCheck /> : <Clock />}
            disabled={busy === a.id}
            onClick={() => visitDialog.show(a)}
            aria-label={
              a.visit
                ? `Field visit for ${a.name} on ${shortDate(a.visit.date)}, reschedule`
                : `Schedule field visit for ${a.name}`
            }
          >
            {a.visit ? `Visit ${shortDate(a.visit.date)}` : 'Schedule'}
          </AppButton>
        )}
      </>
    );
  };

  const stagePill = (a: PipelineApplicant) => (
    <AppPill tone={STAGE[a.stage].tone}>{STAGE[a.stage].label}</AppPill>
  );

  return (
    <div className="space-y-4">
      <p className="f1-r text-ts" aria-live="polite">
        {pageSummary(paged, ['applicant', 'applicants'])}
      </p>
      <AppTable
        caption="Applicant pipeline"
        rows={paged.items}
        rowKey={(a) => a.id}
        stackBelow="xl"
        cards={
          <AppList>
            {paged.items.map((a) => (
              <li key={a.id} className="space-y-3 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="b2-b break-words text-text">{a.name}</p>
                    <p className="f1-r text-ts">{a.location}</p>
                  </div>
                  {stagePill(a)}
                </div>
                <p className="f1-r text-ts">
                  {a.specialty} · Applied {formatDate(a.appliedAt)}
                </p>
                {a.stage !== 'approved' && (
                  <div className="flex flex-wrap gap-2">{actionsFor(a)}</div>
                )}
              </li>
            ))}
          </AppList>
        }
        columns={[
          {
            header: 'Applicant',
            cell: (a) => (
              <>
                <p className="b2-b text-text">{a.name}</p>
                <p className="f1-r text-ts">{a.location}</p>
              </>
            ),
          },
          { header: 'Specialty', className: 'text-text', cell: (a) => a.specialty },
          {
            header: 'Applied',
            className: 'whitespace-nowrap text-ts',
            cell: (a) => formatDate(a.appliedAt),
          },
          { header: 'Stage', cell: stagePill },
          {
            header: 'Actions',
            hideHeader: true,
            align: 'end',
            cell: (a) => <div className="flex flex-wrap justify-end gap-2">{actionsFor(a)}</div>,
          },
        ]}
      />

      <AppPagination page={paged.page} pageCount={paged.pageCount} hrefFor={paged.hrefFor} />

      <ScheduleVisitDialog
        applicant={scheduling}
        open={visitDialog.open}
        onOpenChange={visitDialog.setOpen}
        onSubmit={(visit) => {
          if (!scheduling) return;
          // TODO(Phase 4): POST /admin/applicants/:id/visit
          schedule(scheduling.id, visit);
          showSuccess(
            'Field visit booked',
            `${scheduling.name} · ${formatDate(visit.date)}, ${visit.window.toLowerCase()}`,
          );
        }}
      />
    </div>
  );
}
