'use client';

import { ArrowRight, Repeat, Truck } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppProduceCard from '@/components/AppProduceCard';
import AppSkeleton from '@/components/AppSkeleton';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/components/ToastProvider';
import { starterBasketById } from '@/lib/basket/starterBaskets';
import { useBasket } from '@/lib/basket/useBasket';
import { useBasketItems } from '@/lib/basket/useBasketItems';
import { produceMeta } from '@/lib/catalogue/produce';
import type { BuyerWeek } from '@/lib/delivery/schedule';
import { zoneFor } from '@/lib/delivery/zones';
import { useHouseholdPlan } from '@/lib/household/useHouseholdPlan';
import { useProfileEdit } from '@/lib/profile/useProfileEdits';
import { formatNaira } from '@/lib/utils';
import type { Farmer, Product } from '@/types/catalogue.types';
import AppPageHeader from '@/components/AppPageHeader';

/** Green card: the next delivery still open for changes and what's in the basket for it. */
function NextDeliveryCard({
  week,
  hours,
  userId,
}: {
  week: BuyerWeek;
  hours?: string;
  userId: string;
}) {
  const basket = useBasketItems();
  const { plan } = useHouseholdPlan(userId);
  const named = starterBasketById(plan.basketId);
  const empty = basket.hydrated && basket.items.length === 0;
  const what = named
    ? named.name
    : `${basket.items.length} ${basket.items.length === 1 ? 'item' : 'items'} · ${formatNaira(basket.subtotalKobo)}`;

  return (
    <section
      aria-labelledby="next-delivery"
      className="relative flex flex-col justify-between gap-6 overflow-hidden rounded-card bg-primary p-6 text-white sm:p-7 lg:p-8"
    >
      <Truck
        aria-hidden
        className="pointer-events-none absolute -right-6 -bottom-8 size-40 text-white/5 sm:size-48"
      />
      <div className="relative space-y-2">
        <p id="next-delivery" className="f1-m tracking-widest text-cream/80 uppercase">
          Next delivery
        </p>
        <p className="h5-b text-white sm:text-2xl lg:text-[1.75rem] lg:leading-tight">
          {week.open.long}
          {hours && `, ${hours}`}
        </p>
        {!basket.hydrated ? (
          <AppSkeleton className="h-5 w-64 bg-white/15" />
        ) : (
          <p className="b2-r text-white/80 sm:text-base">
            {empty ? 'Nothing in your basket yet' : what} · change by {week.open.cutoff.weekday}
          </p>
        )}
      </div>
      <div className="relative flex flex-wrap gap-2">
        {empty ? (
          <AppButton variant="gold" href="/buyer/starter-basket" endIcon={<ArrowRight />}>
            Choose a basket
          </AppButton>
        ) : (
          <>
            <AppButton variant="gold" href="/buyer/basket">
              Edit basket
            </AppButton>
            <AppButton
              variant="inverse"
              href="/buyer/checkout"
              className="bg-white/10 text-white hover:bg-white/20"
            >
              Check out
            </AppButton>
          </>
        )}
      </div>
    </section>
  );
}

/** "Repeat every 2 weeks": the same basket goes in every other delivery day. */
function RepeatCard({ week, userId }: { week: BuyerWeek; userId: string }) {
  const { hydrated, plan, setPlan } = useHouseholdPlan(userId);
  const { showSuccess } = useToast();
  return (
    <section className="flex flex-col justify-between gap-5 rounded-card border bg-white p-6 sm:p-7">
      <div className="flex items-start gap-4">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-cream text-primary">
          <Repeat className="size-5" aria-hidden />
        </span>
        <div className="min-w-0 space-y-1">
          <h2 id="repeat-title" className="b1-b text-text sm:text-lg">
            Repeat every 2 weeks
          </h2>
          <p id="repeat-hint" className="b2-r text-ts">
            We put the same basket in for every other {week.open.weekday}. Change or skip it any
            time before the cut-off.
          </p>
        </div>
      </div>
      <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl bg-muted px-4 py-3">
        <span className="b2-m text-text">{plan.repeat ? 'On' : 'Off'}</span>
        <Switch
          aria-labelledby="repeat-title"
          aria-describedby="repeat-hint"
          disabled={!hydrated}
          checked={plan.repeat}
          onCheckedChange={(repeat) => {
            setPlan({ repeat });
            showSuccess(
              repeat ? 'Basket repeats every 2 weeks' : 'Repeat turned off',
              repeat ? `Next one: ${week.open.long}` : undefined,
            );
          }}
        />
      </label>
    </section>
  );
}

/**
 * Household home: greeting, the next delivery (open for changes) with the basket, the repeat
 * setting, and this week's produce from the farms.
 */
export default function HouseholdHome({
  userId,
  firstName,
  location,
  greeting,
  week,
  produce,
}: {
  userId: string;
  firstName: string;
  location: string;
  greeting: string;
  week: BuyerWeek;
  produce: { product: Product; farmer?: Farmer }[];
}) {
  const edit = useProfileEdit(userId);
  const add = useBasket((s) => s.add);
  const { showSuccess } = useToast();
  const where = edit?.location || location;
  const zone = zoneFor(where);

  return (
    <div className="space-y-8 lg:space-y-10">
      <AppPageHeader
        title={`${greeting}, ${edit?.firstName || firstName}`}
        subtitle={`Household · ${where}`}
      />

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-6">
        <NextDeliveryCard week={week} hours={zone?.hours} userId={userId} />
        <RepeatCard week={week} userId={userId} />
      </div>

      <section aria-labelledby="this-week" className="space-y-4 lg:space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 id="this-week" className="h5-b text-text lg:text-2xl">
              This week from our farms
            </h2>
            <p className="b2-r mt-1 text-ts">Prices fixed Monday to Sunday.</p>
          </div>
          <AppButton
            variant="link"
            href="/buyer/browse"
            endIcon={<ArrowRight />}
            className="shrink-0"
          >
            See all
          </AppButton>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {produce.map(({ product, farmer }, i) => (
            <AppProduceCard
              key={product.id}
              eager={i < 4}
              variant="shop"
              meta={produceMeta(product, false)}
              product={product}
              farmer={farmer}
              href={`/buyer/browse/${product.id}`}
              onAdd={() => {
                add(product.id);
                showSuccess(
                  `${product.name} added to basket`,
                  farmer ? `From ${farmer.name}` : undefined,
                );
              }}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
