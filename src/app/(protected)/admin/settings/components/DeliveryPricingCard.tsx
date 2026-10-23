'use client';

import { useEffect } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Truck } from 'lucide-react';
import type { z } from 'zod';
import AppButton from '@/components/AppButton';
import AppCard from '@/components/AppCard';
import AppInput from '@/components/AppInput';
import { useToast } from '@/components/ToastProvider';
import {
  DEFAULT_DELIVERY,
  useDeliverySettings,
  usePlatformSettings,
  usePlatformSettingsHydrated,
} from '@/lib/settings/usePlatformSettings';
import { mockLatency } from '@/lib/api/mockLatency';
import { formatNaira } from '@/lib/utils';
import { deliveryPricingSchema, type DeliveryPricingValues } from '@/lib/validations/admin.schema';

const toNaira = (kobo: number) => String(kobo / 100);

/** Flat delivery fee + free-delivery minimum; the basket and checkout use these. */
export default function DeliveryPricingCard() {
  const hydrated = usePlatformSettingsHydrated();
  const delivery = useDeliverySettings();
  const setPricing = usePlatformSettings((s) => s.setPricing);
  const resetDelivery = usePlatformSettings((s) => s.resetDelivery);
  const { showSuccess } = useToast();

  const form = useForm<DeliveryPricingValues, unknown, z.output<typeof deliveryPricingSchema>>({
    resolver: zodResolver(deliveryPricingSchema),
    defaultValues: { fee: toNaira(delivery.feeKobo), freeMin: toNaira(delivery.freeMinKobo) },
  });
  const { errors, isDirty, isSubmitting } = form.formState;

  // Show the saved prices once they load from the browser
  useEffect(() => {
    if (hydrated) {
      form.reset({ fee: toNaira(delivery.feeKobo), freeMin: toNaira(delivery.freeMinKobo) });
    }
  }, [hydrated, delivery.feeKobo, delivery.freeMinKobo, form]);

  // Live preview of the rule as typed (falls back to the saved values while a field is invalid)
  const typed = useWatch({ control: form.control });
  const preview = deliveryPricingSchema.safeParse(typed);
  const fee = preview.success ? preview.data.fee : delivery.feeKobo;
  const freeMin = preview.success ? preview.data.freeMin : delivery.freeMinKobo;
  const isDefault =
    delivery.feeKobo === DEFAULT_DELIVERY.feeKobo &&
    delivery.freeMinKobo === DEFAULT_DELIVERY.freeMinKobo &&
    delivery.windows.length === DEFAULT_DELIVERY.windows.length;

  const submit = form.handleSubmit(async (v) => {
    // TODO(Phase 4): PATCH /admin/settings { deliveryFeeKobo, freeDeliveryMinKobo }
    await mockLatency(400);
    setPricing({ feeKobo: v.fee, freeMinKobo: v.freeMin });
    showSuccess('Delivery pricing saved', 'New baskets use it straight away.');
  });

  return (
    <AppCard as="section" icon={Truck} title="Delivery Pricing">
      <form onSubmit={submit} noValidate className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <AppInput
            label="Delivery fee"
            startAddon="₦"
            inputMode="decimal"
            hint="Flat fee per order"
            error={errors.fee?.message}
            {...form.register('fee')}
          />
          <AppInput
            label="Free delivery from"
            startAddon="₦"
            inputMode="decimal"
            hint="Basket subtotal"
            error={errors.freeMin?.message}
            {...form.register('freeMin')}
          />
        </div>
        <p className="b2-r rounded-btn-radius bg-muted px-4 py-3 text-text" aria-live="polite">
          Orders under <span className="num font-bold">{formatNaira(freeMin)}</span> pay{' '}
          <span className="num font-bold">{fee ? formatNaira(fee) : 'nothing'}</span> delivery; free
          from <span className="num font-bold">{formatNaira(freeMin)}</span>.
        </p>
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
          <AppButton
            variant="ghost"
            size="sm"
            disabled={isDefault}
            onClick={() => {
              resetDelivery();
              showSuccess(
                'Delivery settings reset',
                `All windows open · ${formatNaira(DEFAULT_DELIVERY.feeKobo)} under ${formatNaira(DEFAULT_DELIVERY.freeMinKobo)}.`,
              );
            }}
          >
            Reset delivery to defaults
          </AppButton>
          <AppButton type="submit" disabled={!isDirty} loading={isSubmitting}>
            Save pricing
          </AppButton>
        </div>
      </form>
    </AppCard>
  );
}
