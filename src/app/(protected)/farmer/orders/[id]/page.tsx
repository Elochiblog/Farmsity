import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { farmerClusterPoint, farmerRequestById } from '@/lib/data/mock.data';
import { farmerWeek } from '@/lib/delivery/schedule';
import OrderRequestView from './components/OrderRequestView';

export const metadata: Metadata = { title: 'Order request' };

export default async function FarmerOrderRequestPage({ params }: PageProps<'/farmer/orders/[id]'>) {
  const { id } = await params;
  const request = farmerRequestById(id);
  if (!request) notFound();
  return (
    <OrderRequestView request={request} week={farmerWeek()} clusterPoint={farmerClusterPoint} />
  );
}
