import { cn } from '@/lib/utils';

export interface AppBarChartDatum {
  label: string;
  value: number;
  /** Text above the bar, e.g. "₦63k" */
  display: string;
}

/**
 * Simple vertical bar chart (CSS only, no chart library). The highlighted bar (default: last) is solid
 * green. Screen readers get the same numbers as a list.
 */
export default function AppBarChart({
  data,
  highlight = data.length - 1,
  label,
  className,
}: {
  data: readonly AppBarChartDatum[];
  highlight?: number;
  /** Accessible name, e.g. "Monthly earnings" */
  label: string;
  className?: string;
}) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <figure className={className}>
      <ul aria-label={label} className="flex h-56 items-end gap-2 sm:h-64 sm:gap-4">
        {data.map((d, i) => {
          const on = i === highlight;
          return (
            <li
              key={d.label}
              className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"
            >
              <span
                className={cn(
                  'num f1-b whitespace-nowrap',
                  on ? 'text-primary' : 'text-primary/80',
                )}
              >
                <span className="sr-only">{d.label}: </span>
                {d.display}
              </span>
              <span
                aria-hidden
                className={cn(
                  'w-full rounded-t-xl transition-[height] duration-500',
                  on ? 'bg-primary' : 'bg-primary-light',
                )}
                style={{ height: `${Math.max(6, (d.value / max) * 100)}%` }}
              />
              <span aria-hidden className={cn('f1-m', on ? 'font-bold text-text' : 'text-ts')}>
                {d.label}
              </span>
            </li>
          );
        })}
      </ul>
    </figure>
  );
}
