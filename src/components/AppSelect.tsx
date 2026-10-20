import { useId } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface AppSelectProps extends Omit<React.ComponentProps<'select'>, 'children'> {
  label?: string;
  options: readonly string[] | readonly { value: string; label: string }[];
  /** Empty first option, e.g. "Select your bank" */
  placeholder?: string;
  error?: string;
  hint?: string;
  containerClassName?: string;
}

/**
 * Label + native select + hint/error, styled like AppInput. Native on purpose: the phone's own picker
 * is the easiest to use on mobile. Works with react-hook-form `register()`.
 */
export default function AppSelect({
  label,
  options,
  placeholder,
  error,
  hint,
  id,
  containerClassName,
  className,
  ...props
}: AppSelectProps) {
  const autoId = useId();
  const selectId = id ?? autoId;
  const describedBy = error ? `${selectId}-error` : hint ? `${selectId}-hint` : undefined;
  const opts = options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o));

  return (
    <div className={cn('space-y-1.5', containerClassName)}>
      {label && (
        <label htmlFor={selectId} className="b2-b block text-text">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          id={selectId}
          aria-invalid={!!error || undefined}
          aria-describedby={describedBy}
          className={cn(
            'h-11 w-full min-w-0 cursor-pointer appearance-none rounded-input-radius border border-stroke bg-white py-1 pr-10 pl-3.5 text-base text-text shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-primary focus-visible:ring-[3px] focus-visible:ring-primary/30 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-error aria-invalid:ring-error/20 md:text-sm',
            'has-[option[value=""]:checked]:text-ts',
            className,
          )}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {opts.map((o) => (
            <option key={o.value} value={o.value} className="text-text">
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-ts"
          aria-hidden
        />
      </div>
      {error ? (
        <p id={`${selectId}-error`} role="alert" className="f1-m text-error">
          {error}
        </p>
      ) : hint ? (
        <p id={`${selectId}-hint`} className="f1-r text-ts">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
