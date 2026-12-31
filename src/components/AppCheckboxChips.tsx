'use client';

import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface AppCheckboxChipsProps<T extends string> {
  options: readonly T[];
  value: readonly T[];
  onChange: (value: T[]) => void;
  /** Visible group label */
  label: string;
  hint?: string;
  error?: string;
  /** Larger, taller chips (sign-up) */
  size?: 'md' | 'lg';
  legendClassName?: string;
  /** Visible chip text, e.g. "Monday" → "Mon" (the full option is read to screen readers) */
  formatLabel?: (option: T) => string;
  /** The chip's text when the options are keys, e.g. "leafy_greens" → "Leafy greens" */
  optionLabel?: (option: T) => string;
  className?: string;
}

/** Pill-shaped multi-select for short fixed lists (delivery days). Each chip is a real checkbox. */
export default function AppCheckboxChips<T extends string>({
  options,
  value,
  onChange,
  label,
  hint,
  error,
  size = 'md',
  legendClassName,
  formatLabel,
  optionLabel,
  className,
}: AppCheckboxChipsProps<T>) {
  const toggle = (o: T) =>
    // Keep the options' order, not the click order
    onChange(options.filter((x) => (x === o ? !value.includes(o) : value.includes(x))));

  return (
    <fieldset className={cn('space-y-2', className)} aria-invalid={!!error || undefined}>
      <legend className={cn('b2-b mb-1.5 text-text', legendClassName)}>{label}</legend>
      {hint && <p className="f1-r -mt-1 text-ts">{hint}</p>}
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const checked = value.includes(o);
          return (
            <label
              key={o}
              className={cn(
                'b2-m inline-flex cursor-pointer',
                size === 'lg' ? 'min-h-11 sm:text-base' : 'min-h-10',
                'items-center gap-1.5 rounded-full border-2 px-4 py-1.5 transition-colors select-none has-focus-visible:ring-[3px] has-focus-visible:ring-primary/30',
                checked
                  ? 'border-primary bg-primary-light text-primary'
                  : 'border-stroke bg-white text-text hover:border-primary/30',
              )}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggle(o)}
                aria-label={formatLabel ? (optionLabel?.(o) ?? o) : undefined}
                className="sr-only"
              />
              {checked && (
                <Check
                  className={size === 'lg' ? 'size-4' : 'size-3.5'}
                  strokeWidth={3}
                  aria-hidden
                />
              )}
              {formatLabel ? <span aria-hidden>{formatLabel(o)}</span> : (optionLabel?.(o) ?? o)}
            </label>
          );
        })}
      </div>
      {error && (
        <p role="alert" className="f1-m text-error">
          {error}
        </p>
      )}
    </fieldset>
  );
}
