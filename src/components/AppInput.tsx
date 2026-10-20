import { useId } from 'react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export interface AppInputProps extends React.ComponentProps<'input'> {
  label?: string;
  error?: string;
  hint?: string;
  /** Fixed prefix box, e.g. "+234" */
  startAddon?: React.ReactNode;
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
          <Input
            id={inputId}
            aria-invalid={!!error || undefined}
            aria-describedby={describedBy}
            className={cn(endAdornment && 'pr-12', className)}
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
