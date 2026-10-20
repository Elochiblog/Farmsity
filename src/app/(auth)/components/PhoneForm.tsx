'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppInput from '@/components/AppInput';
import { useSendCode } from '@/lib/auth/useSendCode';
import { phoneFormSchema, type PhoneFormValues } from '@/lib/validations/auth.schema';
import type { AuthFlow } from '@/types/auth.types';

/** Phone (+234) entry → sends OTP → /verify. Used by sign-in. */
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

  // `phone` arrives normalised to +234XXXXXXXXXX by phoneSchema
  const onSubmit = form.handleSubmit(({ phone }) => sendCode(phone, { flow, next }));

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <AppInput
        label="Phone number"
        startAddon="+234"
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        error={form.formState.errors.phone?.message}
        {...form.register('phone')}
      />
      <AppButton
        type="submit"
        size="lg"
        fullWidth
        loading={form.formState.isSubmitting}
        endIcon={<ArrowRight />}
      >
        {submitLabel}
      </AppButton>
    </form>
  );
}
