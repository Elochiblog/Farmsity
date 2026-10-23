'use client';

import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';

export interface AppSwitchRowProps {
  label: string;
  hint?: React.ReactNode;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  /** "list" → plain row for a divided list (settings cards); "boxed" → bordered row inside a form */
  variant?: 'list' | 'boxed';
  className?: string;
}

/** Label + hint on the left, switch on the right; the whole row toggles. */
export default function AppSwitchRow({
  label,
  hint,
  checked,
  onCheckedChange,
  disabled,
  variant = 'list',
  className,
}: AppSwitchRowProps) {
  return (
    <label
      className={cn(
        'flex items-center justify-between gap-4',
        variant === 'boxed' ? 'rounded-btn-radius border px-4 py-3' : 'py-3',
        !disabled && 'cursor-pointer',
        className,
      )}
    >
      <span className="min-w-0">
        <span className="b2-b block text-text">{label}</span>
        {hint && <span className="f1-r block text-ts">{hint}</span>}
      </span>
      <Switch
        checked={checked}
        onCheckedChange={onCheckedChange}
        disabled={disabled}
        aria-label={label}
      />
    </label>
  );
}
