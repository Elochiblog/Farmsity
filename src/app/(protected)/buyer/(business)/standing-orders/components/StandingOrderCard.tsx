import { Pencil, RefreshCw, Trash2 } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppPill from '@/components/AppPill';
import { formatDays, nextDelivery, type StandingOrder } from '@/lib/business/useStandingOrders';
import { productById } from '@/lib/data/mock.data';
import { cn, formatNaira, formatQuantity } from '@/lib/utils';

/** One standing order: name, status, days · price per delivery, item chips, Edit / Delete. */
export default function StandingOrderCard({
  order,
  perDeliveryKobo,
  deliveryWindow,
  onEdit,
  onDelete,
}: {
  order: StandingOrder;
  /** After the plan discount */
  perDeliveryKobo: number;
  deliveryWindow: string;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const next = order.active ? nextDelivery(order.days) : undefined;
  return (
    <article
      aria-labelledby={`so-${order.id}`}
      className={cn(
        'rounded-card border bg-surface p-4 shadow-xs sm:p-5',
        !order.active && 'opacity-80',
      )}
    >
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <RefreshCw
              className={cn('size-4 shrink-0', order.active ? 'text-primary' : 'text-ts')}
              aria-hidden
            />
            <h2 id={`so-${order.id}`} className="b1-b text-text">
              {order.name}
            </h2>
            <AppPill tone={order.active ? 'success' : 'neutral'} caps>
              {order.active ? 'Active' : 'Paused'}
            </AppPill>
          </div>
          <p className="f1-r mt-1 text-ts">
            {formatDays(order.days)} · <span className="num">{formatNaira(perDeliveryKobo)}</span>
            /delivery
            {next && (
              <>
                {' '}
                · Next:{' '}
                <span className="text-text">
                  {next}, {deliveryWindow}
                </span>
              </>
            )}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <AppButton
            variant="secondary"
            size="sm"
            startIcon={<Pencil />}
            onClick={onEdit}
            aria-label={`Edit ${order.name}`}
          >
            <span className="hidden sm:inline">Edit</span>
          </AppButton>
          <AppButton
            variant="ghost"
            size="icon-sm"
            onClick={onDelete}
            aria-label={`Delete ${order.name}`}
            className="bg-error-light text-error hover:bg-error/15 hover:text-error"
          >
            <Trash2 />
          </AppButton>
        </div>
      </div>
      <ul className="mt-3 flex flex-wrap gap-2" aria-label="Items">
        {order.lines.map((l) => {
          const p = productById(l.productId);
          return p ? (
            <li key={l.productId} className="f1-m rounded-full bg-cream px-3 py-1.5 text-text">
              {formatQuantity(l.quantity, p.unit)} {p.name}
            </li>
          ) : null;
        })}
      </ul>
    </article>
  );
}
