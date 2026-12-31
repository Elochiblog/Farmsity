'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { CircleCheck, SearchX } from 'lucide-react';
import AppEmptyState from '@/components/AppEmptyState';
import AppPagination from '@/components/AppPagination';
import AppSegmentedControl from '@/components/AppSegmentedControl';
import { type ReviewedFlag, useFlags } from '@/lib/admin/useQualityFlags';
import { PAGE_SIZES } from '@/lib/constants';
import { farmerById } from '@/lib/data/mock.data';
import { useDialogTarget } from '@/lib/hooks/useDialogTarget';
import { usePagedList } from '@/lib/hooks/usePagedList';
import { pageSummary } from '@/lib/utils';
import type { Farmer } from '@/types/catalogue.types';
import ReviewFlagDialog, { type ReviewMode } from '../../components/ReviewFlagDialog';
import FlagCard from './FlagCard';
import OffboardFarmerDialog from './OffboardFarmerDialog';

const SEVERITY = { high: 0, medium: 1, low: 2 };

export type FlagStatusFilter = 'all' | 'open' | 'resolved';

/**
 * Flags as cards — open first (most severe on top), resolved after — with an All / Open / Resolved
 * filter and 10 per page. Both live in the URL (?status=resolved&page=2).
 * TODO(Phase 4): filter + page server-side (GET /admin/quality-flags?status=&page=).
 */
export default function QualityFlagsBoard({
  initialStatus,
  adminName,
}: {
  initialStatus: FlagStatusFilter;
  /** Kept with any removal (see OffboardFarmerDialog) */
  adminName: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [status, setStatus] = useState(initialStatus);
  const all = [...useFlags()].sort(
    (a, b) =>
      Number(!!a.outcome) - Number(!!b.outcome) || SEVERITY[a.severity] - SEVERITY[b.severity],
  );
  const openCount = all.filter((f) => !f.outcome).length;
  const shown = all.filter((f) => status === 'all' || (status === 'open') === !f.outcome);
  const paged = usePagedList(shown, PAGE_SIZES.qualityFlags);
  const reviewing = useDialogTarget<{ flag: ReviewedFlag; mode: ReviewMode }>();
  const offboarding = useDialogTarget<Farmer>();

  const review = (flag: ReviewedFlag, mode: ReviewMode) => reviewing.show({ flag, mode });

  // A new filter starts back at page 1
  const changeStatus = (next: FlagStatusFilter) => {
    setStatus(next);
    router.replace(next === 'all' ? pathname : `${pathname}?status=${next}`, { scroll: false });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <AppSegmentedControl<FlagStatusFilter>
          ariaLabel="Flag status"
          value={status}
          onChange={changeStatus}
          options={[
            { value: 'all', label: `All (${all.length})` },
            { value: 'open', label: `Open (${openCount})` },
            { value: 'resolved', label: `Resolved (${all.length - openCount})` },
          ]}
          className="self-start"
        />
        <p className="f1-r text-ts" aria-live="polite">
          {pageSummary(paged, ['flag', 'flags'])}
        </p>
      </div>

      {shown.length === 0 ? (
        status === 'open' ? (
          <AppEmptyState
            icon={CircleCheck}
            title="No open flags"
            description="Every reported issue has been resolved. New ones appear here as buyers report them."
          />
        ) : (
          <AppEmptyState
            icon={SearchX}
            title="No resolved flags yet"
            description="Flags move here once you resolve or refund them."
          />
        )
      ) : (
        <ul className="space-y-4">
          {paged.items.map((f) => (
            <li key={f.id}>
              <FlagCard
                flag={f}
                onResolve={() => review(f, 'resolve')}
                onRefund={() => review(f, 'refund')}
                onOffboard={() => {
                  const farmer = farmerById(f.farmerId);
                  if (farmer) offboarding.show(farmer);
                }}
              />
            </li>
          ))}
        </ul>
      )}

      <AppPagination page={paged.page} pageCount={paged.pageCount} hrefFor={paged.hrefFor} />

      <ReviewFlagDialog
        flag={reviewing.target?.flag ?? null}
        mode={reviewing.target?.mode}
        open={reviewing.open}
        onOpenChange={reviewing.setOpen}
      />
      <OffboardFarmerDialog
        adminName={adminName}
        farmer={offboarding.target}
        open={offboarding.open}
        onOpenChange={offboarding.setOpen}
      />
    </div>
  );
}
