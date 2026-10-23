import type { AppTimelineStep } from '@/components/AppTimeline';
import { formatDate } from '@/lib/utils';
import type { OrderDetail, OrderStatus } from '@/types/order.types';

/** Index of the step in progress; 5 = all done. */
const STEP_FOR: Partial<Record<OrderStatus, number>> = {
  pending_payment: 0,
  confirmed: 1,
  farmer_accepted: 1,
  picked_up: 2,
  in_transit: 3,
  out_for_delivery: 3,
  delivered: 5,
  flagged: 5,
};

/** Placed → Harvesting → Collecting → In transit → Delivered, for buyer tracking and the Ops order view. */
export function trackingSteps(order: Pick<OrderDetail, 'status' | 'placedAt' | 'deliveryWindow'>) {
  const current = STEP_FOR[order.status] ?? 0;
  const labels: [string, string?][] = [
    ['Order Placed', formatDate(order.placedAt)],
    ['Farmer Harvesting', 'Picked the morning of delivery'],
    ['Rider Collecting'],
    ['In Transit', `ETA: ${order.deliveryWindow}`],
    ['Delivered'],
  ];
  const steps: AppTimelineStep[] = labels.map(([label, detail], i) => ({
    label,
    detail: i === current || i === 0 || (i === 1 && current === 1) ? detail : undefined,
    status: i < current ? 'done' : i === current ? 'current' : 'upcoming',
  }));
  return { current, steps };
}
