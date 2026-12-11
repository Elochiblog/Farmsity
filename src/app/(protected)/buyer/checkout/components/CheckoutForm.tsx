'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  ArrowRight,
  CalendarDays,
  Clock,
  CreditCard,
  Landmark,
  MapPin,
  ShieldCheck,
  ShoppingBasket,
  TriangleAlert,
} from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppEmptyState from '@/components/AppEmptyState';
import AppInput from '@/components/AppInput';
import AppNote from '@/components/AppNote';
import AppOrderSummary from '@/components/AppOrderSummary';
import AppPill from '@/components/AppPill';
import AppRadioCards, { type AppRadioCardOption } from '@/components/AppRadioCards';
import AppRadioChips from '@/components/AppRadioChips';
import { useToast } from '@/components/ToastProvider';
import AppSkeleton from '@/components/AppSkeleton';
import { mockLatency } from '@/lib/api/mockLatency';
import { useBasket } from '@/lib/basket/useBasket';
import { useBasketItems } from '@/lib/basket/useBasketItems';
import { useBusinessWeek } from '@/lib/business/useBusinessWeek';
import { farmLabel, produceTitle } from '@/lib/catalogue/produce';
import { buyerWeek } from '@/lib/delivery/schedule';
import { HOME_MIN_BASKET_KOBO, zoneFor } from '@/lib/delivery/zones';
import { BULK_KG, businessCharges, orderCharges, VAT_LABEL } from '@/lib/orders/pricing';
import { usePlacedOrders } from '@/lib/orders/usePlacedOrders';
import { useSavedAddresses, useSavedAddressesHydrated } from '@/lib/profile/useSavedAddresses';
import { useDeliverySettings } from '@/lib/settings/usePlatformSettings';
import { ADDRESS_HINT, LANDMARK_HINT } from '@/lib/constants';
import {
  checkoutSchema,
  type CheckoutValues,
  type PaymentMethod,
} from '@/lib/validations/checkout.schema';
import { cn, formatNaira, formatQuantity, newOrderId } from '@/lib/utils';

/** Kitchens pay with their saved card or by transfer (invoice terms come with the plan). */
const BUSINESS_PAYMENT: AppRadioCardOption<PaymentMethod>[] = [
  {
    value: 'card',
    label: 'Saved card ending 4821',
    icon: CreditCard,
    description: 'Charged when you pay. Short lines are credited after delivery.',
  },
  {
    value: 'transfer',
    label: 'Bank transfer',
    icon: Landmark,
    description: 'Paystack shows a one-time account number. Pay before the cut-off.',
  },
];

const card = 'rounded-card border bg-white p-5 sm:p-6';

/**
 * Checkout (Figma: household + business). Delivery card (date, window, address and zone, with
 * "Change"), the items, payment (kitchens), and the order summary with service fee and VAT.
 * Delivery states: an address outside our zones blocks payment; a bulk order adds the second-van
 * surcharge; past the cut-off the order moves to the next delivery day (shown in a note).
 */
