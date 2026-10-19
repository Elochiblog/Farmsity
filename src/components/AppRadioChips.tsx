'use client';

import { useRef } from 'react';
import { cn } from '@/lib/utils';

export interface AppRadioChipsProps<T extends string> {
  options: readonly T[] | readonly { value: T; label: React.ReactNode; disabled?: boolean }[];
  value: T | undefined;
  onChange: (value: T) => void;
  ariaLabel: string;
  error?: string;
  className?: string;
}

/**
 * Pill-shaped single choice (delivery windows, sizes, quick filters).
 * Proper radiogroup: one tab stop, arrow keys move + select.
 */
export default function AppRadioChips<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  error,
  className,
}: AppRadioChipsProps<T>) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const opts = options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o)) as {
    value: T;
    label: React.ReactNode;
    disabled?: boolean;
  }[];
  const focusIndex = Math.max(
    0,
    opts.findIndex((o) => o.value === value),
  );

  const move = (from: number, dir: 1 | -1) => {
    for (let step = 1; step <= opts.length; step++) {
      const i = (from + dir * step + opts.length) % opts.length;
      if (!opts[i].disabled) {
        onChange(opts[i].value);
        refs.current[i]?.focus();
        return;
      }
    }
  };

  return (
    <div className={className}>
      <div
        role="radiogroup"
        aria-label={ariaLabel}
        aria-invalid={!!error || undefined}
        className="flex flex-wrap gap-2"
      >
        {opts.map((o, i) => {
          const checked = o.value === value;
          return (
            <button
              key={o.value}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="radio"
              aria-checked={checked}
              disabled={o.disabled}
              tabIndex={i === focusIndex ? 0 : -1}
              onClick={() => onChange(o.value)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                  e.preventDefault();
                  move(i, 1);
                }
                if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                  e.preventDefault();
                  move(i, -1);
                }
              }}
              className={cn(
                'b2-m num cursor-pointer rounded-btn-radius border-2 px-4 py-2.5 transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-primary/30 disabled:cursor-not-allowed disabled:opacity-40',
                checked
                  ? 'border-primary bg-primary-light font-semibold text-primary'
                  : 'border-stroke bg-white text-text hover:border-primary/30',
              )}
            >
              {o.label}
            </button>
          );
        })}
      </div>
      {error && (
        <p role="alert" className="f1-m mt-2 text-error">
          {error}
        </p>
      )}
    </div>
  );
}
