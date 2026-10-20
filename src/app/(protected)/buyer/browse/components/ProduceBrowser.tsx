'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Search, SearchX, SlidersHorizontal, X } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppEmptyState from '@/components/AppEmptyState';
import AppProduceCard from '@/components/AppProduceCard';
import { useToast } from '@/components/ToastProvider';
import { Input } from '@/components/ui/input';
import { useBasket } from '@/lib/basket/useBasket';
import { farmerById, produceCategories, products } from '@/lib/data/mock.data';
import { cn } from '@/lib/utils';
import { SORTS, type SortKey } from './sorts';

export interface BrowseFilters {
  q: string;
  category: string;
  sort: SortKey;
  /** How many pages of results are revealed ("Load more"), not a single page — so ?page=3 shows items 1–36. */
  page: number;
}

/** 12 fills complete rows at 2, 3 and 4 columns. */
const PAGE_SIZE = 12;

/**
 * Search + category chips + sort over the catalogue, revealed 12 at a time with "Load more".
 * State lives in the URL (shareable, survives refresh, back button returns to the same spot).
 * When the catalogue API lands, move filtering server-side and fetch the next page per click.
 */
export default function ProduceBrowser({ initial }: { initial: BrowseFilters }) {
  const router = useRouter();
  const pathname = usePathname();
  const [filters, setFilters] = useState(initial);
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
        if (!q) return true;
        return [product.name, product.localName, product.category, farmer?.name, farmer?.location]
          .filter(Boolean)
          .some((v) => v!.toLowerCase().includes(q));
      });
    const by = {
      default: () => 0,
      'price-asc': (a: (typeof rows)[number], b: (typeof rows)[number]) =>
        a.product.priceKobo - b.product.priceKobo,
      'price-desc': (a: (typeof rows)[number], b: (typeof rows)[number]) =>
        b.product.priceKobo - a.product.priceKobo,
      rating: (a: (typeof rows)[number], b: (typeof rows)[number]) =>
        (b.farmer?.rating ?? 0) - (a.farmer?.rating ?? 0),
    }[filters.sort];
    return [...rows].sort(by);
  }, [filters.q, filters.category, filters.sort]);

  const filtered = filters.q.trim() !== '' || filters.category !== 'all';
  const visible = results.slice(0, filters.page * PAGE_SIZE);
  const remaining = results.length - visible.length;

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
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-ts"
            aria-hidden
          />
          <Input
            type="search"
            value={filters.q}
            onChange={(e) => update({ q: e.target.value })}
            placeholder="Search produce or farmers…"
            aria-label="Search produce"
            className="h-12 bg-white pr-10 pl-11 [&::-webkit-search-cancel-button]:hidden"
          />
          {filters.q && (
            <button
              type="button"
              onClick={() => update({ q: '' })}
              aria-label="Clear search"
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-ts hover:bg-muted hover:text-text"
            >
              <X className="size-4" />
            </button>
          )}
        </div>
        <div className="relative sm:w-52">
          <SlidersHorizontal
            className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-ts"
            aria-hidden
          />
          <select
            value={filters.sort}
            onChange={(e) => update({ sort: e.target.value as SortKey })}
            aria-label="Sort produce"
            className="b2-m h-12 w-full cursor-pointer appearance-none rounded-input-radius border bg-white pr-10 pl-11 text-text outline-none focus-visible:border-primary focus-visible:ring-[3px] focus-visible:ring-primary/30"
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

      <div
        role="radiogroup"
        aria-label="Category"
        className="-mx-4 flex [scrollbar-width:none] gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {(['all', ...produceCategories] as const).map((c) => {
          const active = filters.category === c;
          return (
            <button
              key={c}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => update({ category: c })}
              className={cn(
                'b2-m shrink-0 cursor-pointer rounded-full border px-4 py-2 whitespace-nowrap transition-colors focus-visible:ring-[3px] focus-visible:ring-primary/30 focus-visible:outline-none',
                active
                  ? 'border-primary bg-primary text-white'
                  : 'bg-white text-text hover:border-primary/30 hover:bg-primary-light',
              )}
            >
              {c === 'all' ? 'All' : c}
            </button>
          );
        })}
      </div>

      <p className="f1-r text-ts" aria-live="polite">
        {results.length} {results.length === 1 ? 'item' : 'items'}
        {filters.category !== 'all' && ` in ${filters.category}`}
        {filters.q.trim() && ` matching “${filters.q.trim()}”`}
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
                variant="browse"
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
            filters.category !== 'all' && !filters.q.trim()
              ? `Our farmers haven't listed anything in ${filters.category} yet. Check back soon.`
              : 'Try a different search or category.'
          }
          action={
            filtered && (
              <AppButton variant="outline" onClick={() => update({ q: '', category: 'all' })}>
                Clear filters
              </AppButton>
            )
          }
        />
      )}
    </div>
  );
}
