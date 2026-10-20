import { cn } from '@/lib/utils';

export interface AppCardProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  children: React.ReactNode;
  /** Optional header row */
  title?: React.ReactNode;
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
  action,
  padding = 'md',
  className,
  as: Tag = 'div',
  ...rest
}: AppCardProps) {
  return (
    <Tag
      className={cn('rounded-card border bg-surface shadow-xs', PADDING[padding], className)}
      {...rest}
    >
      {(title || action) && (
        <div className="mb-4 flex items-center justify-between gap-3">
          {title && <h2 className="b1-b">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </Tag>
  );
}
