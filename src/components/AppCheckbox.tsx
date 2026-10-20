import { useId } from 'react';
import { Check } from 'lucide-react';

export interface AppCheckboxProps extends Omit<React.ComponentProps<'input'>, 'type'> {
  label: React.ReactNode;
  error?: string;
}

/** Checkbox + clickable label (the whole row is the tap target). Works with react-hook-form `register()`. */
export default function AppCheckbox({ label, error, id, className, ...props }: AppCheckboxProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <div className={className}>
      <label
        htmlFor={inputId}
        className="group b2-r flex cursor-pointer items-start gap-3 rounded-lg py-1 text-text"
      >
        <span className="relative mt-0.5 flex size-5 shrink-0">
          <input
            id={inputId}
            type="checkbox"
            aria-invalid={!!error || undefined}
            aria-describedby={error ? `${inputId}-error` : undefined}
            className="peer size-5 cursor-pointer appearance-none rounded-md border-2 border-stroke-strong bg-white transition-colors checked:border-primary checked:bg-primary focus-visible:ring-[3px] focus-visible:ring-primary/30 focus-visible:outline-none aria-invalid:border-error"
            {...props}
          />
          <Check
            className="pointer-events-none absolute inset-0 m-auto size-3.5 text-white opacity-0 peer-checked:opacity-100"
            strokeWidth={3}
            aria-hidden
          />
        </span>
        <span className="min-w-0">{label}</span>
      </label>
      {error && (
        <p id={`${inputId}-error`} role="alert" className="f1-m mt-1 ml-8 text-error">
          {error}
        </p>
      )}
    </div>
  );
}
