import { cn } from '@/lib/utils';

/**
 * Segmented delivery tracker: one bar per step (done = green, in progress = gold, to come = grey)
 * with the step names under it. `stage` = how many steps are done.
 */
export default function DeliveryTracker({
  steps,
  stage,
  className,
}: {
  steps: string[];
  stage: number;
  className?: string;
}) {
  return (
    <ol
      aria-label="Delivery progress"
      className={cn('grid gap-2', className)}
      style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}
    >
      {steps.map((step, i) => {
        const state = i < stage ? 'done' : i === stage ? 'current' : 'todo';
        return (
          <li
            key={step}
            className="min-w-0 space-y-2"
            aria-current={state === 'current' ? 'step' : undefined}
          >
            <span
              aria-hidden
              className={cn(
                'block h-2 rounded-full',
                state === 'done' && 'bg-primary',
                state === 'current' && 'bg-gold',
                state === 'todo' && 'bg-muted',
              )}
            />
            <span
              className={cn(
                'f2-m block leading-tight sm:text-xs',
                state === 'todo' ? 'text-ts' : 'text-text',
                state === 'current' && 'font-bold',
              )}
            >
              {step}
              <span className="sr-only">
                {state === 'done' ? ' (done)' : state === 'current' ? ' (in progress)' : ''}
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
