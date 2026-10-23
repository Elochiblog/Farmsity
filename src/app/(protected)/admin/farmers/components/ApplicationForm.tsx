'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { z } from 'zod';
import AppButton from '@/components/AppButton';
import AppInput from '@/components/AppInput';
import { applicantSchema, type ApplicantValues } from '@/lib/validations/admin.schema';

const EMPTY: ApplicantValues = {
  fullName: '',
  location: '',
  specialty: '',
  phone: '',
  yearsFarming: '',
  acreage: '',
};

/** "New Farmer Application" card — adds the farmer to the pipeline at Doc Review. */
export default function ApplicationForm({
  id,
  onSubmit,
  onCancel,
}: {
  id: string;
  onSubmit: (values: z.output<typeof applicantSchema>) => Promise<void>;
  onCancel: () => void;
}) {
  const form = useForm<ApplicantValues, unknown, z.output<typeof applicantSchema>>({
    resolver: zodResolver(applicantSchema),
    defaultValues: EMPTY,
    // Not onTouched: an error appearing on blur shifts the 3-column grid and the click on
    // "Add to Pipeline" lands below the moved button
    reValidateMode: 'onChange',
  });
  const { errors, isSubmitting } = form.formState;

  // Opening the card puts the cursor in the first field
  useEffect(() => form.setFocus('fullName'), [form]);

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-24 rounded-card border-2 border-primary bg-surface p-4 sm:p-7"
    >
      <h2 id={`${id}-title`} className="h6-b text-text">
        New Farmer Application
      </h2>
      <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="mt-5 space-y-5">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AppInput
            label="Full Name"
            placeholder="e.g. Emeka Okafor"
            autoComplete="off"
            error={errors.fullName?.message}
            {...form.register('fullName')}
          />
          <AppInput
            label="Farm Location"
            placeholder="Sango-Otta, Ogun State"
            error={errors.location?.message}
            {...form.register('location')}
          />
          <AppInput
            label="Specialty"
            placeholder="e.g. Tomatoes"
            error={errors.specialty?.message}
            {...form.register('specialty')}
          />
          <AppInput
            label="Phone"
            type="tel"
            inputMode="tel"
            placeholder="+234 8xx xxx xxxx"
            error={errors.phone?.message}
            {...form.register('phone')}
          />
          <AppInput
            label="Years Farming"
            inputMode="numeric"
            placeholder="e.g. 12"
            error={errors.yearsFarming?.message}
            {...form.register('yearsFarming')}
          />
          <AppInput
            label="Acreage"
            placeholder="e.g. 2.5 hectares"
            error={errors.acreage?.message}
            {...form.register('acreage')}
          />
        </div>
        <div className="flex flex-col-reverse gap-2 sm:flex-row">
          <AppButton variant="secondary" onClick={onCancel} disabled={isSubmitting}>
            Cancel
          </AppButton>
          <AppButton type="submit" loading={isSubmitting}>
            Add to Pipeline
          </AppButton>
        </div>
      </form>
    </section>
  );
}
