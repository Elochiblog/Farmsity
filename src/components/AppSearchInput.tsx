import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export interface AppSearchInputProps extends Omit<
  React.ComponentProps<'input'>,
  'value' | 'onChange' | 'type' | 'className'
> {
  value: string;
  onChange: (value: string) => void;
  /** Accessible name, e.g. "Search orders" */
  ariaLabel: string;
  /** field → page search (Browse, Ops lists); pill → compact top-bar search */
  variant?: 'field' | 'pill';
  className?: string;
}

const VARIANT = {
  field: {
    input: 'h-12 bg-white pr-10 pl-11',
    icon: 'left-4',
    clear: 'right-3 hover:bg-muted',
    x: 'size-4',
  },
  pill: {
    input:
      'h-10 rounded-full border-transparent bg-muted pr-9 pl-10 focus-visible:border-primary focus-visible:bg-white',
    icon: 'left-3.5',
    clear: 'right-2.5 hover:bg-white',
    x: 'size-3.5',
  },
};

/**
 * Search field with a magnifier and a clear (×) button — Browse, Ops lists, the buyer top bar.
 * Extra input props (role, aria-*, onKeyDown…) pass through for comboboxes.
 */
export default function AppSearchInput({
  value,
  onChange,
  placeholder,
  ariaLabel,
  variant = 'field',
  className,
  ...inputProps
}: AppSearchInputProps) {
  const v = VARIANT[variant];
  return (
    <div className={cn('relative', className)}>
      <Search
        className={cn(
          'pointer-events-none absolute top-1/2 size-4 -translate-y-1/2 text-ts',
          v.icon,
        )}
        aria-hidden
      />
      <Input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className={cn(v.input, '[&::-webkit-search-cancel-button]:hidden')}
        {...inputProps}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className={cn(
            'absolute top-1/2 -translate-y-1/2 rounded-full p-1 text-ts hover:text-text',
            v.clear,
          )}
        >
          <X className={v.x} aria-hidden />
        </button>
      )}
    </div>
  );
}
