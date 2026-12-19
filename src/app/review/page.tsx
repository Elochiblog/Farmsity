import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import AppCard from '@/components/AppCard';
import AppLogo from '@/components/AppLogo';
import AppPill from '@/components/AppPill';
import { REVIEW } from '@/lib/review/review.config';
import { reviewGroups } from '@/lib/review/reviewPages';

export const metadata: Metadata = { title: 'Review copy' };

/** Start page of the team's review copy: every screen in one list. 404 on farmsity.com. */
export default function ReviewPage() {
  if (!REVIEW) notFound();
  return (
    <main className="min-h-dvh bg-background">
      <div className="container-site py-8 lg:py-12">
        <AppLogo className="h-7" />
        <h1 className="h2-b mt-8">Review copy</h1>
        <p className="b1-r mt-2 max-w-2xl text-ts">
          For the team only. People, orders and figures are samples, and nothing you do here reaches
          the live site.
        </p>
        <div className="mt-8 grid items-start gap-5 md:grid-cols-2 xl:grid-cols-3">
          {reviewGroups.map((group) => (
            <AppCard key={group.title} as="section" title={group.title}>
              <p className="b2-r -mt-2 text-ts">{group.description}</p>
              <ul className="mt-3 divide-y">
                {group.pages.map((page) => (
                  <li key={page.href}>
                    {/* Plain links: prefetching /review/as would switch the demo buyer */}
                    <a
                      href={page.href}
                      className="b2-m flex min-h-11 items-center gap-2 py-2 text-text hover:text-primary"
                    >
                      <span className="flex-1">{page.title}</span>
                      {page.outdated && <AppPill tone="warning">Not updated yet</AppPill>}
                      <ChevronRight className="size-4 shrink-0 text-ts" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </AppCard>
          ))}
        </div>
      </div>
    </main>
  );
}
