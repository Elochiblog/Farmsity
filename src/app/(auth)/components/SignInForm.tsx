'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CircleAlert, KeyRound, Lock } from 'lucide-react';
import { z } from 'zod';
import AppButton from '@/components/AppButton';
import AppInput from '@/components/AppInput';
import AppPasswordInput from '@/components/AppPasswordInput';
import { useToast } from '@/components/ToastProvider';
import { findAccount } from '@/lib/auth/demoAccounts';
import { verifyPassword } from '@/lib/auth/password';
import { useFinishSignIn } from '@/lib/auth/useFinishSignIn';
import { useSendCode } from '@/lib/auth/useSendCode';
import { phoneSchema } from '@/lib/validations/auth.schema';
import AppNote from '@/components/AppNote';
import PhoneForm from './PhoneForm';
import StepActions from './StepActions';

const signInSchema = z.object({
  phone: phoneSchema,
  password: z.string().min(1, 'Enter your password'),
});
type SignInValues = z.input<typeof signInSchema>;

/**
 * "Welcome back": an SMS code by default (every account has one; sign-up sets no password), or
 * phone + password for accounts that chose one.
 */
export default function SignInForm({ next }: { next: string }) {
  const [mode, setMode] = useState<'code' | 'password'>('code');

  return (
    <div className="space-y-6">
      {mode === 'code' ? (
        <>
          <PhoneForm flow="signin" next={next} submitLabel="Send code" />
          <div className="flex items-center gap-3" aria-hidden>
            <span className="h-px flex-1 bg-stroke" />
            <span className="b2-r text-ts">or</span>
            <span className="h-px flex-1 bg-stroke" />
          </div>
          <AppButton
            variant="outline"
            size="lg"
            fullWidth
            className="h-13 rounded-xl text-base"
            startIcon={<KeyRound />}
            onClick={() => setMode('password')}
          >
            Use my password
          </AppButton>
        </>
      ) : (
        <PasswordSignIn next={next} onUseCode={() => setMode('code')} />
      )}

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

function PasswordSignIn({ next, onUseCode }: { next: string; onUseCode: () => void }) {
  const finishSignIn = useFinishSignIn();
  const sendCode = useSendCode();
  const { showInfo } = useToast();
  const form = useForm<SignInValues, unknown, z.output<typeof signInSchema>>({
    resolver: zodResolver(signInSchema),
    defaultValues: { phone: '', password: '' },
  });
  const { errors, isSubmitting, isSubmitSuccessful } = form.formState;

  const onSubmit = form.handleSubmit(async ({ phone, password }) => {
    // TODO(Phase 2): POST /auth/login (rate-limited); the server checks the password hash
    const account = findAccount(phone);
    if (account && !account.password) {
      // No password on this account (farmers, new sign-ups): send a code instead of failing
      showInfo('This account uses SMS codes', 'We sent you a code to sign in.');
      await sendCode(phone, { to: { flow: 'signin', next } });
      return;
    }
    if (!account?.password || !(await verifyPassword(password, account.password))) {
      // Same message either way, so the form doesn't reveal which numbers have accounts
      form.setError('root', { message: 'Phone number or password is incorrect.' });
      throw new Error('invalid'); // keeps isSubmitSuccessful false
    }
    await finishSignIn(phone, next);
  });

  return (
    <form
      onSubmit={(e) => void onSubmit(e).catch(() => {})}
      noValidate
      className="space-y-5 sm:space-y-6"
    >
      {errors.root && (
        <p
          role="alert"
          className="b2-r flex items-start gap-2 rounded-xl border border-error/30 bg-error-light px-3.5 py-3 text-error"
        >
          <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
          {errors.root.message}
        </p>
      )}
      <AppInput
        label="Phone number"
        prefix="+234"
        inputSize="lg"
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        placeholder="0803 412 7781"
        error={errors.phone?.message}
        {...form.register('phone', { onChange: () => form.clearErrors('root') })}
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
      <p className="text-center">
        <button
          type="button"
          onClick={onUseCode}
          className="b2-m cursor-pointer text-primary hover:underline"
        >
          Sign in with a code instead
        </button>
      </p>
    </form>
  );
}
