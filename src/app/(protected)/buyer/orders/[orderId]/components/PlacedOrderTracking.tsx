'use client';

import { ArrowRight, PackageSearch } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppEmptyState from '@/components/AppEmptyState';
import { Skeleton } from '@/components/ui/skeleton';
import { resolveOrder } from '@/lib/data/mock.data';
import { usePlacedOrders, usePlacedOrdersHydrated } from '@/lib/orders/usePlacedOrders';
import OrderTrackingView from './OrderTrackingView';

/** Tracks an order saved by checkout in this browser; "not found" if it isn't there either. */
export default function PlacedOrderTracking({ orderId }: { orderId: string }) {
  const hydrated = usePlacedOrdersHydrated();
  const placed = usePlacedOrders((s) => s.orders.find((o) => o.id === orderId));

  if (!hydrated) {
    return (
      <div className="space-y-6" aria-busy>
        <Skeleton className="h-10 w-64 rounded-lg" />
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <Skeleton className="h-96 rounded-card" />
          <Skeleton className="h-64 rounded-card" />
        </div>
      </div>
    );
  }

  if (!placed) {
    return (
      <AppEmptyState
        icon={PackageSearch}
        title="Order not found"
        description={`We couldn't find order #${orderId}. It may have been placed on another device.`}
        action={
          <AppButton href="/buyer/orders" endIcon={<ArrowRight />}>
            View your orders
          </AppButton>
        }
      />
    );
  }

  return <OrderTrackingView order={resolveOrder(placed)} />;
}
