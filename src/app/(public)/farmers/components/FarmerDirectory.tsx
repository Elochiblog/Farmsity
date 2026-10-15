import AppPagination from '@/components/AppPagination';
import AppPill from '@/components/AppPill';
import SectionWrapper from '@/components/SectionWrapper';
import { getFarmersPage } from '@/lib/data/mock.data';
import FarmerProfileCard from './FarmerProfileCard';

const PAGE_SIZE = 6;

/** Paged farmer directory — `page` comes from `?page=` in the URL. */
export default function FarmerDirectory({ page }: { page: number }) {
  const { items, total, page: current, pageCount } = getFarmersPage(page, PAGE_SIZE);
  const from = (current - 1) * PAGE_SIZE + 1;
  const to = from + items.length - 1;

  return (
    <SectionWrapper id="farmers" className="scroll-mt-20">
      <div className="flex flex-col gap-8 lg:gap-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="h2-b text-text">
              <span className="num">{total}</span> Verified {total === 1 ? 'Farmer' : 'Farmers'}
            </h2>
            {pageCount > 1 && (
              <p className="b2-r mt-1 text-ts">
                Showing <span className="num">{from}</span>–<span className="num">{to}</span> of{' '}
                <span className="num">{total}</span>
              </p>
            )}
          </div>
          <AppPill tone="verified" caps>
            All verified · {new Date().getFullYear()}
          </AppPill>
        </div>

        <ul className="grid gap-5 lg:grid-cols-2 lg:gap-6">
          {items.map((f) => (
            <li key={f.id} className="flex [&>article]:flex-1">
              <FarmerProfileCard farmer={f} />
            </li>
          ))}
        </ul>

        <AppPagination
          page={current}
          pageCount={pageCount}
          hrefFor={(p) => (p <= 1 ? '/farmers#farmers' : `/farmers?page=${p}#farmers`)}
        />
      </div>
    </SectionWrapper>
  );
}
