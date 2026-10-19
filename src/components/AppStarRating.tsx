'use client';

import { useRef, useState } from 'react';
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

const LABELS = ['Poor', 'Fair', 'Good', 'Very good', 'Excellent'];

/**
 * Interactive 1–5 star input (radiogroup). Hover previews, arrow keys change the value.
 * For read-only ratings use AppRating.
 */
export default function AppStarRating({
  value,
  onChange,
  label,
  disabled,
  size = 'md',
  className,
}: {
  value: number;
  onChange: (value: number) => void;
  /** Accessible name, e.g. "Rate Roma Tomatoes" */
  label: string;
  disabled?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}) {
  const [hover, setHover] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const shown = hover || value;

  const set = (n: number) => {
    onChange(n);
    refs.current[n - 1]?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn('inline-flex items-center gap-0.5', disabled && 'opacity-40', className)}
      onMouseLeave={() => setHover(0)}
    >
      {LABELS.map((name, i) => {
        const n = i + 1;
        return (
          <button
            key={n}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={value === n}
            aria-label={`${n} star${n > 1 ? 's' : ''} — ${name}`}
            disabled={disabled}
            tabIndex={value ? (value === n ? 0 : -1) : n === 1 ? 0 : -1}
            onMouseEnter={() => setHover(n)}
            onClick={() => onChange(n)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
                e.preventDefault();
                set(Math.min(5, (value || 0) + 1));
              }
              if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
                e.preventDefault();
                set(Math.max(1, (value || 2) - 1));
              }
            }}
            className="cursor-pointer rounded-md p-0.5 outline-none focus-visible:ring-[3px] focus-visible:ring-gold/40 disabled:cursor-not-allowed"
          >
            <Star
              aria-hidden
              className={cn(
                'transition-colors',
                size === 'sm' ? 'size-5' : 'size-6 sm:size-7',
                n <= shown ? 'fill-gold text-gold' : 'fill-transparent text-stroke-strong',
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
