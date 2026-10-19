'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Lock, Pencil } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppCard from '@/components/AppCard';
import AppInput from '@/components/AppInput';
import AppPill from '@/components/AppPill';
import { useToast } from '@/components/ToastProvider';
import { useProfileEdit, useProfileEdits } from '@/lib/profile/useProfileEdits';
import { initials } from '@/lib/utils';
import { profileSchema, type ProfileValues } from '@/lib/validations/profile.schema';

/** Avatar + name header with view/edit toggle for name and email. Phone is read-only (changing it needs OTP). */
export default function ProfileDetailsCard({
  userId,
  name,
  email,
  phone,
  accountLabel,
}: {
  userId: string;
  name: string;
  email?: string;
  phone: string;
  accountLabel: string;
}) {
  const [first = '', ...rest] = name.split(' ');
  const edit = useProfileEdit(userId);
  const saveEdit = useProfileEdits((st) => st.saveEdit);
  const saved: ProfileValues = edit ?? {
    firstName: first,
    lastName: rest.join(' '),
    email: email ?? '',
  };
  const [editing, setEditing] = useState(false);
  const { showSuccess } = useToast();
  const form = useForm<ProfileValues>({ resolver: zodResolver(profileSchema), values: saved });
  const { errors, isSubmitting } = form.formState;
  const fullName = `${saved.firstName} ${saved.lastName}`.trim();
  // Read-only (not disabled) in view mode: text stays fully legible and selectable.
  const readOnlyClass =
    'read-only:cursor-default read-only:bg-muted/50 read-only:focus-visible:ring-0';
  const prettyPhone = phone.replace(/^\+234(\d{3})(\d{3})(\d{4})$/, '+234 $1 $2 $3');

  const onSubmit = form.handleSubmit(async (values) => {
    // TODO(Phase 3): PATCH /me
    await new Promise((r) => setTimeout(r, 500));
    saveEdit(userId, values); // also updates the top-bar avatar menu
    setEditing(false);
    showSuccess('Profile updated');
  });

  return (
    <AppCard as="section" aria-label="Personal details">
      <div className="flex flex-wrap items-start gap-4 sm:flex-nowrap">
        <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-primary text-xl font-bold text-white sm:size-20 sm:text-2xl">
          {initials(fullName)}
        </span>
        <div className="min-w-0 flex-1 basis-40">
          <h2 className="h5-b truncate text-text">{fullName}</h2>
          <p className="b2-r mt-0.5 text-ts">
            {saved.email && <span className="break-all">{saved.email} · </span>}
            <span className="num whitespace-nowrap">{prettyPhone}</span>
          </p>
          <AppPill tone="verified" caps className="mt-2">
            {accountLabel}
          </AppPill>
        </div>
        {!editing && (
          <AppButton
            variant="secondary"
            size="sm"
            startIcon={<Pencil />}
            aria-label="Edit personal details"
            onClick={() => setEditing(true)}
          >
            Edit
          </AppButton>
        )}
      </div>

      <form onSubmit={onSubmit} noValidate className="mt-6 space-y-4">
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <AppInput
              label="First Name"
              autoComplete="given-name"
              error={errors.firstName?.message}
              readOnly={!editing}
              className={readOnlyClass}
              {...form.register('firstName')}
            />
            <AppInput
              label="Last Name"
              autoComplete="family-name"
              error={errors.lastName?.message}
              readOnly={!editing}
              className={readOnlyClass}
              {...form.register('lastName')}
            />
          </div>
          <AppInput
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            hint={editing ? 'For receipts and order updates' : undefined}
            error={errors.email?.message}
            readOnly={!editing}
            className={readOnlyClass}
            {...form.register('email')}
          />
        </div>
        <AppInput
          label="Phone"
          value={prettyPhone}
          readOnly
          className={readOnlyClass}
          hint="Your phone number is your login. Contact support to change it."
          startAddon={<Lock className="size-3.5" aria-label="Locked" />}
        />

        {editing && (
          <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
            <AppButton
              variant="outline"
              onClick={() => {
                form.reset(saved);
                setEditing(false);
              }}
            >
              Cancel
            </AppButton>
            <AppButton type="submit" loading={isSubmitting}>
              Save changes
            </AppButton>
          </div>
        )}
      </form>
    </AppCard>
  );
}
