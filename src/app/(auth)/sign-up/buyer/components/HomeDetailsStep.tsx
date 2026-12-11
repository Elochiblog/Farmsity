'use client';

import { Controller, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { z } from 'zod';
import AppInput from '@/components/AppInput';
import AppRadioChips from '@/components/AppRadioChips';
import AuthChoiceLabel from '@/app/(auth)/components/AuthChoiceLabel';
import StepActions from '@/app/(auth)/components/StepActions';
import { DELIVERY_DAYS, zoneFor } from '@/lib/delivery/zones';
import { HOUSEHOLD_SIZES } from '@/lib/signup/staples';
import { homeDetailsSchema, type HomeDetailsValues } from '@/lib/validations/signup.schema';
import DeliveryZoneNote from './DeliveryZoneNote';

/**
 * Buyer step 3 (home): first name, address, household size, delivery day. The area's arrival window
 * shows as soon as we recognise the address; `served` is false when we don't deliver there yet.
 */
export default function HomeDetailsStep({
  defaults,
  onDone,
}: {
  defaults: HomeDetailsValues;
  onDone: (values: HomeDetailsValues, served: boolean) => void;
}) {
  const form = useForm<HomeDetailsValues, unknown, z.output<typeof homeDetailsSchema>>({
    resolver: zodResolver(homeDetailsSchema),
    defaultValues: defaults,
    mode: 'onTouched',
  });
  const { errors } = form.formState;
  const zone = zoneFor(useWatch({ control: form.control, name: 'address' }));

  return (
    <form
      onSubmit={form.handleSubmit((v) => onDone(form.getValues(), !!zoneFor(v.address)))}
      noValidate
      className="space-y-6 sm:space-y-7"
    >
      <AppInput
        label="First name"
        inputSize="lg"
        autoComplete="given-name"
        error={errors.firstName?.message}
        {...form.register('firstName')}
      />
      <AppInput
        label="Where should we deliver?"
        inputSize="lg"
        autoComplete="street-address"
        placeholder="Flat 4, 9 Allen Avenue, Ikeja"
        error={errors.address?.message}
        {...form.register('address')}
      />

      <Controller
        control={form.control}
        name="householdSize"
        render={({ field }) => (
          <div>
            <AuthChoiceLabel>How many people do you cook for?</AuthChoiceLabel>
            <AppRadioChips
              variant="pill"
              ariaLabel="How many people do you cook for?"
              options={HOUSEHOLD_SIZES}
              value={field.value || undefined}
              onChange={field.onChange}
              error={errors.householdSize?.message}
            />
          </div>
        )}
      />

      <Controller
        control={form.control}
        name="deliveryDay"
        render={({ field }) => (
          <div>
            <AuthChoiceLabel>Preferred delivery day</AuthChoiceLabel>
            <AppRadioChips
              variant="pill"
              ariaLabel="Preferred delivery day"
              options={DELIVERY_DAYS}
              value={field.value || undefined}
              onChange={field.onChange}
              error={errors.deliveryDay?.message}
            />
          </div>
        )}
      />

      <DeliveryZoneNote zone={zone} home />
      <StepActions submitLabel="Choose my starter basket" />
    </form>
  );
}
