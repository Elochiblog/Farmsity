'use client';

import { useRouter } from 'next/navigation';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  ArrowRight,
  Clock,
  CreditCard,
  Landmark,
  Lock,
  MapPin,
  ShoppingBasket,
  Smartphone,
} from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppCard from '@/components/AppCard';
import AppEmptyState from '@/components/AppEmptyState';
import AppInput from '@/components/AppInput';
import AppOrderSummary from '@/components/AppOrderSummary';
import AppRadioCards, { type AppRadioCardOption } from '@/components/AppRadioCards';
import AppRadioChips from '@/components/AppRadioChips';
import { useToast } from '@/components/ToastProvider';
import { Skeleton } from '@/components/ui/skeleton';
import { useBasket } from '@/lib/basket/useBasket';
import { useBasketItems } from '@/lib/basket/useBasketItems';
import { usePlacedOrders } from '@/lib/orders/usePlacedOrders';
import { useSavedAddresses, useSavedAddressesHydrated } from '@/lib/profile/useSavedAddresses';
import { siteConfig } from '@/lib/config/site.config';
import { DELIVERY_WINDOWS } from '@/lib/constants';
import {
  checkoutSchema,
  type CheckoutValues,
  type PaymentMethod,
} from '@/lib/validations/checkout.schema';
import { formatNaira, newOrderId } from '@/lib/utils';

const PAYMENT_OPTIONS: AppRadioCardOption<PaymentMethod>[] = [
  {
    value: 'card',
    label: 'Debit / Credit Card',
    icon: CreditCard,
    description: 'Visa, Mastercard or Verve',
  },
  {
    value: 'transfer',
    label: 'Bank Transfer',
    icon: Landmark,
    description: 'Pay into a one-time account number',
  },
  {
    value: 'ussd',
    label: 'USSD / Bank App',
    icon: Smartphone,
    description: 'Dial a code or approve in your bank app',
  },
];

/** What happens after "Place Order" for each method. */
const PAYMENT_NOTES: Record<PaymentMethod, string> = {
  card: "You'll enter your card details in Paystack's secure payment window.",
  transfer:
    'Paystack will show a one-time account number. Your order is confirmed as soon as the transfer lands.',
  ussd: 'Paystack will show a USSD code to dial, or let you approve the payment in your bank app.',
};

/** Section heading with a green icon — matches the checkout cards in the design. */
function SectionTitle({
  icon: Icon,
  children,
}: {
  icon?: typeof Clock;
  children: React.ReactNode;
}) {
  return (
    <h2 className="h6-b mb-5 flex items-center gap-2.5 text-text">
      {Icon && <Icon className="size-5 shrink-0 text-primary" aria-hidden />}
      {children}
    </h2>
  );
}

