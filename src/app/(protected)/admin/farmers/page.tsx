import type { Metadata } from 'next';
import AppFarmerCard from '@/components/AppFarmerCard';
import AppPagination from '@/components/AppPagination';
import AppSectionHeader from '@/components/AppSectionHeader';
import { PAGE_SIZES } from '@/lib/constants';
import { farmCounts } from '@/lib/delivery/routes';
import { farmers, getFarmersPage } from '@/lib/data/mock.data';
import FarmerVerificationBoard from './components/FarmerVerificationBoard';

export const metadata: Metadata = { title: 'Farmer verification' };

/** Verification board (client) + the roster of farmers already selling (server, paginated by URL). */
export default async function FarmerVerificationPage({
  searchParams,
}: PageProps<'/admin/farmers'>) {
  const params = await searchParams;
  const verified = getFarmersPage(Number(params.page) || 1, PAGE_SIZES.verifiedFarmers);
  const verifiedHref = (p: number) => {
    const next = new URLSearchParams();
    if (p > 1) next.set('page', String(p));
    return `/admin/farmers${next.size ? `?${next}` : ''}#verified`;
  };
  const counts = farmCounts(farmers.filter((f) => f.verified).map((f) => f.location));

  return (
    <div className="space-y-10">
      {/* `?new=1` (dashboard "Add applicant") opens the application form straight away */}
      <FarmerVerificationBoard startOpen={params.new === '1'} />

      <section id="verified" className="scroll-mt-24 space-y-4">
        <AppSectionHeader title={`Farmers selling now (${verified.total})`} />
        <dl className="grid gap-3 sm:grid-cols-2">
          {(
            [
              ['By state', counts.states],
              ['By pickup route', counts.routes],
            ] as const
          ).map(([title, rows]) => (
            <div key={title} className="rounded-card border bg-white p-4">
              <dt className="f1-b tracking-wide text-ts uppercase">{title}</dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {rows.map(([name, n]) => (
                  <span
                    key={name}
                    className="b2-m rounded-full bg-primary-light px-3 py-1 text-primary"
                  >
                    {name} <span className="num">{n}</span>
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
        <ul className="grid gap-3 sm:gap-4 lg:grid-cols-2">
          {verified.items.map((f) => (
            <li key={f.id}>
              <AppFarmerCard farmer={f} variant="tile" className="h-full" />
            </li>
          ))}
        </ul>
        <AppPagination
          page={verified.page}
          pageCount={verified.pageCount}
          hrefFor={verifiedHref}
          className="pt-2"
        />
      </section>
    </div>
  );
}
