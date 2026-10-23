'use client';

import { ArrowRight, CircleCheck, TriangleAlert } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppCalloutBanner from '@/components/AppCalloutBanner';
import AppPill from '@/components/AppPill';
import { useOpenFlags } from '@/lib/admin/useQualityFlags';
import { useDialogTarget } from '@/lib/hooks/useDialogTarget';
import { farmerById, flagTitle, type QualityFlag } from '@/lib/data/mock.data';
import FlagSeverityPill from './FlagSeverityPill';
import ReviewFlagDialog from './ReviewFlagDialog';

/** Dashboard: open quality flags with Review → resolve dialog. Resolved ones drop off. */
export default function QualityFlagsPanel({ limit = 3 }: { limit?: number }) {
  const open = useOpenFlags();
  const review = useDialogTarget<QualityFlag>();

  if (open.length === 0) {
    return (
      <AppCalloutBanner
        icon={CircleCheck}
        title="No active quality flags"
        description="Every reported issue has been resolved."
      />
    );
  }

  return (
    <section
      aria-labelledby="quality-flags"
      className="overflow-hidden rounded-card border border-error/40 bg-surface"
    >
      <header className="flex items-center justify-between gap-3 border-b border-error/20 bg-error-light px-4 py-3.5 sm:px-6">
        <h2 id="quality-flags" className="b1-b flex items-center gap-2 text-error">
          <TriangleAlert aria-hidden className="size-5 shrink-0" />
          Active Quality Flags
        </h2>
        <AppPill tone="error" caps>
          {open.length} pending
        </AppPill>
      </header>

      <ul className="divide-y">
        {open.slice(0, limit).map((f) => (
          <li
            key={f.id}
            className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:gap-4 sm:px-6"
          >
            <p className="min-w-0 flex-1">
              <span className="b2-b text-text">{farmerById(f.farmerId)?.name}</span>{' '}
              <span className="b2-r text-ts sm:ml-1">{flagTitle(f)}</span>
            </p>
            <div className="flex items-center gap-3">
              <span className="f1-r whitespace-nowrap text-ts">{f.reported}</span>
              <FlagSeverityPill severity={f.severity} />
              <AppButton
                variant="outline"
                size="sm"
                className="ml-auto"
                onClick={() => review.show(f)}
                aria-label={`Review ${flagTitle(f)} flag`}
              >
                Review
              </AppButton>
            </div>
          </li>
        ))}
      </ul>

      <div className="border-t px-4 py-4 sm:px-6">
        <AppButton variant="outline" size="sm" href="/admin/quality-flags" endIcon={<ArrowRight />}>
          View all flags
        </AppButton>
      </div>

      <ReviewFlagDialog flag={review.target} open={review.open} onOpenChange={review.setOpen} />
    </section>
  );
}

/** Live open-flag count for the KPI tile and the pipeline "Issues" tile. */
export function OpenFlagsCount() {
  return useOpenFlags().length;
}

/** "2 open" pill for the Quality Flags page header. */
export function OpenFlagsPill() {
  const count = useOpenFlags().length;
  return (
    <AppPill tone={count ? 'error' : 'success'} caps>
      {count} open
    </AppPill>
  );
}
