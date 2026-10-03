'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppInput from '@/components/AppInput';
import { phoneFormSchema, type PhoneFormValues } from '@/lib/validations/auth.schema';

/** Phone (+234) entry → sends OTP → /verify. Shared by sign-in and both sign-up paths. */
export default function PhoneForm({
  submitLabel = 'Continue',
  next,
}: {
  submitLabel?: string;
  next: string;
}) {
  const router = useRouter();
  const form = useForm<PhoneFormValues>({
    resolver: zodResolver(phoneFormSchema),
    defaultValues: { phone: '' },
  });

  const onSubmit = form.handleSubmit(async () => {
    // TODO(Phase 2): call auth API to send OTP (Termii / Twilio Verify)
    router.push(`/verify?next=${encodeURIComponent(next)}`);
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
