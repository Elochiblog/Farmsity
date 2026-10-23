import { cn } from '@/lib/utils';

export interface AppTableColumn<T> {
  header: string;
  cell: (row: T) => React.ReactNode;
  /** "end" for money and actions */
  align?: 'start' | 'end';
  /** Screen-reader-only header, e.g. "Actions" */
  hideHeader?: boolean;
  /** Classes for this column's cells, e.g. "num b2-b text-text" */
  className?: string;
}

const STACK = {
  md: { cards: 'md:hidden', table: 'hidden md:block' },
  lg: { cards: 'lg:hidden', table: 'hidden lg:block' },
  xl: { cards: 'xl:hidden', table: 'hidden xl:block' },
} as const;

export interface AppTableProps<T> {
  /** Screen-reader caption, e.g. "All orders" */
  caption: string;
  rows: readonly T[];
  rowKey: (row: T) => string;
  /** The first column is the row header (`<th scope="row">`, bold unless its content sets a weight) */
  columns: AppTableColumn<T>[];
  /**
   * Shown instead of the table below `stackBelow` — usually an <AppList> of rows.
   * Without it the table scrolls sideways inside its card on narrow screens.
   */
  cards?: React.ReactNode;
  /** Where the table takes over from `cards`. Pick `xl` when the sidebar leaves too little room. */
  stackBelow?: keyof typeof STACK;
  className?: string;
}

/** Data table in a card: uppercase header, divided rows, stacked cards on small screens. */
export default function AppTable<T>({
  caption,
  rows,
  rowKey,
  columns,
  cards,
  stackBelow = 'md',
  className,
}: AppTableProps<T>) {
  const end = (c: AppTableColumn<T>) => c.align === 'end' && 'text-right';
  return (
    <div className={className}>
      {cards && <div className={STACK[stackBelow].cards}>{cards}</div>}
      <div
        className={cn(
          'overflow-x-auto rounded-card border bg-surface shadow-xs',
          cards && STACK[stackBelow].table,
        )}
      >
        <table className="w-full text-left">
          <caption className="sr-only">{caption}</caption>
          <thead className="border-b bg-muted/50">
            <tr className="f1-b tracking-wide text-ts uppercase">
              {columns.map((c) => (
                <th
                  key={c.header}
                  scope="col"
                  className={cn('px-5 py-3 font-bold whitespace-nowrap', end(c))}
                >
                  {c.hideHeader ? <span className="sr-only">{c.header}</span> : c.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {rows.map((row) => (
              <tr key={rowKey(row)} className="b2-r transition-colors hover:bg-muted/40">
                {columns.map((c, i) => {
                  const Cell = i === 0 ? 'th' : 'td';
                  return (
                    <Cell
                      key={c.header}
                      scope={i === 0 ? 'row' : undefined}
                      className={cn('px-5 py-3.5', end(c), c.className)}
                    >
                      {c.cell(row)}
                    </Cell>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
