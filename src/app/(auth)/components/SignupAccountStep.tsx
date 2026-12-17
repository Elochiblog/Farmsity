'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { MessageCircle } from 'lucide-react';
import type { z } from 'zod';
import AppInput from '@/components/AppInput';
import AppNote from '@/components/AppNote';
import AppPasswordInput from '@/components/AppPasswordInput';
import { authApi } from '@/lib/api/auth.api';
import { errorMessage } from '@/lib/api/client';
import { PASSWORD_HINT } from '@/lib/validations/auth.schema';
import {
  signupAccountSchema,
  type SignupAccountValues,
  type SignupContactValues,
} from '@/lib/validations/signup.schema';
import FormAlert from './FormAlert';
import StepActions from './StepActions';

/**
 * Sign-up step 1 (buyers and farmers): name, email + password (to sign in), phone (to reach you).
 * Checks the email is free before moving on, so nobody fills in every step only to hear they
 * already have an account.
 */
export default function SignupAccountStep({
  defaults,
  nameLabel = 'Your name',
  phoneHint,
  note,
  signInHref,
  onDone,
}: {
  defaults: SignupAccountValues;
  nameLabel?: string;
  phoneHint: string;
  note: string;
  signInHref: string;
  /** Gets the contact details as typed (kept for going back) and the password (memory only) */
  onDone: (contact: SignupContactValues, password: string) => void;
}) {
  const [checking, setChecking] = useState(false);
  const [taken, setTaken] = useState(false);
  const form = useForm<SignupAccountValues, unknown, z.output<typeof signupAccountSchema>>({
    resolver: zodResolver(signupAccountSchema),
    defaultValues: defaults,
    mode: 'onTouched',
  });
  const { errors } = form.formState;

  const onSubmit = form.handleSubmit(async ({ email }) => {
    setChecking(true); // keep the spinner while the next step loads
    try {
      const { available } = await authApi.emailAvailable(email);
      if (!available) {
        setTaken(true);
        form.setError('email', { message: 'An account already uses this email.' });
        setChecking(false);
        return;
      }
      const { password, ...contact } = form.getValues();
      onDone(contact, password);
    } catch (e) {
      form.setError('root', { message: errorMessage(e) });
      setChecking(false);
    }
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5 sm:space-y-6">
      {errors.root && <FormAlert>{errors.root.message}</FormAlert>}
      <AppInput
        label={nameLabel}
        inputSize="lg"
        autoComplete="name"
        error={errors.name?.message}
        {...form.register('name')}
      />
      <div className="space-y-2">
        <AppInput
          label="Email"
          inputSize="lg"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="you@example.com"
          hint="You'll sign in with this. Receipts go here too."
          error={errors.email?.message}
          {...form.register('email', { onChange: () => setTaken(false) })}
        />
        {taken && (
          <p className="b2-r text-ts">
            <Link href={signInHref} className="b2-m text-primary hover:underline">
              Sign in instead
            </Link>{' '}
            or{' '}
            <Link href="/forgot-password" className="b2-m text-primary hover:underline">
              reset your password
            </Link>
            .
          </p>
        )}
      </div>
      <AppPasswordInput
        label="Create a password"
        autoComplete="new-password"
        inputSize="lg"
        hint={PASSWORD_HINT}
        error={errors.password?.message}
        {...form.register('password')}
      />
      <AppInput
        label="Phone number"
        prefix="+234"
        inputSize="lg"
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        placeholder="0803 412 7781"
        hint={phoneHint}
        error={errors.phone?.message}
        {...form.register('phone')}
      />
      <AppNote icon={MessageCircle}>{note}</AppNote>
      <StepActions submitLabel="Continue" loading={checking} />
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
