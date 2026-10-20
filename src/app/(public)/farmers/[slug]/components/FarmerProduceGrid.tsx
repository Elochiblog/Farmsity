'use client';

import { useRouter } from 'next/navigation';
import AppProduceCard from '@/components/AppProduceCard';
import type { Farmer, Product } from '@/types/catalogue.types';

/**
 * The farmer's live listings. Cards open the product in the shop; route protection sends visitors
 * who aren't signed in to sign-in first, then straight back to the product.
 */
export default function FarmerProduceGrid({
  products,
  farmer,
}: {
  products: Product[];
  farmer: Farmer;
}) {
  const router = useRouter();
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
      {products.map((p) => (
        <AppProduceCard
          key={p.id}
          variant="browse"
          product={p}
          farmer={farmer}
          href={`/buyer/browse/${p.id}`}
          onAdd={() => router.push(`/buyer/browse/${p.id}`)}
        />
      ))}
    </div>
  );
}
