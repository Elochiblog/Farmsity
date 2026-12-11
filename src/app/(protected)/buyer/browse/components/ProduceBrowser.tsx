'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, SearchX, SlidersHorizontal } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppEmptyState from '@/components/AppEmptyState';
import AppProduceCard from '@/components/AppProduceCard';
import AppSearchInput from '@/components/AppSearchInput';
import { useToast } from '@/components/ToastProvider';
import { useBasket } from '@/lib/basket/useBasket';
import { HARVEST_LONG, produceMeta } from '@/lib/catalogue/produce';
import { farmerById, produceCategories, products } from '@/lib/data/mock.data';
import { cn } from '@/lib/utils';
import { HARVEST_DAYS, type HarvestDay } from '@/types/catalogue.types';
import { GRADES, SORTS, type Grade, type SortKey } from './sorts';

export interface BrowseFilters {
  q: string;
  category: string;
  /** 'all' or a harvest day */
  harvest: HarvestDay | 'all';
  grade: Grade | 'all';
  sort: SortKey;
  /** How many pages of results are revealed ("Load more"), not a single page — so ?page=3 shows items 1–36. */
  page: number;
}

/** 12 fills complete rows at 2, 3 and 4 columns. */
const PAGE_SIZE = 12;

/** One filter group: a label and single-choice chips (the first option clears the filter). */
function ChipGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <fieldset className="space-y-3">
      <legend className="f1-m mb-3 tracking-wide text-ts uppercase">{label}</legend>
      <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
        {options.map((o) => {
          const active = o.value === value;
          return (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(o.value)}
              className={cn(
                'b2-m min-h-9 cursor-pointer rounded-full px-3.5 py-1.5 whitespace-nowrap transition-colors focus-visible:ring-[3px] focus-visible:ring-primary/30 focus-visible:outline-none',
                active ? 'bg-primary text-white' : 'bg-cream/70 text-text hover:bg-cream',
              )}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

/**
 * Shop: filter card (category, harvest day, grade) + search + sort over the catalogue, revealed 12
 * at a time with "Load more". State lives in the URL (shareable, survives refresh, back button
 * returns to the same spot). When the catalogue API lands, move filtering server-side.
 */
export default function ProduceBrowser({
  initial,
  business,
}: {
  initial: BrowseFilters;
  /** Kitchens see grade + harvest day on each card; homes see the picking day */
  business: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [filters, setFilters] = useState(initial);
  const [showFilters, setShowFilters] = useState(false);
  const add = useBasket((s) => s.add);
  const { showSuccess } = useToast();
  const gridRef = useRef<HTMLDivElement>(null);
  /** Index of the first newly revealed card, so keyboard focus can move to it after "Load more". */
  const focusFrom = useRef<number | null>(null);

  const update = (patch: Partial<BrowseFilters>) => {
    // Any filter change starts back at the first page.
    const next = { ...filters, page: 1, ...patch };
    setFilters(next);
    const params = new URLSearchParams();
    if (next.q.trim()) params.set('q', next.q.trim());
    if (next.category !== 'all') params.set('category', next.category);
    if (next.harvest !== 'all') params.set('harvest', next.harvest);
    if (next.grade !== 'all') params.set('grade', next.grade);
    if (next.sort !== 'default') params.set('sort', next.sort);
    if (next.page > 1) params.set('page', String(next.page));
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const results = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    const rows = products
      .map((product) => ({ product, farmer: farmerById(product.farmerId) }))
      .filter(({ product, farmer }) => {
        if (filters.category !== 'all' && product.category !== filters.category) return false;
        if (filters.harvest !== 'all' && product.harvestDay !== filters.harvest) return false;
        if (filters.grade !== 'all' && product.grade !== filters.grade) return false;
        if (!q) return true;
        return [product.name, product.localName, product.category, farmer?.name, farmer?.location]
          .filter(Boolean)
          .some((v) => v!.toLowerCase().includes(q));
      });
    type Row = (typeof rows)[number];
    const by = {
      default: () => 0,
      'price-asc': (a: Row, b: Row) => a.product.priceKobo - b.product.priceKobo,
      'price-desc': (a: Row, b: Row) => b.product.priceKobo - a.product.priceKobo,
      rating: (a: Row, b: Row) => (b.farmer?.rating ?? 0) - (a.farmer?.rating ?? 0),
    }[filters.sort];
    return [...rows].sort(by);
  }, [filters.q, filters.category, filters.harvest, filters.grade, filters.sort]);

  const activeFilters = [
    filters.category !== 'all',
    filters.harvest !== 'all',
    filters.grade !== 'all',
  ].filter(Boolean).length;
  const filtered = filters.q.trim() !== '' || activeFilters > 0;
  const visible = results.slice(0, filters.page * PAGE_SIZE);
  const remaining = results.length - visible.length;
  const clearAll = () => update({ q: '', category: 'all', harvest: 'all', grade: 'all' });

  const loadMore = () => {
    focusFrom.current = visible.length;
    update({ page: filters.page + 1 });
  };

  useEffect(() => {
    if (focusFrom.current === null) return;
    gridRef.current?.children[focusFrom.current]?.querySelector<HTMLElement>('a')?.focus();
    focusFrom.current = null;
  }, [visible.length]);

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[15.5rem_minmax(0,1fr)] xl:grid-cols-[17rem_minmax(0,1fr)] xl:gap-8">
      <aside
        id="shop-filters"
        aria-label="Filters"
        className={cn(
          'space-y-6 rounded-card border bg-white p-5 lg:sticky lg:top-24 lg:block',
          showFilters ? 'block' : 'hidden',
        )}
      >
        <div className="flex items-center justify-between gap-3">
          <h2 className="b1-b text-text">Filters</h2>
          {activeFilters > 0 && (
            <button
              type="button"
              onClick={() => update({ category: 'all', harvest: 'all', grade: 'all' })}
              className="f1-m cursor-pointer text-primary hover:underline"
            >
              Clear
            </button>
          )}
        </div>
        <ChipGroup
          label="Category"
          value={filters.category}
          onChange={(category) => update({ category })}
          options={[
            { value: 'all', label: 'All' },
            ...produceCategories.map((c) => ({ value: c as string, label: c })),
          ]}
        />
        <ChipGroup<HarvestDay | 'all'>
          label="Harvest day"
          value={filters.harvest}
          onChange={(harvest) => update({ harvest })}
          options={[
            { value: 'all', label: 'Any' },
            ...HARVEST_DAYS.map((d) => ({ value: d, label: HARVEST_LONG[d] })),
          ]}
        />
        <ChipGroup<Grade | 'all'>
          label="Grade"
          value={filters.grade}
          onChange={(grade) => update({ grade })}
          options={[
            { value: 'all', label: 'Any' },
            ...GRADES.map((g) => ({ value: g, label: `Grade ${g}` })),
          ]}
        />
        <p className="f1-r text-ts">
          Grade B is smaller or uneven, with the same taste. Good for stews and sauces.
        </p>
      </aside>

      <div className="min-w-0 space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <AppSearchInput
            value={filters.q}
            onChange={(q) => update({ q })}
            placeholder="Search tomatoes, efo, yam or a farmer"
            ariaLabel="Search produce"
            className="flex-1"
          />
          <div className="flex gap-2">
            <AppButton
              variant="outline"
              onClick={() => setShowFilters((v) => !v)}
              aria-expanded={showFilters}
              aria-controls="shop-filters"
              startIcon={<SlidersHorizontal />}
              className="h-12 flex-1 lg:hidden"
            >
              Filters{activeFilters > 0 && ` (${activeFilters})`}
            </AppButton>
            <div className="relative flex-1 sm:w-48 sm:flex-none">
              <select
                value={filters.sort}
                onChange={(e) => update({ sort: e.target.value as SortKey })}
                aria-label="Sort produce"
                className="b2-m h-12 w-full cursor-pointer appearance-none rounded-input-radius border bg-white pr-10 pl-4 text-text outline-none focus-visible:border-primary focus-visible:ring-[3px] focus-visible:ring-primary/30"
              >
                {Object.entries(SORTS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-ts"
                aria-hidden
              />
            </div>
          </div>
        </div>

        <p className="f1-r text-ts" aria-live="polite">
          {results.length} {results.length === 1 ? 'item' : 'items'}
          {filters.category !== 'all' && ` in ${filters.category}`}
          {filters.q.trim() && ` matching “${filters.q.trim()}”`}
          {' · '}prices fixed Monday to Sunday
        </p>

        {results.length > 0 ? (
          <div className="space-y-8">
            <div
              ref={gridRef}
              className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4"
            >
              {visible.map(({ product, farmer }, i) => (
                <AppProduceCard
                  key={product.id}
                  eager={i < 4}
                  variant="shop"
                  meta={produceMeta(product, business)}
                  product={product}
                  farmer={farmer}
                  href={`/buyer/browse/${product.id}`}
                  onAdd={() => {
                    add(product.id);
                    showSuccess(
                      `${product.name} added to basket`,
                      farmer ? `From ${farmer.name}` : undefined,
                    );
                  }}
                />
              ))}
            </div>

            {remaining > 0 && (
              <div className="flex flex-col items-center gap-3">
                <p className="f1-r text-ts">
                  Showing <span className="num">{visible.length}</span> of{' '}
                  <span className="num">{results.length}</span>
                </p>
                <div aria-hidden className="h-1 w-40 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary transition-[width] duration-300"
                    style={{ width: `${(visible.length / results.length) * 100}%` }}
                  />
                </div>
                <AppButton variant="outline" onClick={loadMore} endIcon={<ChevronDown />}>
                  Load {Math.min(remaining, PAGE_SIZE)} more
                </AppButton>
              </div>
            )}
          </div>
        ) : (
          <AppEmptyState
            icon={SearchX}
            title="No produce found"
            description={
              activeFilters > 0 && !filters.q.trim()
                ? 'Nothing matches these filters this week. Try another harvest day or grade.'
                : 'Try a different search or filter.'
            }
            action={
              filtered && (
                <AppButton variant="outline" onClick={clearAll}>
                  Clear filters
                </AppButton>
              )
            }
          />
        )}
      </div>
    </div>
  );
}
