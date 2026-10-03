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
  className,
}: AppQuantityStepperProps) {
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
        aria-label="Decrease"
        disabled={value <= min}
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
        aria-label="Increase"
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + step))}
      >
        <Plus />
      </AppButton>
    </div>
  );
}
