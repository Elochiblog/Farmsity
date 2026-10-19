import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import AppPageHeader from '@/components/AppPageHeader';
import { getOrder } from '@/lib/data/mock.data';
import ConfirmDelivery from './ConfirmDelivery';

export const metadata: Metadata = { title: 'Confirm your delivery' };

export default async function ConfirmDeliveryPage({
  params,
}: PageProps<'/buyer/orders/[orderId]/confirm'>) {
  const { orderId } = await params;
  const order = getOrder(orderId);
  if (!order) notFound();

  return (
    <ConfirmDelivery
      header={
        <AppPageHeader
          title="Confirm your delivery"
          badge={
            <p className="b2-r text-ts">
              Order <span className="num">#{order.id}</span> · Rate each item so we can maintain
              farm quality.
            </p>
          }
        />
      }
      items={order.items.map(({ product }) => ({
        id: product.id,
        name: product.localName ? `${product.name} (${product.localName})` : product.name,
        image: product.image,
      }))}
    />
  );
}
