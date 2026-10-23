'use client';

import { cn } from '@/lib/utils';

export interface SegmentOption<T extends string> {
  value: T;
  label: string;
  icon?: React.ReactNode;
}

export interface AppSegmentedControlProps<T extends string> {
  options: SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  disabled?: boolean;
  /** Stretch to the container width (forms) */
  fullWidth?: boolean;
  className?: string;
}

/** Two-to-four option toggle — "Household | Business", list/grid views, time ranges. */
export default function AppSegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  disabled,
  fullWidth,
  className,
}: AppSegmentedControlProps<T>) {
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={cn(
        // Labels never wrap; if they can't fit, the control scrolls sideways instead
        'max-w-full overflow-x-auto rounded-btn-radius bg-muted p-1',
        fullWidth ? 'flex w-full' : 'inline-flex',
        disabled && 'opacity-60',
        className,
      )}
    >
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          disabled={disabled}
          onClick={() => onChange(o.value)}
          className={cn(
            'inline-flex cursor-pointer items-center gap-1.5 rounded-[8px] transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-primary/30',
            // One look everywhere (matches sign-up); fullWidth only stretches it
            'b2-b min-h-10 shrink-0 justify-center px-4 py-2 whitespace-nowrap [&_svg]:size-4',
            fullWidth && 'flex-1 px-2',
            value === o.value
              ? 'bg-primary text-white shadow-xs'
              : 'text-ts hover:bg-white/60 hover:text-text',
          )}
        >
          {o.icon}
          {o.label}
        </button>
      ))}
    </div>
  );
}