export default function CheckoutForm() {
  const router = useRouter();
  const basket = useBasketItems();
  const clear = useBasket((s) => s.clear);
  const addOrder = usePlacedOrders((s) => s.addOrder);
  const { showSuccess, showError } = useToast();

  const form = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      address: '',
      area: '',
      landmark: '',
      note: '',
      window: '9am – 11am',
      payment: 'card',
    },
  });
  const { errors, isSubmitting } = form.formState;
  const deliveryWindow = useWatch({ control: form.control, name: 'window' });
  const payment = useWatch({ control: form.control, name: 'payment' });
  const [typedAddress, typedArea] = useWatch({ control: form.control, name: ['address', 'area'] });
  const savedHydrated = useSavedAddressesHydrated();
  const savedAddresses = useSavedAddresses((s) => s.addresses);
  const selectedSaved = savedAddresses.find(
    (a) => a.address === typedAddress && a.area === typedArea,
  )?.id;
  const applySaved = (id: string) => {
    const a = savedAddresses.find((x) => x.id === id);
    if (!a) return;
    const opts = { shouldValidate: form.formState.isSubmitted, shouldDirty: true };
    form.setValue('address', a.address, opts);
    form.setValue('area', a.area, opts);
    form.setValue('landmark', a.landmark ?? '', opts);
  };

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      // TODO(Phase 3): POST /orders → open Paystack Popup with { email, amount: totalKobo, reference: orderId,
      // channels: PAYSTACK_CHANNELS[values.payment] } → verify on the server (webhook) before confirming.
      await new Promise((r) => setTimeout(r, 900));
      const orderId = newOrderId();
      const address = [values.address, values.area].filter(Boolean).join(', ');
      // TEMPORARY: keep the order in this browser so "Track Order" works until the orders API exists.
      addOrder({
        id: orderId,
        status: 'confirmed',
        placedAt: new Date().toISOString(),
        itemsCount: basket.items.length,
        lines: basket.items.map((i) => ({ productId: i.product.id, quantity: i.quantity })),
        address,
        deliveryWindow: values.window,
        deliveryKobo: basket.deliveryKobo,
        totalKobo: basket.totalKobo,
      });
      const params = new URLSearchParams({ order: orderId, window: values.window, address });
      router.replace(`/buyer/checkout/confirmed?${params}`);
      clear();
      showSuccess('Order placed', `${formatNaira(basket.totalKobo)} · ${values.window} tomorrow`);
    } catch {
      showError("Couldn't place order", 'Nothing was charged. Please try again.');
    }
  });

  if (!basket.hydrated) {
    return (
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]" aria-busy>
        <div className="space-y-6">
          <Skeleton className="h-72 rounded-card" />
          <Skeleton className="h-44 rounded-card" />
        </div>
        <Skeleton className="h-96 rounded-card" />
      </div>
    );
  }

  if (basket.items.length === 0 && !isSubmitting) {
    return (
      <AppEmptyState
        icon={ShoppingBasket}
        title="Nothing to check out yet"
        description="Your basket is empty. Add some fresh produce first."
        action={
          <AppButton href="/buyer/browse" endIcon={<ArrowRight />}>
            Browse Produce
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
        <AppCard as="section">
          <SectionTitle icon={MapPin}>Delivery Address</SectionTitle>
          {savedHydrated && savedAddresses.length > 0 && (
            <div className="mb-5">
              <p className="b2-b mb-2 text-text">Deliver to a saved address</p>
              <AppRadioChips
                ariaLabel="Saved addresses"
                options={savedAddresses.map((a) => ({ value: a.id, label: a.label }))}
                value={selectedSaved}
                onChange={applySaved}
              />
            </div>
          )}
          <div className="space-y-4">
            <AppInput
              label="Full Address"
              placeholder="12 Admiralty Way, Lekki Phase 1"
              autoComplete="street-address"
              error={errors.address?.message}
              {...form.register('address')}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <AppInput
                label="Area / LGA"
                placeholder="Lekki, Eti-Osa"
                autoComplete="address-level2"
                error={errors.area?.message}
                {...form.register('area')}
              />
              <AppInput
                label="Landmark"
                placeholder="Near Shoprite"
                {...form.register('landmark')}
              />
            </div>
            <AppInput
              label="Delivery Note (optional)"
              placeholder="Leave at the gate / call on arrival"
              error={errors.note?.message}
              {...form.register('note')}
            />
          </div>
        </AppCard>

        <AppCard as="section">
          <SectionTitle icon={Clock}>Delivery Window · Tomorrow</SectionTitle>
          <Controller
            control={form.control}
            name="window"
            render={({ field }) => (
              <AppRadioChips
                ariaLabel="Delivery window"
                options={DELIVERY_WINDOWS}
                value={field.value}
                onChange={field.onChange}
                error={errors.window?.message}
              />
            )}
          />
          <p className="f1-r mt-3 text-ts">
            Your farmer harvests the morning of delivery — earlier windows mean fresher produce.
          </p>
        </AppCard>

        <AppCard as="section">
          <SectionTitle icon={CreditCard}>Payment Method</SectionTitle>
          <Controller
            control={form.control}
            name="payment"
            render={({ field }) => (
              <AppRadioCards
                ariaLabel="Payment method"
                options={PAYMENT_OPTIONS}
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />

          <p className="b2-r mt-4 rounded-btn-radius bg-muted px-4 py-3 text-ts">
            {PAYMENT_NOTES[payment]}
          </p>
          <p className="f1-r mt-4 flex items-center gap-1.5 text-ts">
            <Lock className="size-3.5 shrink-0" aria-hidden />
            Payments are processed securely by Paystack. {siteConfig.name} never sees or stores your
            card details.
          </p>
        </AppCard>
      </div>

      <AppOrderSummary
        lines={basket.items.map((i) => ({
          id: i.product.id,
          name: i.product.localName ? `${i.product.name} (${i.product.localName})` : i.product.name,
          quantity: i.quantity,
          amountKobo: i.lineTotalKobo,
          image: i.product.image,
        }))}
        subtotalKobo={basket.subtotalKobo}
        deliveryKobo={basket.deliveryKobo}
        totalKobo={basket.totalKobo}
        note={
          <p className="f1-r rounded-btn-radius bg-cream px-3.5 py-2.5 text-ts">
            Delivery window: <span className="font-bold text-text">{deliveryWindow}</span> ·
            Tomorrow
          </p>
        }
      >
        <AppButton type="submit" size="lg" fullWidth loading={isSubmitting}>
          Place Order · <span className="num">{formatNaira(basket.totalKobo)}</span>
        </AppButton>
      </AppOrderSummary>
    </form>
  );
}
