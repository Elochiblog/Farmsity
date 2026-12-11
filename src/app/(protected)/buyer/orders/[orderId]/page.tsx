import type { Metadata } from 'next';
import { getSession, isBusiness } from '@/lib/auth/session';
import { getOrder } from '@/lib/data/mock.data';
import OrderTrackingView from './components/OrderTrackingView';
import PlacedOrderTracking from './components/PlacedOrderTracking';

export async function generateMetadata({
  params,
}: PageProps<'/buyer/orders/[orderId]'>): Promise<Metadata> {
  return { title: `Track #${(await params).orderId}` };
}

export default async function OrderTrackingPage({ params }: PageProps<'/buyer/orders/[orderId]'>) {
  const { orderId } = await params;
  const order = getOrder(orderId);
  // Unknown to the server → may be an order placed in this browser (temporary store until the orders API exists).
  const business = isBusiness(await getSession());
  return order ? (
    <OrderTrackingView order={order} business={business} />
  ) : (
    <PlacedOrderTracking orderId={orderId} />
  );
}
