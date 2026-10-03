import { notFound } from 'next/navigation';
import AppFarmerCard from '@/components/AppFarmerCard';
import AppPageHeader from '@/components/AppPageHeader';
import AppPrice from '@/components/AppPrice';
import AppVerifiedPill from '@/components/AppVerifiedPill';
import { farmerById, products } from '@/lib/data/mock.data';

export default async function ProductDetailPage({
  params,
}: PageProps<'/buyer/browse/[productId]'>) {
  const { productId } = await params;
  const product = products.find((p) => p.id === productId);
  if (!product) notFound();
  const farmer = farmerById(product.farmerId);
  return (
    <div className="space-y-6">
      <AppPageHeader overline={product.category} title={product.name} badge={<AppVerifiedPill />} />
      <AppPrice kobo={product.priceKobo} unit={product.unit} className="h5-b" />
      {farmer && <AppFarmerCard farmer={farmer} href={`/farmers/${farmer.slug}`} />}
      {/* Phase 2: large image, add-to-basket control with AppQuantityStepper */}
    </div>
  );
}
