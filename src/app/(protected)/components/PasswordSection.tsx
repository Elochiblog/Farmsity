'use client';

import { useId, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { KeyRound } from 'lucide-react';
import { z } from 'zod';
import AppButton from '@/components/AppButton';
import AppPasswordInput from '@/components/AppPasswordInput';
import { useToast } from '@/components/ToastProvider';
import { authApi } from '@/lib/api/auth.api';
import { ApiError, errorMessage } from '@/lib/api/client';
import { PASSWORD_HINT, passwordSchema } from '@/lib/validations/auth.schema';

const changeSchema = z.object({ current: z.string(), next: passwordSchema });
type ChangeValues = z.infer<typeof changeSchema>;

/**
 * Password row under the sign-in email in the profile card, with its own form and button — so
 * profile edits never need the password, and vice versa. Collapsed until opened. "Set a password"
 * for accounts Ops created without one. No "confirm" field: the show/hide button lets people check
 * what they typed (same as sign-up). Changing it signs out the user's other devices.
 */
export default function PasswordSection({ hasPassword }: { hasPassword: boolean }) {
  const formId = useId();
  const [open, setOpen] = useState(false);
  const [isSet, setIsSet] = useState(hasPassword);
  const { showSuccess, showError } = useToast();
  const form = useForm<ChangeValues>({
    resolver: zodResolver(changeSchema),
    defaultValues: { current: '', next: '' },
  });
  const { errors, isSubmitting } = form.formState;
  const close = () => {
    form.reset({ current: '', next: '' });
    setOpen(false);
  };

  const onSubmit = form.handleSubmit(async ({ current, next }) => {
    if (isSet && !current) {
      form.setError('current', { message: 'Enter your current password' });
      return;
    }
    try {
      await authApi.changePassword(current, next);
    } catch (e) {
      if (e instanceof ApiError && e.code === 'WRONG_PASSWORD') {
        form.setError('current', { message: "That's not your current password" });
      } else if (e instanceof ApiError && e.code === 'SAME_PASSWORD') {
        form.setError('next', { message: 'Choose a different password from your current one' });
      } else {
        showError("Couldn't change your password", errorMessage(e));
      }
      return;
    }
    showSuccess(
      isSet ? 'Password updated' : 'Password set',
      'Your other devices have been signed out.',
    );
    setIsSet(true);
    close();
  });

  return (
    <section aria-labelledby={`${formId}-title`} className="mt-6 border-t pt-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
            <KeyRound className="size-5" aria-hidden />
          </span>
          <div className="min-w-0">
            <h3 id={`${formId}-title`} className="b2-b text-text">
              Password
            </h3>
            <p className="f1-r text-ts">
              {isSet ? (
                <span aria-label="Password set" className="tracking-widest">
                  ••••••••
                </span>
              ) : (
                'Not set yet'
              )}
            </p>
          </div>
        </div>
        {!open && (
          <AppButton variant="secondary" size="sm" onClick={() => setOpen(true)}>
            {isSet ? 'Change password' : 'Set password'}
          </AppButton>
        )}
      </div>

      {open && (
        <form onSubmit={onSubmit} noValidate className="mt-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            {isSet && (
              <AppPasswordInput
                label="Current password"
                autoComplete="current-password"
                autoFocus
                error={errors.current?.message}
                {...form.register('current')}
              />
            )}
            <AppPasswordInput
              label="New password"
              autoComplete="new-password"
              autoFocus={!isSet}
              hint={PASSWORD_HINT}
              error={errors.next?.message}
              {...form.register('next')}
            />
          </div>
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <AppButton variant="outline" onClick={close}>
              Cancel
            </AppButton>
            <AppButton type="submit" loading={isSubmitting}>
              {isSet ? 'Update password' : 'Set password'}
            </AppButton>
          </div>
        </form>
      )}
    </section>
  );
}
