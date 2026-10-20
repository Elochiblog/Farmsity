'use client';

import { useId } from 'react';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';

/** Farmer produce on/off toggle — "Available / Unavailable". */
export default function AppAvailabilityToggle({
  checked,
  onCheckedChange,
  label,
  className,
}: {
  checked: boolean;
  onCheckedChange: (v: boolean) => void;
  /** What's being toggled, for screen readers ("Roma Tomatoes") */
  label?: string;
  className?: string;
}) {
  const id = useId();
  return (
    <div className={cn('inline-flex items-center gap-2', className)}>
      <Switch id={id} checked={checked} onCheckedChange={onCheckedChange} />
      <label htmlFor={id} className={cn('b2-b', checked ? 'text-primary' : 'text-ts')}>
        {checked ? 'Available' : 'Unavailable'}
        {label && <span className="sr-only"> · {label}</span>}
      </label>
    </div>
  );
}
