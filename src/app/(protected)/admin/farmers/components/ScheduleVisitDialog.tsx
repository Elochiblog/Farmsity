'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import AppButton from '@/components/AppButton';
import AppInput from '@/components/AppInput';
import AppModal from '@/components/AppModal';
import AppSelect from '@/components/AppSelect';
import type { PipelineApplicant } from '@/lib/admin/useApplicants';
import {
  fieldVisitSchema,
  type FieldVisitValues,
  VISIT_WINDOWS,
} from '@/lib/validations/admin.schema';

const today = () => new Date().toISOString().slice(0, 10);

/** Book (or move) the field team's farm visit for an applicant. */
export default function ScheduleVisitDialog({
  applicant,
  open,
  onOpenChange,
  onSubmit,
}: {
  /** Kept while the dialog animates closed */
  applicant: PipelineApplicant | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (visit: FieldVisitValues) => void;
}) {
  const form = useForm<FieldVisitValues>({
    resolver: zodResolver(fieldVisitSchema),
    defaultValues: { date: '', window: VISIT_WINDOWS[0] },
  });
  const { errors } = form.formState;

  // Start from the current booking when rescheduling
  useEffect(() => {
    if (open) form.reset(applicant?.visit ?? { date: '', window: VISIT_WINDOWS[0] });
  }, [open, applicant, form]);

  const submit = form.handleSubmit((v) => {
    onSubmit(v);
    onOpenChange(false);
  });

  return (
    <AppModal
      open={open && !!applicant}
      onOpenChange={onOpenChange}
      title={applicant?.visit ? 'Reschedule field visit' : 'Schedule field visit'}
      description={
        applicant
          ? `${applicant.name} · ${applicant.location} · ${applicant.acreage}. We'll WhatsApp them the time.`
          : undefined
      }
      footer={
        <>
          <AppButton variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </AppButton>
          <AppButton onClick={submit}>{applicant?.visit ? 'Update visit' : 'Book visit'}</AppButton>
        </>
      }
    >
      <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
        <AppInput
          label="Visit date"
          type="date"
          min={today()}
          error={errors.date?.message}
          {...form.register('date')}
        />
        <AppSelect label="Time" options={VISIT_WINDOWS} {...form.register('window')} />
      </form>
    </AppModal>
  );
}
