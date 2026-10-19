'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useId, useMemo, useState } from 'react';
import { ArrowRight, Search, User, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { farmerById, farmers, products } from '@/lib/data/mock.data';
import { cn, formatNaira } from '@/lib/utils';

interface Option {
  id: string;
  href: string;
  label: string;
  meta: string;
  kind: 'product' | 'farmer' | 'all';
  image?: (typeof products)[number]['image'];
}

const browseHref = (q: string) => `/buyer/browse?q=${encodeURIComponent(q.trim())}`;

/** Matches produce (→ product page) and farmers (→ Browse filtered to them). Max 4 + 3. */
function search(q: string): Option[] {
  const term = q.trim().toLowerCase();
  if (term.length < 2) return [];
  // Name matches rank above category-only matches ("tom" → tomatoes before peppers).
  const score = (p: (typeof products)[number]) =>
    [p.name, p.localName].some((v) => v?.toLowerCase().includes(term))
      ? 2
      : p.category.toLowerCase().includes(term)
        ? 1
        : 0;
  const prod = products
    .filter((p) => score(p) > 0)
    .sort((a, b) => score(b) - score(a))
    .slice(0, 4)
    .map<Option>((p) => ({
      id: `p-${p.id}`,
      href: `/buyer/browse/${p.id}`,
      label: p.localName ? `${p.name} (${p.localName})` : p.name,
      meta: `${formatNaira(p.priceKobo)}/${p.unit} · ${farmerById(p.farmerId)?.name ?? ''}`,
      kind: 'product',
      image: p.image,
    }));
  const farm = farmers
    .filter((f) => [f.name, f.location].some((v) => v.toLowerCase().includes(term)))
    .slice(0, 3)
    .map<Option>((f) => ({
      id: `f-${f.id}`,
      href: browseHref(f.name),
      label: f.name,
      meta: `Farmer · ${f.location}`,
      kind: 'farmer',
    }));
  return [
    ...prod,
    ...farm,
    {
      id: 'all',
      href: browseHref(q),
      label: `See all results for “${q.trim()}”`,
      meta: '',
      kind: 'all',
    },
  ];
}

/**
 * Top-bar search (WAI-ARIA combobox). Typing suggests produce and farmers; Enter with nothing
 * highlighted opens Browse filtered by the query.
 */
export default function BuyerSearch({
  autoFocus,
  onDone,
  className,
}: {
  autoFocus?: boolean;
  /** Called after navigating (closes the mobile search row) */
  onDone?: () => void;
  className?: string;
}) {
  const router = useRouter();
  const listId = useId();
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const options = useMemo(() => search(q), [q]);
  const showList = open && options.length > 0;

  const go = (href: string) => {
    router.push(href);
    setOpen(false);
    setActive(-1);
    setQ('');
    onDone?.();
  };

  return (
    <div className={cn('relative w-full', className)}>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          if (active >= 0 && options[active]) go(options[active].href);
          else if (q.trim()) go(browseHref(q));
        }}
      >
        <Search
          className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-ts"
          aria-hidden
        />
        <Input
          type="search"
          role="combobox"
          aria-label="Search produce and farmers"
          aria-expanded={showList}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
          autoFocus={autoFocus}
          autoComplete="off"
          value={q}
          placeholder="Search produce and farmers…"
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
            setActive(-1);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 120)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown' && options.length) {
              e.preventDefault();
              setOpen(true);
              setActive((i) => (i + 1) % options.length);
            } else if (e.key === 'ArrowUp' && options.length) {
              e.preventDefault();
              setActive((i) => (i <= 0 ? options.length - 1 : i - 1));
            } else if (e.key === 'Escape') {
              if (q) setQ('');
              else onDone?.();
              setOpen(false);
            }
          }}
          className="h-10 rounded-full border-transparent bg-muted pr-9 pl-10 focus-visible:border-primary focus-visible:bg-white [&::-webkit-search-cancel-button]:hidden"
        />
        {q && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => setQ('')}
            className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1 text-ts hover:bg-white hover:text-text"
          >
            <X className="size-3.5" />
          </button>
        )}
      </form>

      {showList && (
        <ul
          id={listId}
          role="listbox"
          aria-label="Suggestions"
          className="absolute inset-x-0 top-full z-50 mt-2 max-h-[70vh] overflow-y-auto rounded-card border bg-white p-1.5 shadow-lg"
        >
          {options.map((o, i) => (
            <li
              key={o.id}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === active}
              onMouseDown={(e) => e.preventDefault()} // keep focus so blur doesn't close first
              onMouseEnter={() => setActive(i)}
              onClick={() => go(o.href)}
              className={cn(
                'flex cursor-pointer items-center gap-3 rounded-lg px-2.5 py-2',
                i === active && 'bg-primary-light',
                o.kind === 'all' && 'mt-1 border-t pt-2.5',
              )}
            >
              {o.kind === 'product' && (
                <span className="relative size-9 shrink-0 overflow-hidden rounded-md bg-primary-light">
                  {o.image && (
                    <Image src={o.image} alt="" fill sizes="36px" className="object-cover" />
                  )}
                </span>
              )}
              {o.kind === 'farmer' && (
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-cream text-primary">
                  <User className="size-4" aria-hidden />
                </span>
              )}
              <span className="min-w-0 flex-1">
                <span
                  className={cn(
                    'b2-b block truncate',
                    o.kind === 'all' ? 'text-primary' : 'text-text',
                  )}
                >
                  {o.label}
                </span>
                {o.meta && <span className="f1-r block truncate text-ts">{o.meta}</span>}
              </span>
              {o.kind === 'all' && (
                <ArrowRight className="size-4 shrink-0 text-primary" aria-hidden />
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
