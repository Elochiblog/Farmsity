import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CircleCheck } from 'lucide-react';
import AppRating from '@/components/AppRating';
import AppStockIndicator from '@/components/AppStockIndicator';
import { siteConfig } from '@/lib/config/site.config';
import { farmerById, productById, productDescription, products } from '@/lib/data/mock.data';
import { formatNaira, initials } from '@/lib/utils';
import ProductGallery from './components/ProductGallery';
import ProductPurchase from './components/ProductPurchase';

const DETAILS = [
  { label: 'Harvest Window', value: 'Same morning as delivery' },
  { label: 'Delivery', value: `${siteConfig.launchCity}-wide · 2-hour windows` },
  { label: 'Quality', value: 'Replace or refund guaranteed' },
];

export function generateStaticParams() {
  return products.map((p) => ({ productId: p.id }));
}

export async function generateMetadata({
  params,
}: PageProps<'/buyer/browse/[productId]'>): Promise<Metadata> {
  const product = productById((await params).productId);
  return { title: product?.name ?? 'Produce' };
}

export default async function ProductDetailPage({
  params,
}: PageProps<'/buyer/browse/[productId]'>) {
  const { productId } = await params;
  const product = productById(productId);
  if (!product) notFound();
  const farmer = farmerById(product.farmerId);
  const title = product.localName ? `${product.name} (${product.localName})` : product.name;
  const photos = [product.image, ...(product.gallery ?? [])].filter((p) => p !== undefined);

  return (
    <div className="space-y-6">
      <Link
        href="/buyer/browse"
        className="b2-m inline-flex items-center gap-2 text-ts transition-colors hover:text-primary"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to Browse
      </Link>

      <div className="grid gap-8 md:grid-cols-2 md:items-start md:gap-8 lg:gap-10">
        <ProductGallery photos={photos} alt={title} />

        <div className="flex flex-col">
          <AppStockIndicator status={product.stock} />
          <h1 className="h2-b mt-2 text-text">{title}</h1>
          {farmer && (
            <AppRating
              value={farmer.rating}
              count={farmer.ordersCount}
              showStars
              className="mt-3"
            />
          )}

          <p className="mt-6 flex items-baseline gap-2">
            <span className="num h1-b text-primary">{formatNaira(product.priceKobo)}</span>
            <span className="b1-r text-ts">per {product.unit}</span>
          </p>

          <p className="b1-r mt-5 text-pretty text-ts">{productDescription(product)}</p>

          {farmer && (
            <div className="mt-6 space-y-3 rounded-card border border-primary/20 bg-primary-light p-4 sm:p-5">
              <Link
                href={`/farmers/${farmer.slug}`}
                className="group flex items-center gap-3 rounded-full bg-white p-1.5 pr-4 shadow-xs transition-shadow hover:shadow-sm"
              >
                <span className="relative flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary-light text-xs font-bold text-primary">
                  {farmer.avatar ? (
                    <Image src={farmer.avatar} alt="" fill sizes="36px" className="object-cover" />
                  ) : (
                    initials(farmer.name)
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="b2-b block truncate text-text group-hover:text-primary">
                    {farmer.name}
                  </span>
                  <span className="f1-r block truncate text-ts">{farmer.location}</span>
                </span>
              </Link>
              {farmer.verified && (
                <p className="b2-m flex items-center gap-2 text-primary">
                  <CircleCheck className="size-4" aria-hidden />
                  {siteConfig.verifiedLabel} Farmer
                </p>
              )}
            </div>
          )}

          <div className="mt-6">
            <ProductPurchase
              productId={product.id}
              name={product.name}
              unit={product.unit}
              priceKobo={product.priceKobo}
              farmerName={farmer?.name}
              disabled={product.stock === 'out_of_stock'}
            />
          </div>

          <dl className="mt-6 divide-y border-y">
            {DETAILS.map((d) => (
              <div key={d.label} className="flex items-center justify-between gap-4 py-3.5">
                <dt className="b2-r text-ts">{d.label}</dt>
                <dd className="b2-b text-right text-text">{d.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
