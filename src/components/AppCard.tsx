import { useId } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface AppCardProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  children: React.ReactNode;
  /** Optional header row; a titled card is labelled by its heading for screen readers */
  title?: React.ReactNode;
  /** Green icon before the title ("Notifications", "Payout account") */
  icon?: LucideIcon;
  action?: React.ReactNode;
  padding?: 'none' | 'sm' | 'md';
  className?: string;
  as?: 'div' | 'section' | 'article';
}

const PADDING = { none: '', sm: 'p-4', md: 'p-4 sm:p-6' };

/** White surface with the brand radius, border and shadow. */
export default function AppCard({
  children,
  title,
  icon: Icon,
  action,
  padding = 'md',
  className,
  as: Tag = 'div',
  ...rest
}: AppCardProps) {
  const headingId = useId();
  return (
    <Tag
      aria-labelledby={title ? headingId : undefined}
      className={cn('rounded-card border bg-surface shadow-xs', PADDING[padding], className)}
      {...rest}
    >
      {(title || action) && (
        <div className="mb-4 flex items-center justify-between gap-3">
          {title && (
            <h2 id={headingId} className="b1-b flex items-center gap-2">
              {Icon && <Icon className="size-5 shrink-0 text-primary" aria-hidden />}
              {title}
            </h2>
          )}
          {action}
        </div>
      )}
      {children}
    </Tag>
  );
}
