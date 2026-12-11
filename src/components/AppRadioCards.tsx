'use client';

import { useRef } from 'react';
import { CircleCheck, type LucideIcon } from 'lucide-react';
import AppIconTile from '@/components/AppIconTile';
import { cn } from '@/lib/utils';

export interface AppRadioCardOption<T extends string> {
  value: T;
  label: string;
  description?: string;
  icon?: LucideIcon;
}

/** Full-width selectable rows (payment method, account type). Radiogroup with arrow-key support. */
export default function AppRadioCards<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  size = 'md',
  className,
}: {
  options: readonly AppRadioCardOption<T>[];
  /** Nothing chosen yet: undefined (the first card takes keyboard focus) */
  value: T | undefined;
  onChange: (value: T) => void;
  ariaLabel: string;
  /** lg = big cards with an icon tile and a radio dot (sign-up account type) */
  size?: 'md' | 'lg';
  className?: string;
}) {
  const focusIndex = Math.max(
    0,
    options.findIndex((o) => o.value === value),
  );
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const move = (from: number, dir: 1 | -1) => {
    const i = (from + dir + options.length) % options.length;
    onChange(options[i].value);
    refs.current[i]?.focus();
  };

  return (
    <div role="radiogroup" aria-label={ariaLabel} className={cn('space-y-3', className)}>
      {options.map((o, i) => {
        const checked = o.value === value;
        const Icon = o.icon;
        return (
          <button
            key={o.value}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={i === focusIndex ? 0 : -1}
            onClick={() => onChange(o.value)}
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
              'flex w-full cursor-pointer items-center text-left transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-primary/30',
              size === 'lg'
                ? 'gap-4 rounded-card border-2 p-4 sm:gap-5 sm:p-5'
                : 'gap-3 rounded-btn-radius border-2 px-4 py-3.5',
              checked
                ? 'border-primary bg-primary-light text-primary'
                : 'border-stroke bg-white text-text hover:border-primary/30',
            )}
          >
            {size === 'lg' ? (
              <>
                {Icon && <AppIconTile icon={Icon} tone={checked ? 'solid' : 'green'} size="lg" />}
                <span className="min-w-0 flex-1">
                  <span className="b1-b block text-text sm:text-lg">{o.label}</span>
                  {o.description && (
                    <span className="b2-r mt-1 block text-ts">{o.description}</span>
                  )}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    'flex size-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
                    checked ? 'border-primary bg-primary' : 'border-stroke-strong bg-white',
                  )}
                >
                  {checked && <span className="size-2.5 rounded-full bg-white" />}
                </span>
              </>
            ) : (
              <>
                {Icon && (
                  <Icon
                    className={cn('size-5 shrink-0', checked ? 'text-primary' : 'text-ts')}
                    aria-hidden
                  />
                )}
                <span className="min-w-0 flex-1">
                  <span className="b2-b block">{o.label}</span>
                  {o.description && <span className="f1-r block text-ts">{o.description}</span>}
                </span>
                {checked && <CircleCheck className="size-5 shrink-0 text-primary" aria-hidden />}
              </>
            )}
          </button>
        );
      })}
    </div>
  );
}
