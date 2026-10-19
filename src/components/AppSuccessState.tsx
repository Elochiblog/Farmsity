import { CircleCheck, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

/** Centred result screen — order placed, feedback sent, payment done. */
export default function AppSuccessState({
  icon: Icon = CircleCheck,
  title,
  description,
  children,
  actions,
  className,
}: {
  icon?: LucideIcon;
  title: string;
  description?: React.ReactNode;
  /** Extra content under the description (e.g. a delivery card) */
  children?: React.ReactNode;
  /** Buttons */
  actions?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'mx-auto flex max-w-xl animate-in flex-col items-center py-6 text-center duration-500 fade-in sm:py-10',
        className,
      )}
    >
      <span className="flex size-20 items-center justify-center rounded-full bg-primary-light">
        <Icon className="size-10 text-primary" aria-hidden />
      </span>
      <h1 className="h2-b mt-6 text-balance text-text">{title}</h1>
      {description && <div className="b1-r mt-3 text-pretty text-ts">{description}</div>}
      {children && <div className="mt-8 w-full">{children}</div>}
      {actions && (
        <div className="mt-6 flex w-full flex-col items-center gap-3 sm:w-auto">{actions}</div>
      )}
    </div>
  );
}
