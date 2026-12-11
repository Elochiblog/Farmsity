'use client';

import { useState } from 'react';
import { ArrowRight, Check, Info } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppNote from '@/components/AppNote';
import {
  STARTER_BASKETS,
  starterBasketItems,
  type StarterBasket,
} from '@/lib/basket/starterBaskets';
import { HOME_MIN_BASKET_KOBO } from '@/lib/delivery/zones';
import { cn, formatNaira, formatQuantity } from '@/lib/utils';

/**
 * "Choose a starter basket": three ready-made baskets as radio cards, priced from this week's farm
 * prices. Used at the end of household sign-up and from the home page ("Change basket").
 */
export default function StarterBasketPicker({
  defaultId = STARTER_BASKETS[0].id,
  submitLabel = 'Continue to checkout',
  onContinue,
}: {
  defaultId?: string;
  submitLabel?: string;
  onContinue: (basket: StarterBasket) => Promise<void> | void;
}) {
  const [selected, setSelected] = useState(defaultId);
  const [saving, setSaving] = useState(false);

  return (
    <form
      noValidate
      onSubmit={async (e) => {
        e.preventDefault();
        const basket = STARTER_BASKETS.find((b) => b.id === selected);
        if (!basket) return;
        setSaving(true);
        try {
          await onContinue(basket);
        } catch {
          setSaving(false);
        }
      }}
      className="space-y-5 sm:space-y-6"
    >
      <div role="radiogroup" aria-label="Starter basket" className="space-y-3 sm:space-y-4">
        {STARTER_BASKETS.map((basket) => {
          const { items, totalKobo } = starterBasketItems(basket);
          const active = basket.id === selected;
          return (
            <button
              key={basket.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setSelected(basket.id)}
              className={cn(
                'flex w-full cursor-pointer items-start gap-4 rounded-card border-2 bg-white p-4 text-left transition-colors focus-visible:ring-[3px] focus-visible:ring-primary/30 focus-visible:outline-none sm:p-5',
                active
                  ? 'border-primary bg-primary-light/40'
                  : 'border-stroke hover:border-primary/30',
              )}
            >
              <span
                aria-hidden
                className={cn(
                  'mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border-2',
                  active ? 'border-primary bg-primary text-white' : 'border-stroke bg-white',
                )}
              >
                {active && <Check className="size-3.5" strokeWidth={3} />}
              </span>
              <span className="min-w-0 flex-1 space-y-1.5">
                <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <span className="b1-b text-text sm:text-lg">{basket.name}</span>
                  <span className="num b1-b text-primary sm:text-lg">{formatNaira(totalKobo)}</span>
                </span>
                <span className="b2-r block text-ts">{basket.blurb}</span>
                <span className="f1-r block text-text">
                  {items
                    .map(
                      ({ product, quantity }) =>
                        `${product.name.replace(/^(Fresh|Roma|White|Yellow|Green) /, '')} ${formatQuantity(quantity, product.unit)}`,
                    )
                    .join(' · ')}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <AppNote tone="cream" icon={Info}>
        Minimum basket {formatNaira(HOME_MIN_BASKET_KOBO)}. Prices are the farms&rsquo; weekly
        prices, fixed Monday to Sunday. You can change anything in your basket before you pay.
      </AppNote>

      <AppButton type="submit" size="lg" fullWidth loading={saving} endIcon={<ArrowRight />}>
        {submitLabel}
      </AppButton>
    </form>
  );
}
