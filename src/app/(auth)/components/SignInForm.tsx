'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Lock } from 'lucide-react';
import type { z } from 'zod';
import AppInput from '@/components/AppInput';
import AppNote from '@/components/AppNote';
import AppPasswordInput from '@/components/AppPasswordInput';
import { useToast } from '@/components/ToastProvider';
import { authApi } from '@/lib/api/auth.api';
import { ApiError, errorMessage } from '@/lib/api/client';
import { landingPath } from '@/lib/auth/redirect';
import { signInSchema, type SignInValues } from '@/lib/validations/auth.schema';
import FormAlert from './FormAlert';
import StepActions from './StepActions';

/** "Welcome back": email + password, for every kind of account (buyers, farmers, Ops). */
export default function SignInForm({ next }: { next: string }) {
  const router = useRouter();
  const { showSuccess } = useToast();
  const form = useForm<SignInValues, unknown, z.output<typeof signInSchema>>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: '', password: '' },
  });
  const { errors, isSubmitting, isSubmitSuccessful } = form.formState;

  const onSubmit = form.handleSubmit(async ({ email, password }) => {
    try {
      const { user } = await authApi.login(email, password);
      showSuccess('Welcome back', `Signed in as ${user.firstName}.`);
      router.replace(landingPath(user.role, next));
      router.refresh();
    } catch (e) {
      // INVALID_CREDENTIALS is deliberately the same for an unknown email and a wrong password
      const message =
        e instanceof ApiError && e.code === 'INVALID_CREDENTIALS'
          ? 'Email or password is incorrect.'
          : errorMessage(e);
      form.setError('root', { message });
      throw e; // keeps isSubmitSuccessful false
    }
  });

  return (
    <div className="space-y-6">
      <form
        onSubmit={(e) => void onSubmit(e).catch(() => {})}
        noValidate
        className="space-y-5 sm:space-y-6"
      >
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
          {...form.register('email', { onChange: () => form.clearErrors('root') })}
        />
        <div className="space-y-2">
          <AppPasswordInput
            label="Password"
            autoComplete="current-password"
            inputSize="lg"
            error={errors.password?.message}
            {...form.register('password', { onChange: () => form.clearErrors('root') })}
          />
          <p className="text-right">
            <Link
              href={`/forgot-password?next=${encodeURIComponent(next)}`}
              className="b2-m text-primary hover:underline"
            >
              Forgot password?
            </Link>
          </p>
        </div>
        <StepActions submitLabel="Sign in" loading={isSubmitting || isSubmitSuccessful} />
      </form>

      <AppNote icon={Lock} tone="cream" className="lg:hidden">
        Staff on a shared kitchen phone? The owner can add them under Account, Team.
      </AppNote>

      <div className="b2-r hidden flex-wrap justify-between gap-3 text-ts lg:flex">
        <Link href="/sign-in?next=/farmer" className="hover:text-primary hover:underline">
          Farmer? Sign in to your farm portal
        </Link>
        <Link href="/sign-in?next=/admin" className="hover:text-primary hover:underline">
          Farmsity team sign-in
        </Link>
      </div>
    </div>
  );
}
