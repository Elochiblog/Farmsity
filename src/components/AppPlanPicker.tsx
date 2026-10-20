'use client';

import { useRef } from 'react';
import { CircleCheck, CircleCheckBig } from 'lucide-react';
import { BUSINESS_PLANS } from '@/lib/business/plans';
import { cn, formatNaira } from '@/lib/utils';
import type { BusinessPlanId } from '@/types/auth.types';

/**
 * Business plan cards (sign-up step 3, Billing). Radiogroup: one tab stop, arrow keys move + select.
 * `recommended` adds a pill to the plan that fits the business's monthly spend.
 */
export default function AppPlanPicker({
  value,
  onChange,
  recommended,
  current,
  className,
}: {
  value: BusinessPlanId;
  onChange: (plan: BusinessPlanId) => void;
  recommended?: BusinessPlanId;
  /** Billing: marks the plan the business is on now */
  current?: BusinessPlanId;
  className?: string;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const move = (from: number, dir: 1 | -1) => {
    const i = (from + dir + BUSINESS_PLANS.length) % BUSINESS_PLANS.length;
    onChange(BUSINESS_PLANS[i].id);
    refs.current[i]?.focus();
  };

  return (
    <div role="radiogroup" aria-label="Plan" className={cn('space-y-3', className)}>
      {BUSINESS_PLANS.map((plan, i) => {
        const checked = plan.id === value;
        const tag =
          plan.id === current ? 'Current plan' : plan.id === recommended ? 'Recommended' : null;
        return (
          <button
            key={plan.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={checked ? 0 : -1}
            onClick={() => onChange(plan.id)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
                e.preventDefault();
                move(i, 1);
              }
              if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
                e.preventDefault();
                move(i, -1);
              }
            }}
            className={cn(
              'block w-full cursor-pointer rounded-card border-2 p-4 text-left transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-primary/30 sm:p-5',
              checked
                ? 'border-primary bg-primary-light'
                : 'border-stroke bg-white hover:border-primary/30',
            )}
          >
            <span className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
              <span className="flex items-center gap-2">
                {checked ? (
                  <CircleCheckBig className="size-5 shrink-0 text-primary" aria-hidden />
                ) : (
                  <span
                    aria-hidden
                    className="size-5 shrink-0 rounded-full border-2 border-stroke-strong"
                  />
                )}
                <span className="b1-b text-text">{plan.name}</span>
                {tag && (
                  <span className="f1-b rounded-full bg-gold/15 px-2 py-0.5 tracking-wide text-gold-dark uppercase">
                    {tag}
                  </span>
                )}
              </span>
              <span className={cn('num b1-b', checked ? 'text-primary' : 'text-text')}>
                {plan.priceKobo === 0 ? (
                  'Free'
                ) : (
                  <>
                    {formatNaira(plan.priceKobo)}
                    <span className="f1-r text-ts">/mo</span>
                  </>
                )}
              </span>
            </span>
            <ul className="mt-3 grid gap-1.5 pl-7 sm:grid-cols-2">
              {plan.features.map((f) => (
                <li key={f} className="f1-r flex items-start gap-2 text-ts">
                  <CircleCheck className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
          </button>
        );
      })}
    </div>
  );
}
