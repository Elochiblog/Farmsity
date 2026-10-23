import { cn } from '@/lib/utils';

/** [label, value] — the value can be text, a number or an element (pill, link). */
export type AppDetailItem = readonly [label: string, value: React.ReactNode];

/**
 * Label on the left, value on the right (summaries, stats, product details).
 * `divided` puts a rule between rows; `numeric` sets values in tabular figures (money, counts).
 */
export default function AppDetailList({
  items,
  divided = false,
  numeric = false,
  className,
}: {
  items: readonly AppDetailItem[];
  divided?: boolean;
  numeric?: boolean;
  className?: string;
}) {
  return (
    <dl className={cn(divided ? 'divide-y border-y' : 'space-y-3', className)}>
      {items.map(([label, value]) => (
        <div
          key={label}
          className={cn('flex items-start justify-between gap-4', divided && 'py-3.5')}
        >
          <dt className="b2-r shrink-0 text-ts">{label}</dt>
          <dd className={cn('b2-b min-w-0 text-right break-words text-text', numeric && 'num')}>
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
