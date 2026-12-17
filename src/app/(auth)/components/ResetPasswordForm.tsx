'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { KeyRound } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppEmptyState from '@/components/AppEmptyState';
import AppPasswordInput from '@/components/AppPasswordInput';
import { useToast } from '@/components/ToastProvider';
import { authApi } from '@/lib/api/auth.api';
import { ApiError, errorMessage } from '@/lib/api/client';
import { landingPath } from '@/lib/auth/redirect';
import {
  newPasswordSchema,
  PASSWORD_HINT,
  type NewPasswordValues,
} from '@/lib/validations/auth.schema';
import FormAlert from './FormAlert';
import StepActions from './StepActions';

/** New password, from the link in the reset email (`token`). Signs the user in when it's saved. */
export default function ResetPasswordForm({ token, next }: { token?: string; next: string }) {
  const router = useRouter();
  const { showSuccess } = useToast();
  const [linkInvalid, setLinkInvalid] = useState(!token);
  const form = useForm<NewPasswordValues>({
    resolver: zodResolver(newPasswordSchema),
    defaultValues: { password: '' },
  });
  const { errors, isSubmitting, isSubmitSuccessful } = form.formState;

  if (linkInvalid) {
    return (
      <AppEmptyState
        icon={KeyRound}
        title="This link has expired"
        description="Reset links work once, for 30 minutes. Ask for a new one and use the latest email."
        action={
          <AppButton href={`/forgot-password?next=${encodeURIComponent(next)}`}>
            Send a new link
          </AppButton>
        }
      />
    );
  }

  const onSubmit = form.handleSubmit(async ({ password }) => {
    try {
      const { user } = await authApi.resetPassword(token!, password);
      showSuccess('Password updated', "You're signed in. Your other devices were signed out.");
      router.replace(landingPath(user.role, next));
      router.refresh();
    } catch (e) {
      if (e instanceof ApiError && e.code === 'LINK_INVALID') setLinkInvalid(true);
      else form.setError('root', { message: errorMessage(e) });
      throw e; // keeps isSubmitSuccessful false
    }
  });

  return (
    <form
      onSubmit={(e) => void onSubmit(e).catch(() => {})}
      noValidate
      className="space-y-5 sm:space-y-6"
    >
      {errors.root && <FormAlert>{errors.root.message}</FormAlert>}
      <AppPasswordInput
        label="New password"
        autoComplete="new-password"
        autoFocus
        inputSize="lg"
        hint={PASSWORD_HINT}
        error={errors.password?.message}
        {...form.register('password')}
      />
      <StepActions submitLabel="Save and sign in" loading={isSubmitting || isSubmitSuccessful} />
    </form>
  );
}
