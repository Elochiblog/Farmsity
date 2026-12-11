'use client';

import { useState } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { PhoneCall, Plus, X } from 'lucide-react';
import type { z } from 'zod';
import AppButton from '@/components/AppButton';
import AppCheckboxChips from '@/components/AppCheckboxChips';
import AppInput from '@/components/AppInput';
import AppNote from '@/components/AppNote';
import AppRadioChips from '@/components/AppRadioChips';
import AuthChoiceLabel from '@/app/(auth)/components/AuthChoiceLabel';
import StepActions from '@/app/(auth)/components/StepActions';
import { BUSINESS_TYPES } from '@/lib/constants';
import { KITCHEN_DELIVERY_DAYS, RECEIVING_WINDOWS, zoneFor } from '@/lib/delivery/zones';
import {
  businessDetailsSchema,
  staplesSchema,
  type BusinessDetailsValues,
  type StaplesValues,
} from '@/lib/validations/signup.schema';
import DeliveryZoneNote from './DeliveryZoneNote';
import StaplesEditor, { type StapleLine } from './StaplesEditor';

const MAX_LOCATIONS = 5;

/** Card on the kitchen setup page: heading row + body. */
function SetupCard({
  title,
  aside,
  children,
}: {
  title: string;
  aside?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-card border bg-white p-5 sm:p-6">
      <div className="mb-5 flex items-baseline justify-between gap-3">
        <h2 className="h6-b text-text">{title}</h2>
        {aside && <span className="f1-m text-ts">{aside}</span>}
      </div>
      {children}
    </section>
  );
}

/**
 * Buyer step 2 (business), Figma "Set up your kitchen": kitchen details (name, type, address,
 * delivery days, receiving window, optional TIN) and the weekly staples in one go. `served` is
 * false when we don't deliver to the main kitchen yet (→ waitlist).
 */
export default function KitchenSetupStep({
  defaults,
  staples,
  onDone,
}: {
  defaults: BusinessDetailsValues;
  staples: StapleLine[];
  onDone: (
    values: BusinessDetailsValues,
    staples: StaplesValues,
    served: boolean,
  ) => Promise<void> | void;
}) {
  const form = useForm<BusinessDetailsValues, unknown, z.output<typeof businessDetailsSchema>>({
    resolver: zodResolver(businessDetailsSchema),
    defaultValues: defaults,
    mode: 'onTouched',
  });
  const { errors, isSubmitting } = form.formState;
  const addresses = useWatch({ control: form.control, name: 'addresses' });
  const [items, setItems] = useState(staples);
  const [staplesError, setStaplesError] = useState<string>();

  const removeAddress = (i: number) =>
    form.setValue(
      'addresses',
      addresses.filter((_, j) => j !== i),
      { shouldValidate: form.formState.isSubmitted },
    );

  const onSubmit = form.handleSubmit(async (values) => {
    // Extra kitchens must be on a route too; the main one decides between finishing and the waitlist
    const unserved = values.addresses.findIndex((a, i) => i > 0 && !zoneFor(a));
    if (unserved > 0) {
      form.setError(`addresses.${unserved}`, {
        message: "We don't deliver to this area yet. Remove it for now and add it when we do.",
      });
      return;
    }
    const parsed = staplesSchema.safeParse({ items, days: values.deliveryDays });
    if (!parsed.success) return setStaplesError(parsed.error.issues[0]?.message);
    try {
      await onDone(form.getValues(), parsed.data, !!zoneFor(values.addresses[0]));
    } catch {
      // The wizard shows its own error; let the button work again
    }
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5 sm:space-y-6">
      <SetupCard title="Kitchen details">
        <div className="space-y-6">
          <AppInput
            label="Business name"
            inputSize="lg"
            autoComplete="organization"
            placeholder="Ewa Kitchen"
            error={errors.businessName?.message}
            {...form.register('businessName')}
          />

          <Controller
            control={form.control}
            name="businessType"
            render={({ field }) => (
              <div>
                <AuthChoiceLabel>Business type</AuthChoiceLabel>
                <AppRadioChips
                  variant="soft"
                  ariaLabel="Business type"
                  options={BUSINESS_TYPES}
                  value={field.value || undefined}
                  onChange={field.onChange}
                  error={errors.businessType?.message}
                />
              </div>
            )}
          />

          <div className="space-y-4">
            {addresses.map((_, i) => (
              <AppInput
                key={i}
                label={i === 0 ? 'Delivery address' : `Location ${i + 1}`}
                inputSize="lg"
                autoComplete={i === 0 ? 'street-address' : 'off'}
                placeholder="12 Admiralty Way, Lekki Phase 1"
                error={errors.addresses?.[i]?.message}
                endAdornment={
                  i > 0 && (
                    <AppButton
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`Remove location ${i + 1}`}
                      onClick={() => removeAddress(i)}
                    >
                      <X />
                    </AppButton>
                  )
                }
                {...form.register(`addresses.${i}`)}
              />
            ))}
            {addresses.length < MAX_LOCATIONS && (
              <button
                type="button"
                onClick={() => form.setValue('addresses', [...addresses, ''])}
                className="b2-m inline-flex cursor-pointer items-center gap-2 text-left text-primary hover:underline"
              >
                <Plus className="size-4 shrink-0" strokeWidth={2.5} aria-hidden />
                Cook in more than one place? Add another address
              </button>
            )}
            <DeliveryZoneNote zone={zoneFor(addresses[0])} />
          </div>

          <Controller
            control={form.control}
            name="deliveryDays"
            render={({ field }) => (
              <AppCheckboxChips
                label="Delivery days"
                hint="Restaurants usually take two deliveries a week."
                size="lg"
                legendClassName="b1-b mb-2 sm:text-lg"
                options={KITCHEN_DELIVERY_DAYS}
                formatLabel={(d) => d.slice(0, 3)}
                value={field.value ?? []}
                onChange={(days) => {
                  field.onChange(days);
                  setStaplesError(undefined);
                }}
                error={errors.deliveryDays?.message}
              />
            )}
          />

          <Controller
            control={form.control}
            name="receivingWindow"
            render={({ field }) => (
              <div>
                <AuthChoiceLabel>Receiving window</AuthChoiceLabel>
                <AppRadioChips
                  variant="soft"
                  ariaLabel="Receiving window"
                  options={RECEIVING_WINDOWS}
                  value={field.value || undefined}
                  onChange={field.onChange}
                  error={errors.receivingWindow?.message}
                />
              </div>
            )}
          />

          <AppInput
            label="TIN (optional)"
            inputSize="lg"
            inputMode="numeric"
            placeholder="12345678-0001"
            hint="Your tax ID, printed on VAT invoices. You can add it later."
            error={errors.tin?.message}
            {...form.register('tin')}
          />
        </div>
      </SetupCard>

      <SetupCard title="Your weekly staples" aside="Per week">
        <p className="f1-r -mt-3 mb-4 text-ts">
          Measured in kg, bunches and tubers. Rough amounts are fine.
        </p>
        <StaplesEditor
          items={items}
          onChange={(next) => {
            setItems(next);
            setStaplesError(undefined);
          }}
        />
        {staplesError && (
          <p role="alert" className="f1-m mt-3 text-error">
            {staplesError}
          </p>
        )}
      </SetupCard>

      <AppNote icon={PhoneCall}>
        Your account manager will call to confirm your staples list before your first order.
      </AppNote>

      <StepActions submitLabel="Save and continue" loading={isSubmitting} />
    </form>
  );
}
