import { useId } from 'react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export interface AppInputProps extends React.ComponentProps<'input'> {
  label?: string;
  error?: string;
  hint?: string;
  /** Fixed prefix box, e.g. "+234" */
  startAddon?: React.ReactNode;
  /** Prefix inside the field (auth screens' "+234") — `startAddon` is the boxed version */
  prefix?: string;
  /** lg = the taller field used on sign-in / sign-up */
  inputSize?: 'md' | 'lg';
  /** Button/icon inside the right edge of the input, e.g. show/hide password */
  endAdornment?: React.ReactNode;
  containerClassName?: string;
}

/** Label + input + hint/error, wired for accessibility. Works with react-hook-form `register()`. */
export default function AppInput({
  label,
  error,
  hint,
  startAddon,
  prefix,
  inputSize = 'md',
  endAdornment,
  id,
  containerClassName,
  className,
  ...props
}: AppInputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const describedBy = error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined;

  return (
    <div className={cn('space-y-1.5', containerClassName)}>
      {label && (
        <label htmlFor={inputId} className="b2-b block text-text">
          {label}
        </label>
      )}
      <div className="flex gap-2">
        {startAddon && (
          <span className="b2-b inline-flex h-11 shrink-0 items-center rounded-input-radius border bg-muted px-3 text-ts">
            {startAddon}
          </span>
        )}
        <div className="relative min-w-0 flex-1">
          {prefix && (
            <span
              aria-hidden
              className={cn(
                'pointer-events-none absolute inset-y-0 left-0 flex items-center text-text',
                inputSize === 'lg' ? 'pl-4 text-base' : 'pl-3.5 text-base md:text-sm',
              )}
            >
              {prefix}
            </span>
          )}
          <Input
            id={inputId}
            aria-invalid={!!error || undefined}
            aria-describedby={describedBy}
            className={cn(
              inputSize === 'lg' && 'h-13 rounded-xl px-4 text-base md:text-base',
              prefix && (inputSize === 'lg' ? 'pl-16' : 'pl-14'),
              endAdornment && 'pr-12',
              className,
            )}
            {...props}
          />
          {endAdornment && (
            <div className="absolute inset-y-0 right-1 flex items-center">{endAdornment}</div>
          )}
        </div>
      </div>
      {error ? (
        <p id={`${inputId}-error`} role="alert" className="f1-m text-error">
          {error}
        </p>
      ) : hint ? (
        <p id={`${inputId}-hint`} className="f1-r text-ts">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
