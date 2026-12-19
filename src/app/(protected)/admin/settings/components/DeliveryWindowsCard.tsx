import { Clock } from 'lucide-react';
import AppCard from '@/components/AppCard';
import AppDetailList, { type AppDetailItem } from '@/components/AppDetailList';
import { DELIVERY_DAYS, DELIVERY_ZONES } from '@/lib/delivery/zones';

/** The fixed delivery mornings, each zone's window and the order cut-offs (read-only). */
export default function DeliveryWindowsCard() {
  const windows: AppDetailItem[] = DELIVERY_ZONES.map((z) => [z.name, z.hours]);
  // Orders close at 6pm two days before each delivery (lib/delivery/schedule)
  const cutoffs: AppDetailItem[] = [
    ['For Wednesday', 'Monday, 6pm'],
    ['For Saturday', 'Thursday, 6pm'],
  ];
  return (
    <AppCard as="section" icon={Clock} title="Delivery windows">
      <p className="b2-r -mt-2 mb-4 text-ts">
        Deliveries go out on {DELIVERY_DAYS.join(' and ')} mornings. Each zone has one fixed window,
        and checkout shows the window for the buyer&apos;s address.
      </p>
      <AppDetailList items={windows} />
      <h3 className="b2-b mt-6 mb-2 text-text">Orders close</h3>
      <AppDetailList items={cutoffs} />
    </AppCard>
  );
}
