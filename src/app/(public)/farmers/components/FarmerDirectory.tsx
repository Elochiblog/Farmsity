import Link from 'next/link';
import AppPagination from '@/components/AppPagination';
import SectionWrapper from '@/components/SectionWrapper';
import { farmers } from '@/lib/data/mock.data';
import { paginate } from '@/lib/utils';
import { cn } from '@/lib/utils';
import type { Farmer } from '@/types/catalogue.types';
import FarmCard from '../../components/FarmCard';

const PAGE_SIZE = 6;

/** The filters: crops, then each kind of livestock */
export const FARM_FILTERS = [
  { value: 'all', label: 'All farms' },
  { value: 'crops', label: 'Crops' },
  { value: 'poultry', label: 'Poultry' },
  { value: 'eggs', label: 'Eggs' },
  { value: 'fish', label: 'Fish' },
  { value: 'goats', label: 'Goats' },
] as const;
export type FarmFilter = (typeof FARM_FILTERS)[number]['value'];

const matches = (f: Farmer, filter: FarmFilter) =>
  filter === 'all' ||
  (filter === 'crops' ? (f.produce?.length ?? 0) > 0 : (f.raises ?? []).includes(filter));

const hrefFor = (filter: FarmFilter, page = 1) => {
  const q = new URLSearchParams();
  if (filter !== 'all') q.set('type', filter);
  if (page > 1) q.set('page', String(page));
  const s = q.toString();
  return `/farmers${s ? `?${s}` : ''}#farms`;
};

/** The farm cards, filtered by `?type=` and paged by `?page=` (links, so it works without JavaScript). */
export default function FarmerDirectory({ page, filter }: { page: number; filter: FarmFilter }) {
  const shown = farmers.filter((f) => f.verified && matches(f, filter));
  const { items, page: current, pageCount } = paginate(shown, page, PAGE_SIZE);

  return (
    <SectionWrapper id="farms" className="scroll-mt-20">
      <div className="flex flex-col gap-6 lg:gap-8">
        <nav aria-label="Filter farms" className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <ul className="flex gap-2 sm:flex-wrap">
            {FARM_FILTERS.map((f) => (
              <li key={f.value} className="shrink-0">
                <Link
                  href={hrefFor(f.value)}
                  aria-current={f.value === filter ? 'page' : undefined}
                  scroll={false}
                  className={cn(
                    'b2-m inline-flex min-h-10 items-center rounded-full border-2 px-4 transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-primary/30',
                    f.value === filter
                      ? 'border-primary bg-primary-light text-primary'
                      : 'border-stroke bg-white text-text hover:border-primary/30',
                  )}
                >
                  {f.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className="b2-r text-ts" aria-live="polite">
          <span className="num">{shown.length}</span> {shown.length === 1 ? 'farm' : 'farms'}
        </p>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {items.map((f) => (
            <li key={f.id}>
              <FarmCard farm={f} />
            </li>
          ))}
        </ul>

        <AppPagination page={current} pageCount={pageCount} hrefFor={(p) => hrefFor(filter, p)} />
      </div>
    </SectionWrapper>
  );
}
