import { orderPipeline } from '@/lib/data/mock.data';
import { cn } from '@/lib/utils';
import { OpenFlagsCount } from './QualityFlagsPanel';

const STAGES = [
  { label: 'Waiting for harvest', value: orderPipeline.pendingHarvest, className: 'text-text' },
  { label: 'On the way', value: orderPipeline.inTransit, className: 'text-primary' },
  { label: 'Delivered today', value: orderPipeline.deliveredToday, className: 'text-secondary' },
  { label: 'Issues', value: <OpenFlagsCount />, className: 'text-error' },
];

/** Today's orders by stage — 2×2 tiles. */
export default function OrderPipeline() {
  return (
    <dl className="grid grid-cols-2 gap-3 sm:gap-4">
      {STAGES.map((s) => (
        <div
          key={s.label}
          className="flex flex-col-reverse items-center gap-1 rounded-card border bg-surface px-3 py-6 text-center shadow-xs sm:py-8"
        >
          <dt className="b2-m text-ts">{s.label}</dt>
          <dd className={cn('num h2-b', s.className)}>{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}
