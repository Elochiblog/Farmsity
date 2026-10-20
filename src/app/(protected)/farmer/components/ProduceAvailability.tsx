'use client';

import Image from 'next/image';
import AppAvailabilityToggle from '@/components/AppAvailabilityToggle';
import { useToast } from '@/components/ToastProvider';
import { useInventory, useInventoryHydrated, withChanges } from '@/lib/farmer/useInventory';
import { formatNaira } from '@/lib/utils';
import type { Product } from '@/types/catalogue.types';

/** Toggle each listing available / unavailable for buyers (saves straight away). */
export default function ProduceAvailability({ products }: { products: Product[] }) {
  const hydrated = useInventoryHydrated();
  const byProduct = useInventory((s) => s.byProduct);
  const update = useInventory((s) => s.update);
  const { showSuccess } = useToast();

  return (
    <ul className="divide-y overflow-hidden rounded-card border bg-surface shadow-xs">
      {products.map((p) => {
        // Price + availability as the farmer set them on Inventory
        const listing = withChanges(p, hydrated ? byProduct[p.id] : undefined);
        const available = listing.available;
        return (
          <li
            key={p.id}
            // Narrow phones: the switch wraps under the name instead of truncating it
            className="flex flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3 sm:px-5"
          >
            <span className="relative size-12 shrink-0 overflow-hidden rounded-xl bg-primary-light">
              {p.image && <Image src={p.image} alt="" fill sizes="48px" className="object-cover" />}
            </span>
            <div className="min-w-32 flex-1">
              <p className="b2-b text-text">{p.name}</p>
              <p className="f1-r text-ts">
                <span className="num">{formatNaira(listing.priceKobo)}</span> / {p.unit}
              </p>
            </div>
            <AppAvailabilityToggle
              className="ml-auto"
              checked={available}
              label={p.name}
              onCheckedChange={(v) => {
                // TODO(Phase 4): PATCH /farmer/products/:id/availability
                update(p.id, { available: v });
                showSuccess(
                  `${p.name} ${v ? 'available' : 'hidden'}`,
                  v
                    ? 'Buyers can order it again.'
                    : "Buyers won't see it until you turn it back on.",
                );
              }}
            />
          </li>
        );
      })}
    </ul>
  );
}
