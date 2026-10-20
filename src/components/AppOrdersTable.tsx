import Link from 'next/link';
import AppButton from '@/components/AppButton';
import AppOrderList from '@/components/AppOrderList';
import AppOrderRow from '@/components/AppOrderRow';
import AppStatusPill from '@/components/AppStatusPill';
import { cn, formatDate, formatNaira } from '@/lib/utils';
import type { OrderSummary } from '@/types/order.types';

/**
 * Orders as a table from `md` (Order ID · Items · Date · Total · Status · Details);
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
    <div className={className}>
      <AppOrderList className="md:hidden">
        {orders.map((o) => (
          <AppOrderRow key={o.id} order={o} href={hrefFor(o)} />
        ))}
      </AppOrderList>

      <div className="hidden overflow-hidden rounded-card border bg-surface shadow-xs md:block">
        <table className="w-full text-left">
          <caption className="sr-only">{caption}</caption>
          <thead className="border-b bg-muted/50">
            <tr className="f1-b tracking-wide text-ts uppercase">
              <th scope="col" className="px-5 py-3 font-bold">
                Order ID
              </th>
              <th scope="col" className="px-5 py-3 font-bold">
                Items
              </th>
              <th scope="col" className="px-5 py-3 font-bold">
                Date
              </th>
              <th scope="col" className="px-5 py-3 text-right font-bold">
                Total
              </th>
              <th scope="col" className="px-5 py-3 font-bold">
                Status
              </th>
              <th scope="col" className="px-5 py-3">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {orders.map((o) => (
              <tr key={o.id} className="b2-r transition-colors hover:bg-muted/40">
                <th scope="row" className="num b2-b px-5 py-3.5 text-text">
                  <Link href={hrefFor(o)} className="hover:text-primary hover:underline">
                    #{o.id}
                  </Link>
                </th>
                <td className="px-5 py-3.5 text-ts">
                  <span className="num">{o.itemsCount}</span> items
                </td>
                <td className="px-5 py-3.5 whitespace-nowrap text-ts">{formatDate(o.placedAt)}</td>
                <td className="num b2-b px-5 py-3.5 text-right text-text">
                  {formatNaira(o.totalKobo)}
                </td>
                <td className="px-5 py-3.5">
                  <AppStatusPill status={o.status} />
                </td>
                <td className={cn('px-5 py-3.5 text-right')}>
                  <AppButton
                    variant="outline"
                    size="sm"
                    href={hrefFor(o)}
                    aria-label={`Details for order ${o.id}`}
                  >
                    Details
                  </AppButton>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
