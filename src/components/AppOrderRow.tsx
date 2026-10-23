import Image from 'next/image';
import Link from 'next/link';
import { Package } from 'lucide-react';
import AppStatusPill from '@/components/AppStatusPill';
import { formatDate, formatNaira } from '@/lib/utils';
import type { OrderSummary } from '@/types/order.types';

/** One order in an order-history list. Use inside <AppList>. */
export default function AppOrderRow({
  order,
  href,
  meta,
}: {
  order: OrderSummary;
  href?: string;
  /** Replaces the "4 items · 10 Jul 2026" line, e.g. with the customer (Ops view) */
  meta?: React.ReactNode;
}) {
  return (
    <li className="relative flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-muted sm:gap-4 sm:px-5">
      <span className="relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-primary-light text-primary">
        {order.thumbnail ? (
          <Image src={order.thumbnail} alt="" fill sizes="44px" className="object-cover" />
        ) : (
          <Package className="size-5" aria-hidden />
        )}
      </span>
      <div className="min-w-0 flex-1">
        <p className="num b1-b whitespace-nowrap">
          {href ? (
            <Link href={href} className="after:absolute after:inset-0">
              #{order.id}
            </Link>
          ) : (
            `#${order.id}`
          )}
        </p>
        <p className="f1-r text-ts">
          {meta ?? `${order.itemsCount} items · ${formatDate(order.placedAt)}`}
        </p>
      </div>
      <div className="flex flex-col items-end gap-1">
        <span className="num b1-b">{formatNaira(order.totalKobo)}</span>
        <AppStatusPill status={order.status} />
      </div>
    </li>
  );
}
