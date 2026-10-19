'use client';

import { useRef } from 'react';
import { CircleCheck, type LucideIcon } from 'lucide-react';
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
  className,
}: {
  options: readonly AppRadioCardOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  className?: string;
}) {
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
            tabIndex={checked ? 0 : -1}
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
              'flex w-full cursor-pointer items-center gap-3 rounded-btn-radius border-2 px-4 py-3.5 text-left transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-primary/30',
              checked
                ? 'border-primary bg-primary-light text-primary'
                : 'border-stroke bg-white text-text hover:border-primary/30',
            )}
          >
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
          </button>
        );
      })}
    </div>
  );
}
