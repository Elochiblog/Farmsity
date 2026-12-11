'use client';

import { ArrowLeft, ArrowRight, ShoppingBasket, Truck } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppEmptyState from '@/components/AppEmptyState';
import AppOrderSummary from '@/components/AppOrderSummary';
import AppList from '@/components/AppList';
import { useToast } from '@/components/ToastProvider';
import AppSkeleton from '@/components/AppSkeleton';
import { useBasket } from '@/lib/basket/useBasket';
import { useBasketItems } from '@/lib/basket/useBasketItems';
import { formatNaira } from '@/lib/utils';
import { HOME_MIN_BASKET_KOBO } from '@/lib/delivery/zones';
import { orderCharges, VAT_LABEL } from '@/lib/orders/pricing';
import AppPageHeader from '@/components/AppPageHeader';
import BasketLineItem from './BasketLineItem';

export default function BasketView() {
  const basket = useBasketItems();
  const setQuantity = useBasket((s) => s.setQuantity);
  const remove = useBasket((s) => s.remove);
  const add = useBasket((s) => s.add);
  const { showToast } = useToast();

  const charges = orderCharges(basket.subtotalKobo, basket.deliveryKobo);
  const header = (
    <AppPageHeader
      title="Your basket"
      subtitle={
        basket.hydrated && basket.items.length > 0
          ? `${basket.items.length} ${basket.items.length === 1 ? 'item' : 'items'} from named farms`
          : 'Fresh produce from named farms near Lagos.'
      }
      actions={
        <AppButton variant="outline" href="/buyer/starter-basket" className="hidden sm:inline-flex">
          Choose a starter basket
        </AppButton>
      }
    />
  );

  if (!basket.hydrated) {
    return (
      <div className="space-y-6" aria-busy>
        {header}
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_22rem]">
          <AppSkeleton className="h-80 rounded-card" />
          <AppSkeleton className="h-56 rounded-card" />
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
          description="Start from a ready-made basket, or shop this week's harvest from named farms."
          action={
            <div className="flex flex-col gap-2 sm:flex-row">
              <AppButton href="/buyer/starter-basket" endIcon={<ArrowRight />}>
                Choose a starter basket
              </AppButton>
              <AppButton variant="outline" href="/buyer/browse">
                Shop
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

          <AppList>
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
          </AppList>

          <AppButton
            variant="outline"
            href="/buyer/browse"
            startIcon={<ArrowLeft />}
            className="hidden lg:inline-flex"
          >
            Keep shopping
          </AppButton>
        </div>

        <AppOrderSummary
          subtotalLabel="Produce"
          subtotalKobo={charges.subtotalKobo}
          serviceKobo={charges.serviceKobo}
          deliveryKobo={charges.deliveryKobo}
          vat={{ label: `VAT (${VAT_LABEL} on fee and delivery)`, amountKobo: charges.vatKobo }}
          totalKobo={charges.totalKobo}
          note={
            basket.subtotalKobo < HOME_MIN_BASKET_KOBO && (
              <p className="f1-r rounded-btn-radius bg-gold-light px-3.5 py-2.5 text-text">
                Add{' '}
                <span className="num font-bold">
                  {formatNaira(HOME_MIN_BASKET_KOBO - basket.subtotalKobo)}
                </span>{' '}
                more to reach the {formatNaira(HOME_MIN_BASKET_KOBO)} minimum basket.
              </p>
            )
          }
        >
          <AppButton
            size="lg"
            fullWidth
            href={basket.subtotalKobo < HOME_MIN_BASKET_KOBO ? undefined : '/buyer/checkout'}
            disabled={basket.subtotalKobo < HOME_MIN_BASKET_KOBO}
            endIcon={<ArrowRight />}
          >
            Continue to checkout
          </AppButton>
          <AppButton
            variant="ghost"
            fullWidth
            href="/buyer/browse"
            startIcon={<ArrowLeft />}
            className="lg:hidden"
          >
            Keep shopping
          </AppButton>
        </AppOrderSummary>
      </div>
    </div>
  );
}
