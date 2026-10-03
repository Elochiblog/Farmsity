import { Sprout, type LucideIcon } from 'lucide-react';
import AppIconTile from '@/components/AppIconTile';
import { cn } from '@/lib/utils';

export interface AppEmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

/** Empty lists, no results, not-built-yet sections. */
export default function AppEmptyState({
  icon = Sprout,
  title,
  description,
  action,
  className,
}: AppEmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center gap-3 rounded-card border border-dashed bg-surface px-6 py-12 text-center',
        className,
      )}
    >
      <AppIconTile icon={icon} size="lg" />
      <h2 className="h6-b">{title}</h2>
      {description && <p className="b2-r max-w-md text-ts">{description}</p>}
      {action}
    </div>
  );
}
