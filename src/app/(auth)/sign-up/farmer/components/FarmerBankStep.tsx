'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CircleCheck, ShieldCheck } from 'lucide-react';
import type { z } from 'zod';
import AppCheckbox from '@/components/AppCheckbox';
import AppInput from '@/components/AppInput';
import AppSelect from '@/components/AppSelect';
import StepActions from '@/app/(auth)/components/StepActions';
import { siteConfig } from '@/lib/config/site.config';
import { NIGERIAN_BANKS } from '@/lib/constants';
import { farmerBankSchema, type FarmerBankValues } from '@/lib/validations/signup.schema';

/** Farmer step 3: payout account + charter. Submitting sends the phone code. */
export default function FarmerBankStep({
  defaults,
  onBack,
  onDone,
}: {
  defaults: FarmerBankValues;
  onBack: (values: FarmerBankValues) => void;
  onDone: (values: FarmerBankValues) => void;
}) {
  const [sent, setSent] = useState(false);
  const form = useForm<FarmerBankValues, unknown, z.output<typeof farmerBankSchema>>({
    resolver: zodResolver(farmerBankSchema),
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
      <div className="b2-r flex gap-3 rounded-card border border-primary/20 bg-primary-light p-4 text-text">
        <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
        <p>
          <strong className="font-bold text-primary">What happens next:</strong> our field team will
          call you within 3 working days to arrange a farm visit and quality check. Once verified,
          your farm goes live on {siteConfig.name}.
        </p>
      </div>

      <AppInput
        label="Bank account number"
        inputMode="numeric"
        autoComplete="off"
        maxLength={10}
        hint="Your sales are paid here. We confirm the account name before your first payout."
        error={errors.accountNumber?.message}
        {...form.register('accountNumber')}
      />
      <AppSelect
        label="Bank"
        placeholder="Select your bank"
        options={NIGERIAN_BANKS}
        error={errors.bank?.message}
        {...form.register('bank')}
      />
      <AppInput
        label="Account name"
        autoComplete="name"
        hint="Exactly as it appears on your bank account."
        error={errors.accountName?.message}
        {...form.register('accountName')}
      />

      <div className="space-y-2">
        <AppCheckbox
          label={`I agree to ${siteConfig.name}'s Farmer Quality Charter`}
          error={errors.agreeCharter?.message}
          {...form.register('agreeCharter')}
        />
        <AppCheckbox
          label="I confirm this is my active bank account"
          error={errors.confirmAccount?.message}
          {...form.register('confirmAccount')}
        />
      </div>

      <StepActions
        submitLabel="Submit Application"
        submitIcon={<CircleCheck />}
        loading={sent}
        onBack={() => onBack(form.getValues())}
      />
    </form>
  );
}
