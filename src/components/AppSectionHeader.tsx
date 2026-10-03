import { cn } from '@/lib/utils';

export interface AppSectionHeaderProps {
  eyebrow?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  align?: 'start' | 'center';
  className?: string;
}

/** Section title row: eyebrow ("FRESH TODAY") and/or title + optional action ("See all"). */
export default function AppSectionHeader({
  eyebrow,
  title,
  description,
  action,
  align = 'start',
  className,
}: AppSectionHeaderProps) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-end justify-between gap-3',
        align === 'center' && 'flex-col items-center text-center',
        className,
      )}
    >
      <div className={cn('space-y-1.5', align === 'center' && 'max-w-2xl')}>
        {eyebrow && <p className="eyebrow text-primary">{eyebrow}</p>}
        {title && <h2 className="h4-b">{title}</h2>}
        {description && <p className="b1-r text-ts">{description}</p>}
      </div>
      {action}
    </div>
  );
}
