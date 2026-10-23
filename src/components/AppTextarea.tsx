import { useId } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

export interface AppTextareaProps extends React.ComponentProps<'textarea'> {
  label?: string;
  error?: string;
  hint?: string;
  containerClassName?: string;
}

/** Label + textarea + hint/error — the multi-line sibling of AppInput. */
export default function AppTextarea({
  label,
  error,
  hint,
  id,
  containerClassName,
  ...props
}: AppTextareaProps) {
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
      <Textarea
        id={inputId}
        aria-invalid={!!error || undefined}
        aria-describedby={describedBy}
        {...props}
      />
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
