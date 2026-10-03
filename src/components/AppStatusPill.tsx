import AppPill, { type AppPillTone } from '@/components/AppPill';
import type { OrderStatus } from '@/types/order.types';

const STATUS: Record<OrderStatus, { label: string; tone: AppPillTone }> = {
  pending_payment: { label: 'Pending payment', tone: 'neutral' },
  confirmed: { label: 'Confirmed', tone: 'info' },
  farmer_accepted: { label: 'Accepted', tone: 'info' },
  picked_up: { label: 'Picked up', tone: 'warning' },
  in_transit: { label: 'In transit', tone: 'warning' },
  out_for_delivery: { label: 'Out for delivery', tone: 'warning' },
  delivered: { label: 'Delivered', tone: 'success' },
  flagged: { label: 'Issue reported', tone: 'error' },
  cancelled: { label: 'Cancelled', tone: 'neutral' },
};

/** Order status label with the right colour for each state. */
export default function AppStatusPill({
  status,
  className,
}: {
  status: OrderStatus;
  className?: string;
}) {
  const s = STATUS[status];
  return (
    <AppPill tone={s.tone} caps className={className}>
      {s.label}
    </AppPill>
  );
}
