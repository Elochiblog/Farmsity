'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { z } from 'zod';
import AppInput from '@/components/AppInput';
import StepActions from '@/app/(auth)/components/StepActions';
import { farmerAboutSchema, type FarmerAboutValues } from '@/lib/validations/signup.schema';

/** Farmer step 1: name, phone, email, farm location. */
export default function FarmerAboutStep({
  defaults,
  onDone,
}: {
  defaults: FarmerAboutValues;
  onDone: (values: FarmerAboutValues) => void;
}) {
  const form = useForm<FarmerAboutValues, unknown, z.output<typeof farmerAboutSchema>>({
    resolver: zodResolver(farmerAboutSchema),
    defaultValues: defaults,
    mode: 'onTouched',
  });
  const { errors } = form.formState;

  return (
    <form
      onSubmit={form.handleSubmit(() => onDone(form.getValues()))}
      noValidate
      className="space-y-5"
    >
      <AppInput
        label="Full name"
        autoComplete="name"
        error={errors.fullName?.message}
        {...form.register('fullName')}
      />
      <AppInput
        label="Phone number"
        startAddon="+234"
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        hint="Order alerts come here by SMS and WhatsApp. No password needed."
        error={errors.phone?.message}
        {...form.register('phone')}
      />
      <AppInput
        label="Email address"
        type="email"
        inputMode="email"
        autoComplete="email"
        error={errors.email?.message}
        {...form.register('email')}
      />
      <AppInput
        label="Farm location"
        autoComplete="address-level2"
        hint="Town and state where your farm is, for example Abeokuta, Ogun State."
        error={errors.location?.message}
        {...form.register('location')}
      />
      <StepActions />
    </form>
  );
}
