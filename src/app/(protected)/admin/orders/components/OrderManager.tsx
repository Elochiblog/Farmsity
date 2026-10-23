'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { SearchX } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppEmptyState from '@/components/AppEmptyState';
import AppList from '@/components/AppList';
import AppOrderRow from '@/components/AppOrderRow';
import AppPagination from '@/components/AppPagination';
import AppSearchInput from '@/components/AppSearchInput';
import AppSegmentedControl from '@/components/AppSegmentedControl';
import AppStatusPill from '@/components/AppStatusPill';
import AppTable from '@/components/AppTable';
import { type AdminOrder, adminOrders } from '@/lib/data/mock.data';
import { PAGE_SIZES } from '@/lib/constants';
import { usePagedList } from '@/lib/hooks/usePagedList';
import { formatDate, formatNaira, pageSummary } from '@/lib/utils';
import AccountTypePill from '../../components/AccountTypePill';

export type OrderTypeFilter = 'all' | AdminOrder['accountType'];
export interface OrderFilters {
  q: string;
  type: OrderTypeFilter;
}

const TYPES: { value: OrderTypeFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'household', label: 'Household' },
  { value: 'business', label: 'Business' },
];

const hrefFor = (o: AdminOrder) => `/admin/orders/${o.id}`;

/**
 * Search (order ID or customer) + Household/Business filter over every order, 10 per page. State lives
 * in the URL so a filtered view can be shared. Table from `xl`; below that the sidebar leaves too little
 * room for six columns, so it's the stacked order list.
 * TODO(Phase 4): filter + page server-side (GET /admin/orders?q=&type=&page=) instead of loading every order.
 */
export default function OrderManager({ initial }: { initial: OrderFilters }) {
  const router = useRouter();
  const pathname = usePathname();
  // Search + type are local state for instant typing; the page comes from the URL (usePagedList)
  const [filters, setFilters] = useState(initial);

  // Any search or filter change starts back at page 1 (no ?page=)
  const update = (patch: Partial<OrderFilters>) => {
    const next = { ...filters, ...patch };
    setFilters(next);
    const params = new URLSearchParams();
    if (next.q.trim()) params.set('q', next.q.trim());
    if (next.type !== 'all') params.set('type', next.type);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const orders = useMemo(() => {
    const q = filters.q.trim().toLowerCase().replace(/^#/, '');
    return adminOrders.filter(
      (o) =>
        (filters.type === 'all' || o.accountType === filters.type) &&
        (!q || o.id.toLowerCase().includes(q) || o.customer.toLowerCase().includes(q)),
    );
  }, [filters]);

  const paged = usePagedList(orders, PAGE_SIZES.adminOrders);
  const visible = paged.items;

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <AppSearchInput
          value={filters.q}
          onChange={(q) => update({ q })}
          placeholder="Search order ID or customer…"
          ariaLabel="Search orders"
          className="flex-1"
        />
        <AppSegmentedControl
          ariaLabel="Customer type"
          options={TYPES}
          value={filters.type}
          onChange={(type) => update({ type })}
          className="self-start sm:self-auto"
        />
      </div>

      <p className="f1-r text-ts" aria-live="polite">
        {orders.length === 0 ? 'No orders' : pageSummary(paged, ['order', 'orders'])}
      </p>

      {orders.length === 0 ? (
        <AppEmptyState
          icon={SearchX}
          title="No orders match"
          description="Try another order ID or customer name, or clear the filters."
          action={
            <AppButton variant="outline" onClick={() => update({ q: '', type: 'all' })}>
              Clear filters
            </AppButton>
          }
        />
      ) : (
        <>
          <AppTable
            caption="All orders"
            rows={visible}
            rowKey={(o) => o.id}
            stackBelow="xl"
            cards={
              <AppList>
                {visible.map((o) => (
                  <AppOrderRow
                    key={o.id}
                    order={o}
                    href={hrefFor(o)}
                    meta={`${o.customer} · ${o.accountType === 'business' ? 'Business' : 'Household'} · ${formatDate(o.placedAt)}`}
                  />
                ))}
              </AppList>
            }
            columns={[
              {
                header: 'Order',
                cell: (o) => (
                  <>
                    <p className="num b2-b text-text">#{o.id}</p>
                    <p className="f1-r text-ts">{formatDate(o.placedAt)}</p>
                  </>
                ),
              },
              { header: 'Customer', className: 'text-text', cell: (o) => o.customer },
              { header: 'Type', cell: (o) => <AccountTypePill type={o.accountType} /> },
              {
                header: 'Total',
                align: 'end',
                className: 'num b2-b text-text',
                cell: (o) => formatNaira(o.totalKobo),
              },
              { header: 'Status', cell: (o) => <AppStatusPill status={o.status} /> },
              {
                header: 'Actions',
                hideHeader: true,
                align: 'end',
                cell: (o) => (
                  <AppButton
                    variant="outline"
                    size="sm"
                    href={hrefFor(o)}
                    aria-label={`View order ${o.id}`}
                  >
                    View
                  </AppButton>
                ),
              },
            ]}
          />
          <AppPagination
            page={paged.page}
            pageCount={paged.pageCount}
            hrefFor={paged.hrefFor}
            className="pt-1"
          />
        </>
      )}
    </div>
  );
}
