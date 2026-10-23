import Link from 'next/link';
import AppButton from '@/components/AppButton';
import AppList from '@/components/AppList';
import AppOrderRow from '@/components/AppOrderRow';
import AppStatusPill from '@/components/AppStatusPill';
import AppTable from '@/components/AppTable';
import { formatDate, formatNaira } from '@/lib/utils';
import type { OrderSummary } from '@/types/order.types';

/**
 * Buyer orders as a table from `md` (Order ID · Items · Date · Total · Status · Details);
 * on phones it falls back to the stacked <AppOrderRow> list, which fits small screens better.
 */
export default function AppOrdersTable({
  orders,
  hrefFor,
  caption = 'Orders',
  className,
}: {
  orders: readonly OrderSummary[];
  hrefFor: (order: OrderSummary) => string;
  /** Screen-reader caption for the table */
  caption?: string;
  className?: string;
}) {
  return (
    <AppTable
      caption={caption}
      rows={orders}
      rowKey={(o) => o.id}
      className={className}
      cards={
        <AppList>
          {orders.map((o) => (
            <AppOrderRow key={o.id} order={o} href={hrefFor(o)} />
          ))}
        </AppList>
      }
      columns={[
        {
          header: 'Order ID',
          className: 'num b2-b text-text',
          cell: (o) => (
            <Link href={hrefFor(o)} className="hover:text-primary hover:underline">
              #{o.id}
            </Link>
          ),
        },
        {
          header: 'Items',
          className: 'text-ts',
          cell: (o) => (
            <>
              <span className="num">{o.itemsCount}</span> items
            </>
          ),
        },
        {
          header: 'Date',
          className: 'whitespace-nowrap text-ts',
          cell: (o) => formatDate(o.placedAt),
        },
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
              aria-label={`Details for order ${o.id}`}
            >
              Details
            </AppButton>
          ),
        },
      ]}
    />
  );
}
