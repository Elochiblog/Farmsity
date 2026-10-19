'use client';

import { ArrowLeft, ArrowRight, ShoppingBasket, Truck } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppEmptyState from '@/components/AppEmptyState';
import AppOrderSummary from '@/components/AppOrderSummary';
import { useToast } from '@/components/ToastProvider';
import { Skeleton } from '@/components/ui/skeleton';
import { useBasket } from '@/lib/basket/useBasket';
import { useBasketItems } from '@/lib/basket/useBasketItems';
import { formatNaira } from '@/lib/utils';
import BasketLineItem from './BasketLineItem';

export default function BasketView() {
  const basket = useBasketItems();
  const setQuantity = useBasket((s) => s.setQuantity);
  const remove = useBasket((s) => s.remove);
  const add = useBasket((s) => s.add);
  const { showToast } = useToast();

  const header = (
    <h1 className="h3-b flex items-center gap-3 text-text">
      <ShoppingBasket className="size-7 shrink-0 text-primary" aria-hidden />
      Your Basket
      {basket.hydrated && basket.items.length > 0 && (
        <span className="b1-r text-ts">
          ({basket.items.length} {basket.items.length === 1 ? 'item' : 'items'})
        </span>
      )}
    </h1>
  );

  if (!basket.hydrated) {
    return (
      <div className="space-y-6" aria-busy>
        {header}
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_22rem]">
          <Skeleton className="h-80 rounded-card" />
          <Skeleton className="h-56 rounded-card" />
        </div>
      </div>
    );
  }

  if (basket.items.length === 0) {
    return (
      <div className="space-y-6">
        {header}
        <AppEmptyState
          icon={ShoppingBasket}
          title="Your basket is empty"
          description="Browse fresh produce from verified farmers, or let the AI Planner build a list for you."
          action={
            <div className="flex flex-col gap-2 sm:flex-row">
              <AppButton href="/buyer/browse" endIcon={<ArrowRight />}>
                Browse Produce
              </AppButton>
              <AppButton variant="outline" href="/buyer/planner">
                Try AI Planner
              </AppButton>
            </div>
          }
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {header}

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="space-y-4">
          <p className="b2-b flex items-center gap-2 rounded-card border border-primary/20 bg-primary-light px-4 py-3 text-primary">
            <Truck className="size-4 shrink-0" aria-hidden />
            {basket.freeDelivery ? (
              'Free delivery on this order!'
            ) : (
              <span>
                Add <span className="num">{formatNaira(basket.toFreeDeliveryKobo)}</span> more for
                free delivery
              </span>
            )}
          </p>

          <ul className="divide-y overflow-hidden rounded-card border bg-surface shadow-xs">
            {basket.items.map((item) => (
              <BasketLineItem
                key={item.product.id}
                item={item}
                onQuantity={(q) => setQuantity(item.product.id, q)}
                onRemove={() => {
                  const { product, quantity } = item;
                  remove(product.id);
                  showToast({
                    type: 'info',
                    title: `${product.name} removed`,
                    action: { label: 'Undo', onClick: () => add(product.id, quantity) },
                  });
                }}
              />
            ))}
          </ul>

          <AppButton
            variant="outline"
            href="/buyer/browse"
            startIcon={<ArrowLeft />}
            className="hidden lg:inline-flex"
          >
            Continue Shopping
          </AppButton>
        </div>

        <AppOrderSummary
          subtotalKobo={basket.subtotalKobo}
          deliveryKobo={basket.deliveryKobo}
          totalKobo={basket.totalKobo}
        >
          <AppButton size="lg" fullWidth href="/buyer/checkout" endIcon={<ArrowRight />}>
            Proceed to Checkout
          </AppButton>
          <AppButton
            variant="ghost"
            fullWidth
            href="/buyer/browse"
            startIcon={<ArrowLeft />}
            className="lg:hidden"
          >
            Continue Shopping
          </AppButton>
        </AppOrderSummary>
      </div>
    </div>
  );
}
