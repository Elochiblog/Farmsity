import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface AppTimelineStep {
  label: string;
  /** Right-aligned time (size "sm") */
  time?: string;
  /** Sub-line under the label, e.g. "ETA: 9am – 11am" */
  detail?: string;
  status: 'done' | 'current' | 'upcoming';
}

/**
 * Vertical status list.
 * sm → compact rows with times on the right (order confirmation)
 * md → large markers with long connectors (order tracking)
 */
export default function AppTimeline({
  steps,
  size = 'sm',
  className,
}: {
  steps: AppTimelineStep[];
  size?: 'sm' | 'md';
  className?: string;
}) {
  const md = size === 'md';
  return (
    <ol className={cn(md ? 'space-y-0' : 'space-y-3', className)}>
      {steps.map((s, i) => {
        const last = i === steps.length - 1;
        return (
          <li
            key={s.label}
            aria-current={s.status === 'current' ? 'step' : undefined}
            className={cn(
              'relative flex gap-3',
              md ? 'items-start gap-4 pb-7 last:pb-0' : 'items-center',
            )}
          >
            {!last && (
              <span
                aria-hidden
                className={cn(
                  'absolute w-0.5',
                  md ? 'top-9 bottom-1 left-[15px]' : 'top-6 left-[11px] h-3',
                  s.status === 'done' ? 'bg-primary' : 'bg-cream-stroke',
                )}
              />
            )}
            <span
              aria-hidden
              className={cn(
                'flex shrink-0 items-center justify-center rounded-full',
                md ? 'size-8' : 'size-6',
                s.status === 'done' && 'bg-primary text-white',
                s.status === 'current' && 'bg-primary-light ring-2 ring-primary',
                s.status === 'upcoming' && 'bg-cream ring-1 ring-cream-stroke',
              )}
            >
              {s.status === 'done' ? (
                <Check className={md ? 'size-4' : 'size-3.5'} />
              ) : (
                <span
                  className={cn(
                    'rounded-full',
                    md ? 'size-2.5' : 'size-2',
                    s.status === 'current' ? 'bg-primary' : 'bg-cream-stroke',
                  )}
                />
              )}
            </span>
            <span className={cn('min-w-0 flex-1', md && 'pt-1')}>
              <span
                className={cn(
                  'block',
                  md ? 'b1-m' : 'b2-m',
                  s.status === 'upcoming' ? 'text-ts' : 'text-text',
                  s.status === 'current' && 'font-bold text-primary',
                  !md && s.status === 'done' && 'font-bold text-primary',
                  md && s.status === 'done' && 'font-semibold',
                )}
              >
                {s.label}
                <span className="sr-only">
                  {s.status === 'done' ? ' (done)' : s.status === 'current' ? ' (in progress)' : ''}
                </span>
              </span>
              {s.detail && <span className="f1-r mt-0.5 block text-ts">{s.detail}</span>}
            </span>
            {s.time && <span className="f1-r shrink-0 text-right text-ts">{s.time}</span>}
          </li>
        );
      })}
    </ol>
  );
}
