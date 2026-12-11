'use client';

import { Plus } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppPhotoSlot from '@/components/AppPhotoSlot';
import AppPrice from '@/components/AppPrice';
import { useToast } from '@/components/ToastProvider';
import { useBasket } from '@/lib/basket/useBasket';
import type { weeklyProduce } from '../data/landing.data';

/**
 * Homepage produce tile. "+" adds the item to the (local) basket — it carries over once the visitor
 * signs in. Items not in the catalogue yet link to Browse instead.
 */
export default function WeeklyProduceCard({ item }: { item: (typeof weeklyProduce)[number] }) {
  const add = useBasket((s) => s.add);
  const { showSuccess } = useToast();
  const label = `Add ${item.name} to basket`;

  return (
    <article className="flex w-full flex-col overflow-hidden rounded-card border bg-surface shadow-xs transition-shadow duration-300 hover:shadow-md">
      <AppPhotoSlot
        src={item.photo.src}
        label={item.photo.label}
        position={item.photo.position}
        sizes="(min-width: 1280px) 200px, (min-width: 640px) 33vw, 50vw"
        className="aspect-[3/2]"
      />
      <div className="flex flex-1 flex-col p-3 sm:p-3.5">
        <p className="f1-m flex items-center gap-1.5 text-primary">
          <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-secondary" />
          Picked {item.harvestDay}
        </p>
        <h3 className="b1-b mt-1.5 text-text">{item.name}</h3>
        <p className="f1-r mt-0.5 text-ts">{item.farm}</p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <AppPrice
            kobo={item.priceKobo}
            unit={item.unit}
            className="text-text [&>span]:font-normal"
          />
          {item.productId ? (
            <AppButton
              size="icon-sm"
              aria-label={label}
              className="shrink-0 rounded-full"
              onClick={() => {
                add(item.productId!);
                showSuccess(`${item.name} added to basket`, `From ${item.farm}`);
              }}
            >
              <Plus />
            </AppButton>
          ) : (
            <AppButton
              size="icon-sm"
              href="/buyer/browse"
              aria-label={`Shop ${item.name}`}
              className="shrink-0 rounded-full"
            >
              <Plus />
            </AppButton>
          )}
        </div>
      </div>
    </article>
  );
}
