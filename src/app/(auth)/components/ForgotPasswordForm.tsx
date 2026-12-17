'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { MailCheck } from 'lucide-react';
import type { z } from 'zod';
import AppButton from '@/components/AppButton';
import AppInput from '@/components/AppInput';
import AppNote from '@/components/AppNote';
import { authApi } from '@/lib/api/auth.api';
import { errorMessage } from '@/lib/api/client';
import {
  forgotPasswordSchema,
  type ForgotPasswordValues,
} from '@/lib/validations/auth.schema';
import FormAlert from './FormAlert';
import StepActions from './StepActions';

/**
 * Email → "check your inbox". The reply is the same whether or not the email has an account
 * (the API never says who is registered), so the screen doesn't either.
 */
export default function ForgotPasswordForm({ next }: { next: string }) {
  const [sentTo, setSentTo] = useState<string>();
  const form = useForm<ForgotPasswordValues, unknown, z.output<typeof forgotPasswordSchema>>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  });
  const { errors, isSubmitting } = form.formState;

  const onSubmit = form.handleSubmit(async ({ email }) => {
    try {
      await authApi.forgotPassword(email);
      setSentTo(email);
    } catch (e) {
      form.setError('root', { message: errorMessage(e) });
    }
  });

  if (sentTo) {
    return (
      <div className="space-y-6">
        <AppNote icon={MailCheck}>
          If <span className="font-bold break-all text-text">{sentTo}</span> has a Farmsity
          account, a link to choose a new password is on its way. It works once, for 30 minutes.
          Check your spam folder if it isn&apos;t there in a few minutes.
        </AppNote>
        <div className="flex flex-col gap-3 sm:flex-row">
          <AppButton href={`/sign-in?next=${encodeURIComponent(next)}`} size="lg">
            Back to sign in
          </AppButton>
          <AppButton
            variant="outline"
            size="lg"
            onClick={() => {
              form.reset({ email: sentTo });
              setSentTo(undefined);
            }}
          >
            Use a different email
          </AppButton>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5 sm:space-y-6">
      {errors.root && <FormAlert>{errors.root.message}</FormAlert>}
      <AppInput
        label="Email"
        inputSize="lg"
        type="email"
        inputMode="email"
        autoComplete="email"
        autoCapitalize="none"
        spellCheck={false}
        placeholder="you@example.com"
        error={errors.email?.message}
        {...form.register('email')}
      />
      <StepActions submitLabel="Email me a link" loading={isSubmitting} />
    </form>
  );
}
