import { cn } from '@/lib/utils';

/**
 * Bordered, divided list in a card — order rows, history, the phone cards of an <AppTable>.
 * Children are the <li> rows.
 */
export default function AppList({ children, className, ...rest }: React.ComponentProps<'ul'>) {
  return (
    <ul
      className={cn('divide-y overflow-hidden rounded-card border bg-surface shadow-xs', className)}
      {...rest}
    >
      {children}
    </ul>
  );
}
