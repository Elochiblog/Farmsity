'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, LockKeyhole, ReceiptText } from 'lucide-react';
import type { z } from 'zod';
import AppCheckbox from '@/components/AppCheckbox';
import AppCheckboxChips from '@/components/AppCheckboxChips';
import AppInput from '@/components/AppInput';
import AppRadioChips from '@/components/AppRadioChips';
import AuthChoiceLabel from '@/app/(auth)/components/AuthChoiceLabel';
import AppNote from '@/components/AppNote';
import StepActions from '@/app/(auth)/components/StepActions';
import { foundingCopy } from '@/lib/config/site.config';
import { COMMISSION_LABEL } from '@/lib/farmer/money';
import {
  FARMER_CROPS,
  FARMER_LANGUAGES,
  FARMER_SUPPLIES,
  farmerApplicationSchema,
  type FarmerApplicationValues,
} from '@/lib/validations/signup.schema';

const CHIP_LEGEND = 'b1-b mb-3 sm:text-lg';

/** Farmer step 2: the farm, what it supplies, language for calls. Submitting sends the application. */
export default function FarmerFarmStep({
  defaults,
  onDone,
}: {
  defaults: FarmerApplicationValues;
  onDone: (values: FarmerApplicationValues) => Promise<void>;
}) {
  const [sending, setSending] = useState(false);
  const form = useForm<FarmerApplicationValues, unknown, z.output<typeof farmerApplicationSchema>>({
    resolver: zodResolver(farmerApplicationSchema),
    defaultValues: defaults,
    mode: 'onTouched',
  });
  const { errors } = form.formState;
  const growsCrops = useWatch({ control: form.control, name: 'supplies' }).includes('Crops');

  return (
    <form
      onSubmit={form.handleSubmit(async () => {
        setSending(true);
        try {
          await onDone(form.getValues());
        } catch {
          setSending(false);
        }
      })}
      noValidate
      className="space-y-6 sm:space-y-7"
    >
      <AppInput
        label="Farm name"
        inputSize="lg"
        autoComplete="organization"
        error={errors.farmName?.message}
        {...form.register('farmName')}
      />
      <AppInput
        label="Town and state"
        inputSize="lg"
        autoComplete="address-level2"
        placeholder="Odeda, Ogun State"
        error={errors.location?.message}
        {...form.register('location')}
      />
      <AppInput
        label="Nearest market or landmark"
        inputSize="lg"
        placeholder="Lafenwa market"
        error={errors.landmark?.message}
        {...form.register('landmark')}
      />

      <Controller
        control={form.control}
        name="supplies"
        render={({ field }) => (
          <AppCheckboxChips
            label="What do you supply?"
            size="lg"
            legendClassName={CHIP_LEGEND}
            options={FARMER_SUPPLIES}
            value={field.value}
            onChange={field.onChange}
            error={errors.supplies?.message}
          />
        )}
      />

      {growsCrops && (
        <Controller
          control={form.control}
          name="crops"
          render={({ field }) => (
            <AppCheckboxChips
              label="What do you grow?"
              size="lg"
              legendClassName={CHIP_LEGEND}
              options={FARMER_CROPS}
              value={field.value}
              onChange={field.onChange}
              error={errors.crops?.message}
            />
          )}
        />
      )}

      <AppInput
        label="Farm size (approximate)"
        inputSize="lg"
        placeholder="2 hectares"
        error={errors.farmSize?.message}
        {...form.register('farmSize')}
      />

      <Controller
        control={form.control}
        name="language"
        render={({ field }) => (
          <div>
            <AuthChoiceLabel>Language for calls and messages</AuthChoiceLabel>
            <AppRadioChips
              variant="pill"
              ariaLabel="Language for calls and messages"
              options={FARMER_LANGUAGES}
              value={field.value || undefined}
              onChange={field.onChange}
              error={errors.language?.message}
            />
          </div>
        )}
      />

      <AppNote icon={LockKeyhole} tone="cream">
        No bank details yet. You add your payout account after our farm visit.
      </AppNote>

      {/* The one place before a farmer's account where the commission is shown (the review) */}
      <AppNote icon={ReceiptText} tone="green" title="The farmer terms in short">
        <ul className="list-disc space-y-1 pl-5">
          <li>Our team visits your farm first, at no cost to you.</li>
          <li>
            We keep {COMMISSION_LABEL} of the produce value of each order, shown on every payout.{' '}
            {foundingCopy.farmers} pay no commission {foundingCopy.forPeriod}.
          </li>
          <li>You are paid by bank transfer after each delivery is confirmed.</li>
        </ul>
      </AppNote>

      <AppCheckbox
        label={
          <>
            I agree to the{' '}
            <Link
              href="/farmer-terms"
              target="_blank"
              className="font-medium text-primary hover:underline"
            >
              Farmer terms
            </Link>
            , including the {COMMISSION_LABEL} commission and how payouts work.
          </>
        }
        error={errors.agreeTerms?.message}
        {...form.register('agreeTerms')}
      />

      <StepActions
        submitLabel="Send my application"
        submitIcon={<ArrowRight />}
        loading={sending}
      />
    </form>
  );
}
