import AppButton from '@/components/AppButton';
import type { FarmerOrderRequest } from '@/lib/data/mock.data';
import { buyerLabel, requestLines, requestValue } from '@/lib/farmer/money';
import { formatNaira, formatQuantity } from '@/lib/utils';

/** "Roma Tomatoes · 20 kg, Fresh Tatashe · 8 kg" */
export const requestTitle = (r: Pick<FarmerOrderRequest, 'lines'>) =>
  requestLines(r)
    .map((l) => `${l.product.name} · ${formatQuantity(l.quantity, l.product.unit)}`)
    .join(', ');

/** One request in a list: what, who and when, the value, and Review (→ the request page). */
export default function RequestRow({
  request,
  weekday,
  action,
}: {
  request: FarmerOrderRequest;
  /** Delivery day, "Wednesday" */
  weekday: string;
  /** Replaces the Review button */
  action?: React.ReactNode;
}) {
  return (
    <article className="flex flex-col gap-3 px-5 py-5 sm:flex-row sm:items-center sm:gap-6 lg:px-8">
      <div className="min-w-0 flex-1">
        <h3 className="b1-m text-text lg:text-lg">{requestTitle(request)}</h3>
        <p className="b2-r mt-1 text-ts lg:text-base">
          {buyerLabel(request)} · for {weekday}
        </p>
      </div>
      <div className="flex items-center justify-between gap-5 sm:justify-end">
        <span className="num h5-b text-text">{formatNaira(requestValue(request))}</span>
        {action ?? (
          <AppButton
            href={`/farmer/orders/${request.id}`}
            size="lg"
            className="rounded-xl px-6"
            aria-label={`Review request from ${buyerLabel(request)}`}
          >
            Review
          </AppButton>
        )}
      </div>
    </article>
  );
}
