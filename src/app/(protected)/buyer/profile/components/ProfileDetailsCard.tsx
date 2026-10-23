'use client';

import { useState } from 'react';
import { useForm, type Resolver } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Lock, Pencil } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppCard from '@/components/AppCard';
import AppInput from '@/components/AppInput';
import AppSelect from '@/components/AppSelect';
import AppPill from '@/components/AppPill';
import { useToast } from '@/components/ToastProvider';
import { mockLatency } from '@/lib/api/mockLatency';
import { BUSINESS_TYPES } from '@/lib/constants';
import { useProfileEdit, useProfileEdits } from '@/lib/profile/useProfileEdits';
import { formatPhone, initials } from '@/lib/utils';
import {
  businessProfileSchema,
  profileSchema,
  type ProfileValues,
} from '@/lib/validations/profile.schema';

type Values = ProfileValues & { businessName?: string; businessType?: string };

/**
 * Avatar + name header with view/edit toggle for name, email (and business name for business accounts).
 * Phone is read-only (changing it needs OTP).
 */
export default function ProfileDetailsCard({
  userId,
  name,
  email,
  phone,
  businessName,
  children,
}: {
  userId: string;
  name: string;
  email?: string;
  phone: string;
  /** Set for business accounts (the session's name until the user's own loads) */
  businessName?: string;
  /** Rendered after the profile form, inside the card (the password section) */
  children?: React.ReactNode;
}) {
  const business = businessName !== undefined;
  const [first = '', ...rest] = name.split(' ');
  const edit = useProfileEdit(userId);
  const saveEdit = useProfileEdits((st) => st.saveEdit);
  const saved: Values = {
    firstName: edit?.firstName ?? first,
    lastName: edit?.lastName ?? rest.join(' '),
    email: edit?.email ?? email ?? '',
    ...(business && {
      businessName: edit?.businessName || businessName,
      businessType: edit?.businessType ?? '',
    }),
  };
  const [editing, setEditing] = useState(false);
  const { showSuccess } = useToast();
  const form = useForm<Values>({
    resolver: zodResolver(business ? businessProfileSchema : profileSchema) as Resolver<Values>,
    values: saved,
  });
  const { errors, isSubmitting } = form.formState;
  const fullName = `${saved.firstName} ${saved.lastName}`.trim();
  // Read-only (not disabled) in view mode: text stays fully legible and selectable.
  const readOnlyClass =
    'read-only:cursor-default read-only:bg-muted/50 read-only:focus-visible:ring-0';
  const prettyPhone = formatPhone(edit?.phone ?? phone);

  const onSubmit = form.handleSubmit(async (values) => {
    // TODO(Phase 3): PATCH /me
    await mockLatency(500);
    saveEdit(userId, values); // also updates the top-bar avatar menu
    setEditing(false);
    showSuccess('Profile updated');
  });

  return (
    <AppCard as="section" aria-label={business ? 'Business profile' : 'Personal details'}>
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
          <AppPill tone="verified" caps className="mt-2 max-w-full">
            <span className="truncate">
              {business ? `${saved.businessName} · Business account` : 'Household account'}
            </span>
          </AppPill>
        </div>
        {!editing && (
          <AppButton
            variant="secondary"
            size="sm"
            startIcon={<Pencil />}
            aria-label={business ? 'Edit business profile' : 'Edit personal details'}
            onClick={() => setEditing(true)}
          >
            Edit
          </AppButton>
        )}
      </div>

      <form onSubmit={onSubmit} noValidate className="mt-6 space-y-4">
        <div className="space-y-4">
          {business && (
            <div className="grid gap-4 sm:grid-cols-2">
              <AppInput
                label="Business Name"
                autoComplete="organization"
                error={errors.businessName?.message}
                readOnly={!editing}
                className={readOnlyClass}
                {...form.register('businessName')}
              />
              <AppSelect
                label="Business Type"
                placeholder="Select one"
                options={BUSINESS_TYPES}
                disabled={!editing}
                className="disabled:cursor-default disabled:bg-muted/50 disabled:opacity-100"
                {...form.register('businessType')}
              />
            </div>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            <AppInput
              label={business ? 'Contact First Name' : 'First Name'}
              autoComplete="given-name"
              error={errors.firstName?.message}
              readOnly={!editing}
              className={readOnlyClass}
              {...form.register('firstName')}
            />
            <AppInput
              label={business ? 'Contact Last Name' : 'Last Name'}
              autoComplete="family-name"
              error={errors.lastName?.message}
              readOnly={!editing}
              className={readOnlyClass}
              {...form.register('lastName')}
            />
          </div>
          <AppInput
            label={business ? 'Contact Email' : 'Email'}
            type="email"
            autoComplete="email"
            hint={
              editing
                ? business
                  ? 'Invoices and receipts are sent here'
                  : 'For receipts and order updates'
                : undefined
            }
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
          hint="Your login number. To change it, contact support: we'll confirm the new number by SMS code."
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
      {children}
    </AppCard>
  );
}
