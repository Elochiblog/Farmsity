import { CircleAlert } from 'lucide-react';

/** Form-level error on auth screens ("Email or password is incorrect."). Announced to screen readers. */
export default function FormAlert({ children }: { children: React.ReactNode }) {
  return (
    <p
      role="alert"
      className="b2-r flex items-start gap-2 rounded-xl border border-error/30 bg-error-light px-3.5 py-3 text-error"
    >
      <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
      <span>{children}</span>
    </p>
  );
}
