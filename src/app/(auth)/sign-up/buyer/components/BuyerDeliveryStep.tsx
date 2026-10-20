'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { z } from 'zod';
import AppInput from '@/components/AppInput';
import StepActions from '@/app/(auth)/components/StepActions';
import { siteConfig } from '@/lib/config/site.config';
import { ADDRESS_HINT, LANDMARK_HINT } from '@/lib/constants';
import { buyerDeliverySchema, type BuyerDeliveryValues } from '@/lib/validations/signup.schema';

/** Buyer step 2: where to deliver. Submitting sends the phone code. */
export default function BuyerDeliveryStep({
  defaults,
  onBack,
  onDone,
}: {
  defaults: BuyerDeliveryValues;
  /** Receives the current values so they survive going back */
  onBack: (values: BuyerDeliveryValues) => void;
  onDone: (values: BuyerDeliveryValues) => void;
}) {
  const [sent, setSent] = useState(false);
  const form = useForm<BuyerDeliveryValues, unknown, z.output<typeof buyerDeliverySchema>>({
    resolver: zodResolver(buyerDeliverySchema),
    defaultValues: defaults,
    mode: 'onTouched',
  });
  const { errors } = form.formState;

  return (
    <form
      onSubmit={form.handleSubmit(() => {
        setSent(true); // keep the spinner while /verify loads
        onDone(form.getValues());
      })}
      noValidate
      className="space-y-5"
    >
      <AppInput
        label="Delivery address"
        hint={ADDRESS_HINT}
        autoComplete="street-address"
        error={errors.address?.message}
        {...form.register('address')}
      />
      <AppInput
        label="Landmark (optional)"
        hint={LANDMARK_HINT}
        error={errors.landmark?.message}
        {...form.register('landmark')}
      />
      <p className="f1-r text-ts">
        We deliver across {siteConfig.launchCity} for now. You can add more addresses later in your
        profile.
      </p>

      <StepActions
        submitLabel="Start Shopping"
        loading={sent}
        onBack={() => onBack(form.getValues())}
      />
    </form>
  );
}
