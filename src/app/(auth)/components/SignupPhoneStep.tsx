'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { MessageCircle } from 'lucide-react';
import type { z } from 'zod';
import AppInput from '@/components/AppInput';
import { signupPhoneSchema, type SignupPhoneValues } from '@/lib/validations/signup.schema';
import AppNote from '@/components/AppNote';
import StepActions from './StepActions';

/** Sign-up step 1 (buyers and farmers): phone + name. Submitting sends the SMS code. */
export default function SignupPhoneStep({
  defaults,
  nameLabel = 'Your name',
  note,
  onDone,
}: {
  defaults: SignupPhoneValues;
  nameLabel?: string;
  note: string;
  /** Gets the number normalised to +234…, plus the values as typed (kept for going back) */
  onDone: (phone: string, values: SignupPhoneValues) => Promise<void>;
}) {
  const [sending, setSending] = useState(false);
  const form = useForm<SignupPhoneValues, unknown, z.output<typeof signupPhoneSchema>>({
    resolver: zodResolver(signupPhoneSchema),
    defaultValues: defaults,
    mode: 'onTouched',
  });
  const { errors } = form.formState;

  return (
    <form
      onSubmit={form.handleSubmit(async ({ phone }) => {
        setSending(true); // keep the spinner while the next step loads
        try {
          await onDone(phone, form.getValues());
        } catch {
          setSending(false);
        }
      })}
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
      <AppInput
        label={nameLabel}
        inputSize="lg"
        autoComplete="name"
        error={errors.name?.message}
        {...form.register('name')}
      />
      <AppNote icon={MessageCircle}>{note}</AppNote>
      <StepActions submitLabel="Send code" loading={sending} />
      <p className="b2-r text-ts">
        By continuing you agree to the{' '}
        <Link href="/terms" className="underline-offset-2 hover:text-primary hover:underline">
          Terms
        </Link>{' '}
        and{' '}
        <Link href="/privacy" className="underline-offset-2 hover:text-primary hover:underline">
          Privacy policy
        </Link>
        .
      </p>
    </form>
  );
}
