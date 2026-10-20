'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, CircleAlert, MessageSquareText } from 'lucide-react';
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
import PhoneForm from './PhoneForm';

const signInSchema = z.object({
  phone: phoneSchema,
  password: z.string().min(1, 'Enter your password'),
});
type SignInValues = z.input<typeof signInSchema>;

/**
 * Sign in with phone + password (default), or with an SMS code instead —
 * for farmers (no password) and anyone who can't remember theirs.
 */
export default function SignInForm({ next }: { next: string }) {
  const [mode, setMode] = useState<'password' | 'code'>('password');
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
      // Farmer accounts sign in with a code: send one instead of failing
      showInfo('This account uses SMS codes', 'We sent you a code to sign in.');
      await sendCode(phone, { flow: 'signin', next });
      return;
    }
    if (!account?.password || !(await verifyPassword(password, account.password))) {
      // Same message either way, so the form doesn't reveal which numbers have accounts
      form.setError('root', { message: 'Phone number or password is incorrect.' });
      throw new Error('invalid'); // keeps isSubmitSuccessful false
    }
    await finishSignIn(phone, next);
  });

  if (mode === 'code') {
    return (
      <div className="space-y-5">
        <PhoneForm flow="signin" next={next} submitLabel="Send code" />
        <p className="text-center">
          <button
            type="button"
            onClick={() => setMode('password')}
            className="b2-m cursor-pointer text-primary hover:underline"
          >
            Sign in with your password instead
          </button>
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <form onSubmit={(e) => void onSubmit(e).catch(() => {})} noValidate className="space-y-5">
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
          startAddon="+234"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          error={errors.phone?.message}
          {...form.register('phone', { onChange: () => form.clearErrors('root') })}
        />
        <div className="space-y-1.5">
          <AppPasswordInput
            label="Password"
            autoComplete="current-password"
            error={errors.password?.message}
            {...form.register('password', { onChange: () => form.clearErrors('root') })}
          />
          <p className="text-right">
            <Link
              href={`/forgot-password?next=${encodeURIComponent(next)}`}
              className="f1-b text-primary hover:underline"
            >
              Forgot password?
            </Link>
          </p>
        </div>
        <AppButton
          type="submit"
          size="lg"
          fullWidth
          loading={isSubmitting || isSubmitSuccessful}
          endIcon={<ArrowRight />}
        >
          Sign in
        </AppButton>
      </form>

      <div className="flex items-center gap-3" aria-hidden>
        <span className="h-px flex-1 bg-stroke" />
        <span className="f1-m text-ts">or</span>
        <span className="h-px flex-1 bg-stroke" />
      </div>
      <div className="space-y-2 text-center">
        <AppButton
          variant="outline"
          size="lg"
          fullWidth
          startIcon={<MessageSquareText />}
          onClick={() => setMode('code')}
        >
          Sign in with an SMS code
        </AppButton>
        <p className="f1-r text-ts">Farmers and anyone without a password can use a code.</p>
      </div>
    </div>
  );
}
