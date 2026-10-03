"use client";

import { toast } from "sonner";
import { ProduceCard } from "@/components/shared";
import { useBasket } from "@/features/basket/store";
import type { Farmer, Product } from "@/types";

export function FreshTodayGrid({ items }: { items: { product: Product; farmer?: Farmer }[] }) {
  const add = useBasket((s) => s.add);
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
      {items.map(({ product, farmer }) => (
        <ProduceCard
          key={product.id}
          product={product}
          farmer={farmer}
          href={`/buyer/browse/${product.id}`}
          onAdd={() => {
            add(product.id);
            toast.success(`${product.name} added to basket`, {
              description: farmer ? `From ${farmer.name}` : undefined,
            });
          }}
        />
      ))}
    </div>
  );
}
