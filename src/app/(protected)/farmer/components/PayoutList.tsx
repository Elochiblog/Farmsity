import { Check } from 'lucide-react';
import AppPill from '@/components/AppPill';
import type { Payout } from '@/lib/data/mock.data';
import { cn, formatDate, formatNaira } from '@/lib/utils';

/** Payout rows (dashboard Payments card + Earnings page). */
export default function PayoutList({
  payouts,
  className,
}: {
  payouts: readonly Payout[];
  className?: string;
}) {
  return (
    <ul className={cn('divide-y', className)}>
      {payouts.map((p) => (
        <li key={p.id} className="flex items-center justify-between gap-3 py-3.5">
          <div className="min-w-0">
            <p className="num b2-b text-text">{p.id}</p>
            <p className="f1-r text-ts">
              <span className="num">{p.orders}</span> orders · {formatDate(p.paidAt)}
            </p>
          </div>
          <div className="flex flex-col items-end gap-1 sm:flex-row-reverse sm:items-center sm:gap-3">
            <span className={cn('num b1-b', p.status === 'paid' ? 'text-primary' : 'text-text')}>
              {formatNaira(p.amountKobo)}
            </span>
            {p.status === 'paid' ? (
              <AppPill tone="success" caps icon={<Check aria-hidden />}>
                Paid
              </AppPill>
            ) : (
              <AppPill tone="warning" caps>
                Processing
              </AppPill>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
