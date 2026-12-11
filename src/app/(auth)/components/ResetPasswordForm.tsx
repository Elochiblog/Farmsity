'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CircleAlert, KeyRound } from 'lucide-react';
import { z } from 'zod';
import AppButton from '@/components/AppButton';
import AppEmptyState from '@/components/AppEmptyState';
import AppPasswordInput from '@/components/AppPasswordInput';
import { setAccountPassword } from '@/lib/auth/demoAccounts';
import { hashPassword, PASSWORD_HINT, passwordSchema } from '@/lib/auth/password';
import { useFinishSignIn } from '@/lib/auth/useFinishSignIn';
import { useSignupDraft } from '@/lib/auth/useSignupDraft';
import { formatPhoneLocal } from '@/lib/utils';
import StepActions from './StepActions';

const resetSchema = z.object({ password: passwordSchema });
type ResetValues = z.infer<typeof resetSchema>;

/** New password, allowed only after the SMS code on /verify?flow=reset confirmed the number. */
export default function ResetPasswordForm({ next }: { next: string }) {
  const phone = useSignupDraft((s) => s.resetPhone);
  const finishSignIn = useFinishSignIn();
  const form = useForm<ResetValues>({
    resolver: zodResolver(resetSchema),
    defaultValues: { password: '' },
  });
  const { errors, isSubmitting, isSubmitSuccessful } = form.formState;

  // Opened directly / after a refresh: the confirmation lives in memory only, so start again
  if (!phone) {
    return (
      <AppEmptyState
        icon={KeyRound}
        title="Confirm your number first"
        description="For your security, we need to text you a code before you can set a new password."
        action={
          <AppButton href={`/forgot-password?next=${encodeURIComponent(next)}`}>
            Send code
          </AppButton>
        }
      />
    );
  }

  const onSubmit = form.handleSubmit(async ({ password }) => {
    // TODO(Phase 2): POST /auth/reset-password with the reset token from the OTP step
    if (!setAccountPassword(phone, await hashPassword(password))) {
      form.setError('root', {
        message: "We couldn't find an account for this number. Create one from Get started.",
      });
      throw new Error('no-account');
    }
    useSignupDraft.getState().setResetPhone(undefined);
    await finishSignIn(phone, next, {
      title: 'Password updated',
      description: "You're signed in with your new password.",
    });
  });

  return (
    <form
      onSubmit={(e) => void onSubmit(e).catch(() => {})}
      noValidate
      className="space-y-5 sm:space-y-6"
    >
      <p className="b2-r rounded-xl bg-muted px-4 py-3 text-ts">
        For <span className="num font-bold text-text">{formatPhoneLocal(phone)}</span>
      </p>
      {errors.root && (
        <p
          role="alert"
          className="b2-r flex items-start gap-2 rounded-xl border border-error/30 bg-error-light px-3.5 py-3 text-error"
        >
          <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
          {errors.root.message}
        </p>
      )}
      <AppPasswordInput
        label="New password"
        autoComplete="new-password"
        inputSize="lg"
        hint={PASSWORD_HINT}
        error={errors.password?.message}
        {...form.register('password')}
      />
      <StepActions submitLabel="Save and sign in" loading={isSubmitting || isSubmitSuccessful} />
    </form>
  );
}
