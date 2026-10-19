import { cn } from '@/lib/utils';

/** Bordered list container for <AppOrderRow> items. */
export default function AppOrderList({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <ul
      className={cn('divide-y overflow-hidden rounded-card border bg-surface shadow-xs', className)}
    >
      {children}
    </ul>
  );
}
