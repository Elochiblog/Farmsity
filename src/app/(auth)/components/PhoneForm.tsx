'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppInput from '@/components/AppInput';
import { useToast } from '@/components/ToastProvider';
import { phoneFormSchema, type PhoneFormValues } from '@/lib/validations/auth.schema';
import type { AuthFlow } from '@/types/auth.types';

/** Phone (+234) entry → sends OTP → /verify. Shared by sign-in and both sign-up paths. */
export default function PhoneForm({
  submitLabel = 'Continue',
  flow,
  next,
}: {
  submitLabel?: string;
  flow: AuthFlow;
  next: string;
}) {
  const router = useRouter();
  const { showSuccess, showError } = useToast();
  const form = useForm<PhoneFormValues>({
    resolver: zodResolver(phoneFormSchema),
    defaultValues: { phone: '' },
  });

  // `phone` arrives normalised to +234XXXXXXXXXX by phoneSchema
  const onSubmit = form.handleSubmit(async ({ phone }) => {
    try {
      // TODO(Phase 2): call auth API to send OTP (Termii / Twilio Verify)
      showSuccess('Code sent', `We texted a 6-digit code to ${phone}.`);
      router.push(`/verify?flow=${flow}&next=${encodeURIComponent(next)}`);
    } catch {
      showError("Couldn't send code", 'Check your number and try again.');
    }
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <AppInput
        label="Phone number"
        startAddon="+234"
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        placeholder="801 000 0000"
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
