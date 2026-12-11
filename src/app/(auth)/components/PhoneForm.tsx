'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import AppInput from '@/components/AppInput';
import { useSendCode } from '@/lib/auth/useSendCode';
import { phoneFormSchema, type PhoneFormValues } from '@/lib/validations/auth.schema';
import type { AuthFlow } from '@/types/auth.types';
import StepActions from './StepActions';

/** Phone (+234) entry → sends the code → /verify. Used by sign-in and forgot password. */
export default function PhoneForm({
  submitLabel = 'Continue',
  flow,
  next,
}: {
  submitLabel?: string;
  flow: AuthFlow;
  next: string;
}) {
  const sendCode = useSendCode();
  const form = useForm<PhoneFormValues>({
    resolver: zodResolver(phoneFormSchema),
    defaultValues: { phone: '' },
  });
  const { errors, isSubmitting, isSubmitSuccessful } = form.formState;

  // `phone` arrives normalised to +234XXXXXXXXXX by phoneSchema
  const onSubmit = form.handleSubmit(async ({ phone }) => {
    if (!(await sendCode(phone, { to: { flow, next } }))) throw new Error('not-sent');
  });

  return (
    <form
      onSubmit={(e) => void onSubmit(e).catch(() => {})}
      noValidate
      className="space-y-5 sm:space-y-6"
    >
      <AppInput
        label="Phone number"
        prefix="+234"
        inputSize="lg"
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        placeholder="0803 412 7781"
        error={errors.phone?.message}
        {...form.register('phone')}
      />
      <StepActions submitLabel={submitLabel} loading={isSubmitting || isSubmitSuccessful} />
    </form>
  );
}
