'use client';

import { useId, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { KeyRound } from 'lucide-react';
import { z } from 'zod';
import AppButton from '@/components/AppButton';
import AppPasswordInput from '@/components/AppPasswordInput';
import { useToast } from '@/components/ToastProvider';
import AppSkeleton from '@/components/AppSkeleton';
import { saveAccount, setAccountPassword, useDemoAccount } from '@/lib/auth/demoAccounts';
import { hashPassword, PASSWORD_HINT, passwordSchema, verifyPassword } from '@/lib/auth/password';
import { useProfileEdit } from '@/lib/profile/useProfileEdits';
import type { DemoAccount } from '@/lib/auth/demoAccounts';

const changeSchema = z.object({ current: z.string(), next: passwordSchema });
type ChangeValues = z.infer<typeof changeSchema>;

/**
 * Password row under Phone in the profile card (both are sign-in details), with its own form and
 * button — so profile edits never need the password, and vice versa. Collapsed until opened.
 * "Set a password" for accounts that only sign in with SMS codes. No "confirm" field: the
 * show/hide button lets people check what they typed (same as sign-up).
 */
export default function PasswordSection({
  userId,
  phone: sessionPhone,
  account: kind,
}: {
  userId: string;
  phone: string;
  /** Which kind of account, if it has to be created to hold the password (demo) */
  account: Pick<DemoAccount, 'path' | 'accountType'>;
}) {
  const formId = useId();
  const edit = useProfileEdit(userId);
  const phone = edit?.phone ?? sessionPhone;
  const { ready, account } = useDemoAccount(phone);
  const hasPassword = !!account?.password;
  const [open, setOpen] = useState(false);
  const { showSuccess } = useToast();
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
    // TODO(Phase 2): POST /auth/change-password (server verifies the current password, rate-limited)
    if (hasPassword) {
      if (!(await verifyPassword(current, account!.password!))) {
        form.setError('current', { message: "That's not your current password" });
        return;
      }
      if (current === next) {
        form.setError('next', { message: 'Choose a different password from your current one' });
        return;
      }
    }
    const hash = await hashPassword(next);
    if (!setAccountPassword(phone, hash)) {
      // Demo session user with no stored account yet: create it so password sign-in works
      saveAccount(phone, {
        ...kind,
        profile: { ...edit, phone },
        password: hash,
      });
    }
    showSuccess(hasPassword ? 'Password updated' : 'Password set', 'Use it next time you sign in.');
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
            {!ready ? (
              <AppSkeleton className="mt-1 h-4 w-32" />
            ) : (
              <p className="f1-r text-ts">
                {hasPassword ? (
                  <span aria-label="Password set" className="tracking-widest">
                    ••••••••
                  </span>
                ) : (
                  'Not set · you sign in with an SMS code'
                )}
              </p>
            )}
          </div>
        </div>
        {ready && !open && (
          <AppButton variant="secondary" size="sm" onClick={() => setOpen(true)}>
            {hasPassword ? 'Change password' : 'Set password'}
          </AppButton>
        )}
      </div>

      {open && (
        <form onSubmit={onSubmit} noValidate className="mt-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            {hasPassword && (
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
              autoFocus={!hasPassword}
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
              {hasPassword ? 'Update password' : 'Set password'}
            </AppButton>
          </div>
        </form>
      )}
    </section>
  );
}
