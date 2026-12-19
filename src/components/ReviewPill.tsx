'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Eye, X } from 'lucide-react';
import { reviewAs } from '@/lib/review/review.config';

const LINK = 'rounded-full px-2 py-1.5 underline underline-offset-2 hover:bg-white/15';

/**
 * Review copy only: says the data is a sample and links back to the list of pages. On buyer pages
 * it also switches between the home and business demo accounts. Can be tucked away.
 */
export default function ReviewPill() {
  const pathname = usePathname();
  const [open, setOpen] = useState(true);
  if (pathname === '/review') return null;

  return (
    <aside
      aria-label="Review copy"
      className="f1-m fixed right-3 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-50 flex max-w-[calc(100vw-1.5rem)] items-center rounded-full bg-text p-1 text-white shadow-lg lg:bottom-4 print:hidden"
    >
      {open ? (
        <>
          <span className="px-2.5 py-1.5">Sample data</span>
          {/* Plain links: prefetching /review/as would switch the demo buyer */}
          {pathname.startsWith('/buyer') && (
            <>
              <a href={reviewAs('household', pathname)} className={LINK}>
                Home
              </a>
              <a href={reviewAs('business', pathname)} className={LINK}>
                Business
              </a>
            </>
          )}
          <a href="/review" className={LINK}>
            All pages
          </a>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Hide the review bar"
            className="rounded-full p-2 hover:bg-white/15"
          >
            <X className="size-4" aria-hidden />
          </button>
        </>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Show the review bar"
          className="rounded-full p-2 hover:bg-white/15"
        >
          <Eye className="size-4" aria-hidden />
        </button>
      )}
    </aside>
  );
}
