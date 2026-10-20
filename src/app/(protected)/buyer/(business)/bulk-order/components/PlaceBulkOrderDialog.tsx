'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { CalendarClock, ReceiptText, ShieldCheck } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppInput from '@/components/AppInput';
import AppModal from '@/components/AppModal';
import AppRadioChips from '@/components/AppRadioChips';
import { useToast } from '@/components/ToastProvider';
import { type BusinessPlan, BUSINESS_WINDOWS, leadLabel } from '@/lib/business/plans';
import { ADDRESS_HINT } from '@/lib/constants';
import { usePlacedOrders } from '@/lib/orders/usePlacedOrders';
import { useSavedAddresses } from '@/lib/profile/useSavedAddresses';
import { fullAddress } from '@/lib/validations/profile.schema';
import { formatNaira, newOrderId } from '@/lib/utils';
import type { Product } from '@/types/catalogue.types';

export interface BulkLine {
  product: Product;
  quantity: number;
  amountKobo: number;
}

/** Review step for a bulk order: where, when, how it's paid. Then places it and opens the confirmation. */
export default function PlaceBulkOrderDialog({
  open,
  onOpenChange,
  plan,
  lines,
  totals,
  onPlaced,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  plan: BusinessPlan;
  lines: BulkLine[];
  totals: { subtotalKobo: number; discountKobo: number; totalKobo: number };
  onPlaced: () => void;
}) {
  const router = useRouter();
  const { showSuccess } = useToast();
  const addOrder = usePlacedOrders((s) => s.addOrder);
  const saved = useSavedAddresses((s) => s.addresses);
  const [addressId, setAddressId] = useState<string>();
  const [typed, setTyped] = useState('');
  const [typedError, setTypedError] = useState<string>();
  const [pickedWindow, setDeliveryWindow] = useState<string>();
  const [placing, setPlacing] = useState(false);
  const day = leadLabel(plan.id);
  // Derived at render: saved addresses and the plan load from the browser after the first render
  const chosen = saved.find((a) => a.id === addressId) ?? saved[0];
  const premiumOnly = (w?: string) => w === '5am – 7am' && plan.id !== 'premium';
  const deliveryWindow =
    pickedWindow && !premiumOnly(pickedWindow) ? pickedWindow : plan.earliestWindow;

  const place = async () => {
    const address = chosen?.address ?? typed.trim();
    if (!chosen) {
      const check = fullAddress.safeParse(address);
      if (!check.success) return setTypedError(check.error.issues[0].message);
    }
    setPlacing(true);
    // TODO(Phase 5): POST /orders/bulk → Net-30 invoice line, or Paystack for pay-per-order plans
    await new Promise((r) => setTimeout(r, 700));
    const id = newOrderId();
    addOrder({
      id,
      status: 'confirmed',
      placedAt: new Date().toISOString(),
      itemsCount: lines.length,
      lines: lines.map((l) => ({ productId: l.product.id, quantity: l.quantity })),
      address,
      deliveryWindow,
      deliveryKobo: 0,
      totalKobo: totals.totalKobo,
    });
    onPlaced();
    showSuccess(
      'Bulk order placed',
      `${formatNaira(totals.totalKobo)} · ${day}, ${deliveryWindow}`,
    );
    router.push(
      `/buyer/checkout/confirmed?${new URLSearchParams({ order: id, window: deliveryWindow, address, day })}`,
    );
  };

  return (
    <AppModal
      open={open}
      onOpenChange={onOpenChange}
      title="Review bulk order"
      description={`${lines.length} items · ${formatNaira(totals.totalKobo)}${totals.discountKobo ? ` after ${formatNaira(totals.discountKobo)} discount` : ''}`}
      className="max-h-[90dvh] overflow-y-auto"
      footer={
        <div className="flex w-full flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <AppButton variant="outline" onClick={() => onOpenChange(false)} disabled={placing}>
            Back
          </AppButton>
          <AppButton onClick={place} loading={placing}>
            Place order · {formatNaira(totals.totalKobo)}
          </AppButton>
        </div>
      }
    >
      <div className="space-y-5">
        <section className="space-y-2">
          <h3 className="b2-b text-text">Deliver to</h3>
          {saved.length > 0 ? (
            <>
              <AppRadioChips
                ariaLabel="Delivery address"
                options={saved.map((a) => ({ value: a.id, label: a.label }))}
                value={chosen?.id}
                onChange={setAddressId}
              />
              {chosen && <p className="f1-r text-ts">{chosen.address}</p>}
            </>
          ) : (
            <AppInput
              label="Delivery address"
              hint={ADDRESS_HINT}
              autoComplete="street-address"
              value={typed}
              error={typedError}
              onChange={(e) => {
                setTyped(e.target.value);
                setTypedError(undefined);
              }}
            />
          )}
        </section>

        <section className="space-y-2">
          <h3 className="b2-b flex items-center gap-2 text-text">
            <CalendarClock className="size-4 text-primary" aria-hidden />
            Delivery window · {day}
          </h3>
          <AppRadioChips
            ariaLabel="Delivery window"
            options={BUSINESS_WINDOWS.map((w) => ({
              value: w,
              label: premiumOnly(w) ? `${w} · Premium` : w,
              disabled: premiumOnly(w),
            }))}
            value={deliveryWindow}
            onChange={setDeliveryWindow}
          />
        </section>

        <p className="b2-r flex gap-2.5 rounded-xl bg-muted px-3.5 py-3 text-ts">
          {plan.netThirty ? (
            <>
              <ReceiptText className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
              <span>
                Added to your monthly invoice.{' '}
                <strong className="text-text">Pay within 30 days</strong> (Net-30). Free delivery.
              </span>
            </>
          ) : (
            <>
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
              <span>
                You&apos;ll pay securely with Paystack: card, bank transfer or USSD. Free delivery
                on bulk orders.
              </span>
            </>
          )}
        </p>
      </div>
    </AppModal>
  );
}
