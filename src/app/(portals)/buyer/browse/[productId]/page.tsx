import { notFound } from "next/navigation";
import { FarmerCard, PageHeader, Price, VerifiedBadge } from "@/components/shared";
import { farmerById, products } from "@/mocks/data";

export default async function ProductDetailPage({
  params,
}: PageProps<"/buyer/browse/[productId]">) {
  const { productId } = await params;
  const product = products.find((p) => p.id === productId);
  if (!product) notFound();
  const farmer = farmerById(product.farmerId);
  return (
    <div className="space-y-6">
      <PageHeader overline={product.category} title={product.name} badge={<VerifiedBadge />} />
      <Price kobo={product.priceKobo} unit={product.unit} className="h5-b" />
      {farmer && <FarmerCard farmer={farmer} href={`/farmers/${farmer.slug}`} />}
      {/* Phase 2: large image, add-to-basket control with QuantityStepper */}
    </div>
  );
}
