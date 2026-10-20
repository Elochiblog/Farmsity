'use client';

import { useState } from 'react';
import { CircleCheck, Clock, Package, Plus, TriangleAlert } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppPageHeader from '@/components/AppPageHeader';
import AppPill from '@/components/AppPill';
import AppSectionHeader from '@/components/AppSectionHeader';
import AppStatCard from '@/components/AppStatCard';
import { useToast } from '@/components/ToastProvider';
import { useInventory, useInventoryHydrated, withChanges } from '@/lib/farmer/useInventory';
import { formatDate, formatNaira } from '@/lib/utils';
import type { Product } from '@/types/catalogue.types';
import ListingCard from './ListingCard';
import RequestProduceDialog from './RequestProduceDialog';

/** Inventory: what's available this week, stock levels, prices, new-produce requests. */
export default function InventoryManager({ products }: { products: Product[] }) {
  const hydrated = useInventoryHydrated();
  const byProduct = useInventory((s) => s.byProduct);
  const update = useInventory((s) => s.update);
  const requests = useInventory((s) => s.requests);
  const request = useInventory((s) => s.request);
  const { showSuccess } = useToast();
  const [requesting, setRequesting] = useState(false);

  const changes = hydrated ? byProduct : {};
  const listings = products.map((p) => withChanges(p, changes[p.id]));
  const available = listings.filter((l) => l.available).length;
  const attention = listings.filter((l) => l.stock !== 'in_stock').length;

  return (
    <div className="space-y-6">
      <AppPageHeader
        title="Inventory"
        badge={
          <p className="b2-r text-ts">
            Set what&apos;s available this week and your price per unit. Buyers see changes straight
            away.
          </p>
        }
        actions={
          <AppButton startIcon={<Plus />} onClick={() => setRequesting(true)}>
            Request new produce
          </AppButton>
        }
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        <AppStatCard tone="highlight" icon={Package} label="Listed" value={listings.length} />
        <AppStatCard icon={CircleCheck} label="Available now" value={available} />
        <AppStatCard
          icon={TriangleAlert}
          label="Low or out of stock"
          value={attention}
          className="col-span-2 lg:col-span-1"
        />
      </div>

      <section aria-label="Your produce" className="grid gap-4 xl:grid-cols-2">
        {products.map((p) => (
          <ListingCard
            key={p.id}
            product={p}
            change={changes[p.id]}
            onChange={(change, message) => {
              // TODO(Phase 4): PATCH /farmer/products/:id
              update(p.id, change);
              showSuccess('Saved', message);
            }}
          />
        ))}
      </section>

      {hydrated && requests.length > 0 && (
        <section className="space-y-3">
          <AppSectionHeader eyebrow="Waiting for review" />
          <ul className="divide-y overflow-hidden rounded-card border bg-surface shadow-xs">
            {requests.map((r) => (
              <li
                key={r.id}
                className="flex flex-wrap items-center gap-x-3 gap-y-1 px-4 py-3.5 sm:px-5"
              >
                <div className="min-w-40 flex-1">
                  <p className="b2-b text-text">{r.name}</p>
                  <p className="f1-r text-ts">
                    <span className="num">{formatNaira(r.priceKobo)}</span> / {r.unit} · sent{' '}
                    {formatDate(r.sentAt)}
                  </p>
                </div>
                <AppPill tone="warning" caps icon={<Clock aria-hidden />}>
                  In review
                </AppPill>
              </li>
            ))}
          </ul>
        </section>
      )}

      <RequestProduceDialog
        open={requesting}
        onOpenChange={setRequesting}
        onSubmit={(r) => {
          // TODO(Phase 4): POST /farmer/listing-requests
          request(r);
          showSuccess('Sent for review', 'Our field team will check it within 24 hours.');
        }}
      />
    </div>
  );
}