export default function CheckoutForm({
  business,
  userId,
  defaultAddress,
}: {
  business: boolean;
  userId: string;
  /** Kitchens: their delivery address. Homes start from their primary saved address. */
  defaultAddress?: string;
}) {
  const router = useRouter();
  const basket = useBasketItems();
  const clear = useBasket((s) => s.clear);
  const addOrder = usePlacedOrders((s) => s.addOrder);
  const { showSuccess, showError } = useToast();
  const businessPlan = useBusinessWeek(userId);
  // Homes take the vans' days; worked out once the basket has loaded (client time, no SSR mismatch)
  const week = useMemo(
    () => (business ? businessPlan?.week : basket.hydrated ? buyerWeek() : undefined),
    [business, businessPlan, basket.hydrated],
  );

  const { windows } = useDeliverySettings();
  const savedHydrated = useSavedAddressesHydrated();
  const savedAddresses = useSavedAddresses((s) => s.addresses);
  const startAddress = defaultAddress ?? savedAddresses.find((a) => a.primary)?.address ?? '';

  const form = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      address: defaultAddress ?? '',
      landmark: '',
      note: '',
      window: windows[0] ?? '7am – 9am',
      payment: 'card',
    },
  });
  const { errors, isSubmitting } = form.formState;
  const [editing, setEditing] = useState(false);

  // Homes: fill the primary saved address once it loads (unless they've typed one)
  useEffect(() => {
    if (!business && savedHydrated && !form.getValues('address') && startAddress) {
      form.setValue('address', startAddress);
    }
  }, [business, savedHydrated, startAddress, form]);

  const deliveryWindow = useWatch({ control: form.control, name: 'window' });
  // Only the windows Ops has open (Settings); a closed choice moves to the first open window
  useEffect(() => {
    if (!windows.includes(deliveryWindow)) form.setValue('window', windows[0]);
  }, [windows, deliveryWindow, form]);
  const typedAddress = useWatch({ control: form.control, name: 'address' });
  const zone = zoneFor(typedAddress);
  const selectedSaved = savedAddresses.find((a) => a.address === typedAddress.trim())?.id;
  const applySaved = (id: string) => {
    const a = savedAddresses.find((x) => x.id === id);
    if (!a) return;
    const opts = { shouldValidate: form.formState.isSubmitted, shouldDirty: true };
    form.setValue('address', a.address, opts);
    form.setValue('landmark', a.landmark ?? '', opts);
    form.setValue('note', a.instructions ?? '', opts);
  };

  const lines = basket.items.map((i) => ({ productId: i.product.id, quantity: i.quantity }));
  const charges = business
    ? businessCharges(basket.subtotalKobo, lines, zone)
    : { bulk: false, ...orderCharges(basket.subtotalKobo, basket.deliveryKobo) };
  const underMinimum = !business && basket.subtotalKobo < HOME_MIN_BASKET_KOBO;
  const outOfZone = typedAddress.trim().length > 5 && !zone;
  const blocked = outOfZone || underMinimum;
  const showEditor = editing || !typedAddress.trim() || !!errors.address;

  const onSubmit = form.handleSubmit(async (values) => {
    if (!windows.includes(values.window)) {
      form.setError('window', { message: 'That window just closed. Choose another one.' });
      return;
    }
    if (blocked || !week) return;
    try {
      // TODO(Phase 3): POST /orders → open Paystack Popup with { email, amount: totalKobo, reference: orderId,
      // channels: PAYSTACK_CHANNELS[values.payment] } → verify on the server (webhook) before confirming.
      await mockLatency(900);
      const orderId = newOrderId();
      const address = values.address;
      // TEMPORARY: keep the order in this browser so "Track Order" works until the orders API exists.
      addOrder({
        id: orderId,
        status: 'confirmed',
        placedAt: new Date().toISOString(),
        itemsCount: basket.items.length,
        lines,
        address,
        deliveryWindow: values.window,
        deliveryKobo: charges.deliveryKobo + charges.surchargeKobo,
        totalKobo: charges.totalKobo,
      });
      const params = new URLSearchParams({
        order: orderId,
        window: values.window,
        address,
        day: week.open.short,
      });
      router.replace(`/buyer/checkout/confirmed?${params}`);
      clear();
      showSuccess('Order placed', `${formatNaira(charges.totalKobo)} · ${week.open.long}`);
    } catch {
      showError("Couldn't place order", 'Nothing was charged. Please try again.');
    }
  });

  if (!basket.hydrated || !week) {
    return (
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_24rem]" aria-busy>
        <div className="space-y-6">
          <AppSkeleton className="h-44 rounded-card" />
          <AppSkeleton className="h-72 rounded-card" />
        </div>
        <AppSkeleton className="h-96 rounded-card" />
      </div>
    );
  }

  if (basket.items.length === 0 && !isSubmitting) {
    return (
      <AppEmptyState
        icon={ShoppingBasket}
        title="Nothing to check out yet"
        description={
          business
            ? 'This week’s order is empty. Load your standing order or shop first.'
            : 'Your basket is empty. Choose a starter basket or shop first.'
        }
        action={
          <AppButton
            href={business ? '/buyer/basket' : '/buyer/starter-basket'}
            endIcon={<ArrowRight />}
          >
            {business ? 'This week’s order' : 'Choose a starter basket'}
          </AppButton>
        }
      />
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] xl:grid-cols-[minmax(0,1fr)_24rem]"
    >
      <div className="min-w-0 space-y-6">
        {/* Delivery */}
        <section aria-labelledby="delivery-title" className={card}>
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 id="delivery-title" className="h6-b text-text">
              Delivery
            </h2>
            {!showEditor && (
              <AppButton variant="link" size="sm" onClick={() => setEditing(true)}>
                Change
              </AppButton>
            )}
          </div>

          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <CalendarDays className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
              <span className="b2-r text-text sm:text-base">
                <span className="font-bold">{week.open.long}</span>, {deliveryWindow}
              </span>
            </li>
            {!showEditor && (
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                <span className="b2-r min-w-0 text-text sm:text-base">
                  {typedAddress}
                  {zone && <span className="text-ts"> · {zone.name}</span>}
                </span>
              </li>
            )}
          </ul>
          {business && zone && !showEditor && (
            <AppPill tone="neutral" className="mt-3">
              Flat fee for your zone · {formatNaira(zone.feeKobo)}
            </AppPill>
          )}

          {week.rolled && (
            <AppNote tone="gold" icon={Clock} className="mt-4">
              {week.rolled.from.weekday}&rsquo;s orders closed {week.rolled.closedAt}, so this order
              goes on <span className="font-bold">{week.open.long}</span>.
            </AppNote>
          )}

          {showEditor && (
            <div className="mt-5 space-y-4 border-t pt-5">
              {savedHydrated && !business && savedAddresses.length > 0 && (
                <div>
                  <p className="b2-b mb-2 text-text">Deliver to a saved address</p>
                  <AppRadioChips
                    ariaLabel="Saved addresses"
                    options={savedAddresses.map((a) => ({ value: a.id, label: a.label }))}
                    value={selectedSaved}
                    onChange={applySaved}
                  />
                </div>
              )}
              <AppInput
                label="Delivery address"
                autoComplete="street-address"
                hint={ADDRESS_HINT}
                error={errors.address?.message}
                {...form.register('address')}
              />
              <AppInput
                label="Landmark (optional)"
                hint={LANDMARK_HINT}
                {...form.register('landmark')}
              />
              <AppInput
                label="Note for the rider (optional)"
                hint={
                  business
                    ? 'For example, who receives the crates and which entrance to use.'
                    : 'For example, leave at the gate or call on arrival.'
                }
                error={errors.note?.message}
                {...form.register('note')}
              />
              <Controller
                control={form.control}
                name="window"
                render={({ field }) => (
                  <div>
                    <p className="b2-b mb-2 text-text">Delivery window</p>
                    <AppRadioChips
                      ariaLabel="Delivery window"
                      options={windows}
                      value={field.value}
                      onChange={field.onChange}
                      error={errors.window?.message}
                    />
                  </div>
                )}
              />
              {editing && typedAddress.trim() && (
                <AppButton variant="outline" size="sm" onClick={() => setEditing(false)}>
                  Done
                </AppButton>
              )}
            </div>
          )}

          {outOfZone && (
            <AppNote tone="cream" icon={TriangleAlert} className="mt-4">
              We don&rsquo;t deliver to this address yet. Vans run to Lekki to Victoria Island,
              Ikeja, and Yaba and Surulere. Use an address in one of these areas to pay.
            </AppNote>
          )}
        </section>

        {/* Items */}
        <section aria-labelledby="items-title" className={card}>
          <div className="mb-2 flex items-center justify-between gap-3">
            <h2 id="items-title" className="h6-b text-text">
              {business ? 'This week’s order' : 'Your basket'}{' '}
              <span className="num b2-r text-ts">({basket.items.length})</span>
            </h2>
            <AppButton variant="link" size="sm" href="/buyer/basket">
              Edit
            </AppButton>
          </div>
          <ul className="divide-y">
            {basket.items.map((i) => (
              <li key={i.product.id} className="flex items-center gap-3 py-3 last:pb-0">
                <span className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-primary-light">
                  {i.product.image && (
                    <Image
                      src={i.product.image}
                      alt=""
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="b2-b block truncate text-text">{produceTitle(i.product)}</span>
                  <span className="f1-r block truncate text-ts">{farmLabel(i.farmer)}</span>
                </span>
                <span className="text-right">
                  <span className="num b2-b block text-text">{formatNaira(i.lineTotalKobo)}</span>
                  <span className="num f1-r block text-ts">
                    {formatQuantity(i.quantity, i.product.unit)}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          {charges.bulk && (
            <AppNote tone="cream" className="mt-4">
              Over {BULK_KG} kg, so this order goes on a second van. A flat bulk surcharge of{' '}
              {formatNaira(charges.surchargeKobo)} is added to delivery.
            </AppNote>
          )}
        </section>

        {/* Payment (kitchens choose; homes pay in Paystack's window) */}
        {business && (
          <section aria-labelledby="payment-title" className={card}>
            <h2 id="payment-title" className="h6-b mb-4 text-text">
              Payment
            </h2>
            <Controller
              control={form.control}
              name="payment"
              render={({ field }) => (
                <AppRadioCards
                  ariaLabel="Payment method"
                  options={BUSINESS_PAYMENT}
                  value={field.value}
                  onChange={field.onChange}
                />
              )}
            />
          </section>
        )}
      </div>

      <AppOrderSummary
        subtotalLabel="Produce"
        subtotalKobo={charges.subtotalKobo}
        serviceKobo={charges.serviceKobo}
        serviceHint={business && 'Covers farmer verification, quality checks and support.'}
        deliveryLabel={`Delivery${zone ? ` · ${zone.name}` : ''}`}
        deliveryKobo={charges.deliveryKobo}
        surchargeKobo={charges.surchargeKobo}
        vat={{
          label: `VAT (${VAT_LABEL} on service fee and delivery)`,
          amountKobo: charges.vatKobo,
        }}
        totalKobo={charges.totalKobo}
        note={
          underMinimum && (
            <p className="f1-r rounded-btn-radius bg-gold-light px-3.5 py-2.5 text-text">
              The minimum basket is {formatNaira(HOME_MIN_BASKET_KOBO)}. Add{' '}
              <span className="num font-bold">
                {formatNaira(HOME_MIN_BASKET_KOBO - basket.subtotalKobo)}
              </span>{' '}
              more to pay.
            </p>
          )
        }
      >
        <AppButton type="submit" size="lg" fullWidth loading={isSubmitting} disabled={blocked}>
          Pay <span className="num">{formatNaira(charges.totalKobo)}</span>
        </AppButton>
        <p className={cn('f1-r flex items-start gap-2 pt-1 text-ts')}>
          <ShieldCheck className="mt-px size-4 shrink-0 text-primary" aria-hidden />
          Secured by Paystack. Your money is held until the delivery is confirmed.
        </p>
      </AppOrderSummary>
    </form>
  );
}
