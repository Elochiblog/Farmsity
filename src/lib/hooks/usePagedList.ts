'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { paginate } from '@/lib/utils';

/**
 * URL-driven paging for lists rendered in the browser. The page lives in `?page=` (or `param` when a
 * screen has two paged lists) and every other query param is kept, so filters survive paging.
 * Pass `anchor` (a section id) so the page links land on the list instead of the top of the page.
 * Use with <AppPagination hrefFor={paged.hrefFor} …>. Server pages use `paginate()` directly.
 */
export function usePagedList<T>(
  items: readonly T[],
  pageSize: number,
  { param = 'page', anchor }: { param?: string; anchor?: string } = {},
) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const paged = paginate(items, Number(searchParams.get(param)) || 1, pageSize);

  const hrefFor = (page: number) => {
    const next = new URLSearchParams(searchParams);
    if (page > 1) next.set(param, String(page));
    else next.delete(param);
    const qs = next.toString();
    return `${pathname}${qs ? `?${qs}` : ''}${anchor ? `#${anchor}` : ''}`;
  };

  return { ...paged, hrefFor };
}
