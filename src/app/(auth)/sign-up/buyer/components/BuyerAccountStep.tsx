'use client';

import { Controller, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Home, Store } from 'lucide-react';
import type { z } from 'zod';
import AppInput from '@/components/AppInput';
import AppPasswordInput from '@/components/AppPasswordInput';
import AppSegmentedControl from '@/components/AppSegmentedControl';
import AppSelect from '@/components/AppSelect';
import StepActions from '@/app/(auth)/components/StepActions';
import { PASSWORD_HINT } from '@/lib/auth/password';
import { ADDRESS_HINT, BUSINESS_TYPES } from '@/lib/constants';
import { buyerAccountSchema, type BuyerAccountValues } from '@/lib/validations/signup.schema';
import type { AccountType } from '@/types/auth.types';

const TYPE_HINT: Record<AccountType, string> = {
  household: 'Fresh produce for your home and family.',
  business: 'For caterers, restaurants, vendors and other food businesses',
};

/** Buyer step 1. Household: name, phone, email. Business: business details + contact + address. */
export default function BuyerAccountStep({
  defaults,
  askPasswordAgain,
  onTypeChange,
  onDone,
}: {
  defaults: BuyerAccountValues;
  /** Came back after a refresh: everything is kept except the password */
  askPasswordAgain?: boolean;
  /** Household ↔ Business changes the number of steps, so the page updates its header */
  onTypeChange: (type: AccountType) => void;
  /** Receives the raw form values (kept as typed, so going back shows them unchanged) */
  onDone: (values: BuyerAccountValues) => void;
}) {
  const form = useForm<BuyerAccountValues, unknown, z.output<typeof buyerAccountSchema>>({
    resolver: zodResolver(buyerAccountSchema),
    defaultValues: defaults,
    mode: 'onTouched',
  });
  const business = useWatch({ control: form.control, name: 'accountType' }) === 'business';
  const { errors } = form.formState;

  return (
    <form
      onSubmit={form.handleSubmit(() => onDone(form.getValues()))}
      noValidate
      className="space-y-5"
    >
      <Controller
        control={form.control}
        name="accountType"
        render={({ field }) => (
          <div className="space-y-2">
            <AppSegmentedControl<AccountType>
              fullWidth
              ariaLabel="Account type"
              value={field.value}
              onChange={(v) => {
                field.onChange(v);
                form.clearErrors();
                onTypeChange(v);
              }}
              options={[
                { value: 'household', label: 'Household', icon: <Home aria-hidden /> },
                { value: 'business', label: 'Business', icon: <Store aria-hidden /> },
              ]}
            />
            <p className="f1-r text-ts">{TYPE_HINT[field.value]}</p>
          </div>
        )}
      />

      {business && (
        <>
          <AppInput
            label="Business name"
            autoComplete="organization"
            error={errors.businessName?.message}
            {...form.register('businessName')}
          />
          <AppSelect
            label="Business type"
            placeholder="Select one"
            options={BUSINESS_TYPES}
            error={errors.businessType?.message}
            {...form.register('businessType')}
          />
        </>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <AppInput
          label={business ? 'Contact first name' : 'First name'}
          autoComplete="given-name"
          error={errors.firstName?.message}
          {...form.register('firstName')}
        />
        <AppInput
          label={business ? 'Contact last name' : 'Last name'}
          autoComplete="family-name"
          error={errors.lastName?.message}
          {...form.register('lastName')}
        />
      </div>

      <AppInput
        label="Phone number"
        startAddon="+234"
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        hint="We'll text a code to confirm it's yours."
        error={errors.phone?.message}
        {...form.register('phone')}
      />

      <AppInput
        label={business ? 'Email' : 'Email (optional)'}
        type="email"
        inputMode="email"
        autoComplete="email"
        hint={business ? 'Invoices and receipts are sent here.' : 'For receipts and order updates.'}
        error={errors.email?.message}
        {...form.register('email')}
      />

      <AppPasswordInput
        label="Password"
        autoComplete="new-password"
        hint={
          askPasswordAgain
            ? 'For your security we don’t save passwords while you sign up. Please enter it again.'
            : PASSWORD_HINT
        }
        error={errors.password?.message}
        {...form.register('password')}
      />

      {business && (
        <AppInput
          label="Business address"
          autoComplete="street-address"
          hint={ADDRESS_HINT}
          error={errors.address?.message}
          {...form.register('address')}
        />
      )}

      <StepActions />
    </form>
  );
}
