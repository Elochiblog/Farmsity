import Image from 'next/image';
import AppPill from '@/components/AppPill';
import AppRating from '@/components/AppRating';
import { type FarmerPastOrder, productById } from '@/lib/data/mock.data';
import { formatDate, formatNaira, formatQuantity } from '@/lib/utils';

/** Delivered orders: what, who, when, earned (after any refund), rating. */
export default function OrderHistoryList({ orders }: { orders: readonly FarmerPastOrder[] }) {
  return (
    <ul className="divide-y overflow-hidden rounded-card border bg-surface shadow-xs">
      {orders.map((o) => {
        const p = productById(o.productId);
        const earned = (p?.priceKobo ?? 0) * o.quantity - (o.issue?.refundKobo ?? 0);
        return (
          <li
            key={o.id}
            className="flex flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3.5 sm:px-5"
          >
            <span className="relative size-11 shrink-0 overflow-hidden rounded-xl bg-primary-light">
              {p?.image && (
                <Image src={p.image} alt="" fill sizes="44px" className="object-cover" />
              )}
            </span>
            <div className="min-w-40 flex-1">
              <p className="b2-b text-text">
                {p ? `${p.name} — ${formatQuantity(o.quantity, p.unit)}` : o.id}
              </p>
              <p className="f1-r text-ts">
                {o.buyer} · <span className="num">{o.id}</span> · {formatDate(o.deliveredAt)}
              </p>
              {o.issue && (
                <AppPill tone="warning" caps className="mt-1.5">
                  {o.issue.note} · {formatNaira(o.issue.refundKobo)} refunded
                </AppPill>
              )}
            </div>
            <div className="ml-auto flex flex-col items-end gap-1">
              <span className="num b1-b text-primary">{formatNaira(earned)}</span>
              {o.rating && <AppRating value={o.rating} showStars />}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
