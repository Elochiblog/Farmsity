import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface AppPageHeaderProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  /** Phones: round back button before the title, for pages opened from another one */
  backHref?: string;
  /** Buttons on the right from `sm` (stacked under the title on phones) */
  actions?: React.ReactNode;
  actionsClassName?: string;
  className?: string;
}

/**
 * Top of every dashboard page (buyer, farmer and Ops): big title, subtitle, actions.
 * Pages own their header, so it stays the same whether or not the portal has a top bar.
 */
export default function AppPageHeader({
  title,
  subtitle,
  backHref,
  actions,
  actionsClassName,
  className,
}: AppPageHeaderProps) {
  return (
    <header
      className={cn('flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between', className)}
    >
      <div className="min-w-0 space-y-1.5 lg:space-y-2">
        <div className="flex items-center gap-3">
          {backHref && (
            <Link
              href={backHref}
              aria-label="Back"
              className="flex size-11 shrink-0 items-center justify-center rounded-full border bg-white text-text transition-colors hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-primary/30 focus-visible:outline-none lg:hidden"
            >
              <ArrowLeft className="size-5" aria-hidden />
            </Link>
          )}
          <h1 className="h4-b wrap-break-word text-text lg:text-[2.5rem] lg:leading-[1.15] lg:tracking-tight">
            {title}
          </h1>
        </div>
        {subtitle && <div className="b1-r text-ts lg:text-lg">{subtitle}</div>}
      </div>
      {actions && (
        <div className={cn('flex shrink-0 flex-wrap items-center gap-2', actionsClassName)}>
          {actions}
        </div>
      )}
    </header>
  );
}
