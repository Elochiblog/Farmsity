'use client';

import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { z } from 'zod';
import AppInput from '@/components/AppInput';
import AppMultiCombobox from '@/components/AppMultiCombobox';
import AppSelect from '@/components/AppSelect';
import StepActions from '@/app/(auth)/components/StepActions';
import { FARM_PRODUCE_GROUPS, MAX_FARM_PRODUCE, YEARS_FARMING } from '@/lib/constants';
import { farmerFarmSchema, type FarmerFarmValues } from '@/lib/validations/signup.schema';

/** Farmer step 2: farm name, size, what they grow, experience. */
export default function FarmerFarmStep({
  defaults,
  onBack,
  onDone,
}: {
  defaults: FarmerFarmValues;
  onBack: (values: FarmerFarmValues) => void;
  onDone: (values: FarmerFarmValues) => void;
}) {
  const form = useForm<FarmerFarmValues, unknown, z.output<typeof farmerFarmSchema>>({
    resolver: zodResolver(farmerFarmSchema),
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
        label="Farm name"
        autoComplete="organization"
        error={errors.farmName?.message}
        {...form.register('farmName')}
      />
      <AppInput
        label="Farm size (approximate)"
        hint="For example, 2 hectares or 5 plots."
        error={errors.farmSize?.message}
        {...form.register('farmSize')}
      />
      <Controller
        control={form.control}
        name="produce"
        render={({ field }) => (
          <AppMultiCombobox
            label="What do you grow?"
            placeholder="Type to search crops"
            hint="For example tomatoes, ugu or yam. Not listed? Type it and add it."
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
        label="Years farming"
        placeholder="Select one"
        options={YEARS_FARMING}
        error={errors.yearsFarming?.message}
        {...form.register('yearsFarming')}
      />
      <StepActions onBack={() => onBack(form.getValues())} />
    </form>
  );
}
