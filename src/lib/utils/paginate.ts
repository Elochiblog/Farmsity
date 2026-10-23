export interface Paged<T> {
  items: T[];
  total: number;
  /** 1-based, clamped to 1…pageCount (so ?page=99 shows the last page) */
  page: number;
  pageCount: number;
  /** Index of the first item on this page */
  start: number;
}

/** One page of a list. Works on the server (searchParams) and in the browser (usePagedList). */
export function paginate<T>(items: readonly T[], page: number, pageSize: number): Paged<T> {
  const total = items.length;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const current = Math.min(Math.max(1, Math.floor(page) || 1), pageCount);
  const start = (current - 1) * pageSize;
  return { items: items.slice(start, start + pageSize), total, page: current, pageCount, start };
}

/** "7 orders" on a single page, "Showing 11–20 of 42 orders" when paged. */
export function pageSummary(
  { items, total, start, pageCount }: Paged<unknown>,
  [one, many]: [string, string],
) {
  const noun = total === 1 ? one : many;
  if (pageCount <= 1) return `${total} ${noun}`;
  const range = items.length === 1 ? `${start + 1}` : `${start + 1}–${start + items.length}`;
  return `Showing ${range} of ${total} ${noun}`;
}
