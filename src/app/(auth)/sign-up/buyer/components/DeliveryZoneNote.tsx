import { CalendarDays } from 'lucide-react';
import AppNote from '@/components/AppNote';
import type { DeliveryZone } from '@/lib/delivery/zones';
import { HOME_MIN_BASKET_KOBO } from '@/lib/delivery/zones';
import { formatNaira } from '@/lib/utils';

/** "Lekki to Victoria Island deliveries arrive between 7am and 10am." (+ the home minimum basket) */
export default function DeliveryZoneNote({
  zone,
  home,
}: {
  zone: DeliveryZone | undefined;
  /** Households also see the minimum basket */
  home?: boolean;
}) {
  if (!zone) return null;
  return (
    <AppNote icon={CalendarDays}>
      {zone.name} deliveries arrive between {zone.window}.
      {home && ` Minimum basket ${formatNaira(HOME_MIN_BASKET_KOBO)}.`}
    </AppNote>
  );
}
