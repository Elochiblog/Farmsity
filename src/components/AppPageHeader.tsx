import { cn } from '@/lib/utils';

export interface AppPageHeaderProps {
  overline?: React.ReactNode;
  title: React.ReactNode;
  badge?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}

/** Top of every dashboard page: overline, big title, actions (stack on mobile). */
export default function AppPageHeader({
  overline,
  title,
  badge,
  actions,
  className,
}: AppPageHeaderProps) {
  return (
    <header
      className={cn('flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between', className)}
    >
      <div className="min-w-0 space-y-1">
        {overline && <p className="b2-r text-ts">{overline}</p>}
        <h1 className="h3-b break-words">{title}</h1>
        {badge}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2 sm:justify-end">{actions}</div>}
    </header>
  );
}
