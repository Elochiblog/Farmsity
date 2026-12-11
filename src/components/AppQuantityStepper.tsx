'use client';

import { Minus, Plus } from 'lucide-react';
import AppButton from '@/components/AppButton';
import { cn } from '@/lib/utils';

export interface AppQuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  /** What is being counted, for screen readers: "Increase Roma Tomatoes" */
  label?: string;
  disabled?: boolean;
  /** boxed = one bordered control · soft = separate tinted − / + buttons (sign-up staples) */
  variant?: 'boxed' | 'soft';
  /** Formats the number shown, e.g. q => "15 tubers" (overrides `unit`) */
  format?: (value: number) => React.ReactNode;
  className?: string;
}

/** Inline − / + control — basket rows, bulk order table, produce detail. */
export default function AppQuantityStepper({
  value,
  onChange,
  min = 0,
  max = 999,
  step = 1,
  unit,
  label,
  disabled,
  variant = 'boxed',
  format,
  className,
}: AppQuantityStepperProps) {
  if (variant === 'soft') {
    return (
      <div className={cn('inline-flex items-center gap-1 sm:gap-2', className)}>
        <AppButton
          variant="secondary"
          size="icon-sm"
          aria-label={label ? `Decrease ${label}` : 'Decrease'}
          disabled={disabled || value <= min}
          onClick={() => onChange(Math.max(min, value - step))}
          className="sm:size-10"
        >
          <Minus strokeWidth={3} />
        </AppButton>
        <span className="num b2-m min-w-20 text-center text-text sm:text-base" aria-live="polite">
          {format ? format(value) : `${value}${unit ? ` ${unit}` : ''}`}
        </span>
        <AppButton
          variant="secondary"
          size="icon-sm"
          aria-label={label ? `Increase ${label}` : 'Increase'}
          disabled={disabled || value >= max}
          onClick={() => onChange(Math.min(max, value + step))}
          className="sm:size-10"
        >
          <Plus strokeWidth={3} />
        </AppButton>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1 rounded-btn-radius border bg-white p-1',
        className,
      )}
    >
      <AppButton
        variant="ghost"
        size="icon-xs"
        aria-label={label ? `Decrease ${label}` : 'Decrease'}
        disabled={disabled || value <= min}
        onClick={() => onChange(Math.max(min, value - step))}
      >
        <Minus />
      </AppButton>
      <span className="num b2-b min-w-10 text-center" aria-live="polite">
        {value}
        {unit && <span className="text-ts"> {unit}</span>}
      </span>
      <AppButton
        variant="ghost"
        size="icon-xs"
        aria-label={label ? `Increase ${label}` : 'Increase'}
        disabled={disabled || value >= max}
        onClick={() => onChange(Math.min(max, value + step))}
      >
        <Plus />
      </AppButton>
    </div>
  );
}
