'use client';

import { useMemo } from 'react';
import { buyerWeek } from '@/lib/delivery/schedule';
import { KITCHEN_DELIVERY_DAYS } from '@/lib/delivery/zones';
import { useUserStandingOrders, type StandingOrder } from './useStandingOrders';

/**
 * A kitchen's week from its active standing orders' days (vans run Mon, Wed, Fri and Sat for
 * kitchens; other days are ignored). Undefined until the standing orders load, so the server
 * render and first client render match: show a skeleton until then.
 */
export function useBusinessWeek(userId: string) {
  const orders = useUserStandingOrders(userId);
  return useMemo(() => {
    if (!orders) return undefined;
    const active = orders.filter((o) => o.active);
    const taken = new Set<string>(active.flatMap((o) => o.days));
    const listed = KITCHEN_DELIVERY_DAYS.filter((d) => taken.has(d));
    const days: string[] = listed.length ? listed : ['Wednesday', 'Saturday'];
    return {
      days,
      week: buyerWeek(new Date(), days),
      active,
      standing: active[0] as StandingOrder | undefined,
    };
  }, [orders]);
}

/** "Wed and Sat", "Mon, Wed and Fri" */
export function shortDays(days: readonly string[]) {
  const names = days.map((d) => d.slice(0, 3));
  return names.length > 1
    ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`
    : (names[0] ?? '');
}
