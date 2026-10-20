'use client';

import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { z } from 'zod';
import AppMultiCombobox from '@/components/AppMultiCombobox';
import AppSelect from '@/components/AppSelect';
import StepActions from '@/app/(auth)/components/StepActions';
import { MONTHLY_VOLUMES } from '@/lib/business/plans';
import { FARM_PRODUCE_GROUPS, MAX_FARM_PRODUCE, ORDERS_PER_WEEK } from '@/lib/constants';
import { businessNeedsSchema, type BusinessNeedsValues } from '@/lib/validations/signup.schema';

/** Business step 2: spend, what they buy, how often. Drives the recommended plan on step 3. */
export default function BusinessNeedsStep({
  defaults,
  onBack,
  onDone,
}: {
  defaults: BusinessNeedsValues;
  onBack: (values: BusinessNeedsValues) => void;
  onDone: (values: BusinessNeedsValues) => void;
}) {
  const form = useForm<BusinessNeedsValues, unknown, z.output<typeof businessNeedsSchema>>({
    resolver: zodResolver(businessNeedsSchema),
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
      <AppSelect
        label="Monthly order volume"
        placeholder="Select your usual spend"
        options={MONTHLY_VOLUMES}
        hint="An estimate is fine. It helps us suggest a plan."
        error={errors.monthlyVolume?.message}
        {...form.register('monthlyVolume')}
      />
      <Controller
        control={form.control}
        name="produce"
        render={({ field }) => (
          <AppMultiCombobox
            label="What do you buy most?"
            placeholder="Type to search produce"
            hint="For example tomatoes, rodo or onions. Not listed? Type it and add it."
            groups={FARM_PRODUCE_GROUPS}
            value={field.value}
            onChange={field.onChange}
            onBlur={field.onBlur}
            allowCustom
            max={MAX_FARM_PRODUCE}
            error={errors.produce?.message}
          />
        )}
      />
      <AppSelect
        label="Orders or events per week"
        placeholder="Select one"
        options={ORDERS_PER_WEEK}
        error={errors.ordersPerWeek?.message}
        {...form.register('ordersPerWeek')}
      />
      <StepActions onBack={() => onBack(form.getValues())} />
    </form>
  );
}
