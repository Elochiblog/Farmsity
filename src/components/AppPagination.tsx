import Link from 'next/link';
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export interface AppPaginationProps {
  page: number;
  pageCount: number;
  /** Builds the URL for a page, e.g. (p) => `/farmers?page=${p}` */
  hrefFor: (page: number) => string;
  className?: string;
}

/** Page numbers to show: first, last, current ±1, with gaps as 'gap'. */
function pageItems(page: number, pageCount: number): (number | 'gap')[] {
  const pages = new Set([1, pageCount, page - 1, page, page + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= pageCount).sort((a, b) => a - b);
  return sorted.flatMap((p, i) => (i > 0 && p - sorted[i - 1] > 1 ? ['gap' as const, p] : [p]));
}

/** URL-driven pagination (server-rendered links — shareable, crawlable, back-button friendly). */
export default function AppPagination({ page, pageCount, hrefFor, className }: AppPaginationProps) {
  if (pageCount <= 1) return null;
  const arrow = 'gap-1 px-3';
  const disabled = 'pointer-events-none opacity-40';

  return (
    <nav aria-label="Pagination" className={cn('flex justify-center', className)}>
      <ul className="flex items-center gap-1 sm:gap-1.5">
        <li>
          <Link
            href={hrefFor(page - 1)}
            aria-label="Previous page"
            aria-disabled={page === 1}
            tabIndex={page === 1 ? -1 : undefined}
            className={cn(buttonVariants({ variant: 'ghost' }), arrow, page === 1 && disabled)}
          >
            <ChevronLeft />
            <span className="hidden sm:inline">Previous</span>
          </Link>
        </li>
        {pageItems(page, pageCount).map((p, i) =>
          p === 'gap' ? (
            <li
              key={`gap-${i}`}
              aria-hidden
              className="flex size-10 items-center justify-center text-ts"
            >
              <MoreHorizontal className="size-4" />
            </li>
          ) : (
            <li key={p}>
              <Link
                href={hrefFor(p)}
                aria-label={`Page ${p}`}
                aria-current={p === page ? 'page' : undefined}
                className={cn(
                  buttonVariants({ variant: p === page ? 'default' : 'ghost', size: 'icon' }),
                  'num',
                )}
              >
                {p}
              </Link>
            </li>
          ),
        )}
        <li>
          <Link
            href={hrefFor(page + 1)}
            aria-label="Next page"
            aria-disabled={page === pageCount}
            tabIndex={page === pageCount ? -1 : undefined}
            className={cn(
              buttonVariants({ variant: 'ghost' }),
              arrow,
              page === pageCount && disabled,
            )}
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight />
          </Link>
        </li>
      </ul>
    </nav>
  );
}
