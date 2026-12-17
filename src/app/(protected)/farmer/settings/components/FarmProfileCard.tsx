'use client';

import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Lock, Pencil, Sprout } from 'lucide-react';
import type { z } from 'zod';
import AppButton from '@/components/AppButton';
import AppCard from '@/components/AppCard';
import AppInput from '@/components/AppInput';
import AppMultiCombobox from '@/components/AppMultiCombobox';
import AppProfileAvatar from '@/components/AppProfileAvatar';
import AppSelect from '@/components/AppSelect';
import { useToast } from '@/components/ToastProvider';
import { mockLatency } from '@/lib/api/mockLatency';
import { FARM_PRODUCE_GROUPS, MAX_FARM_PRODUCE, YEARS_FARMING } from '@/lib/constants';
import { fullName, useProfileEdit, useProfileEdits } from '@/lib/profile/useProfileEdits';
import { formatPhone, formatPhoneLocal } from '@/lib/utils';
import { farmProfileSchema, type FarmProfileValues } from '@/lib/validations/signup.schema';
import type { Farmer } from '@/types/catalogue.types';
import FarmerVerifiedPill from '../../components/FarmerVerifiedPill';
import { farmFallback } from './farmDefaults';

/**
 * Farmer details + farm details with a view/edit toggle (same pattern as the buyer profile card).
 * The email is the sign-in detail (read-only); the password section is passed in as `children`.
 */
export default function FarmProfileCard({
  userId,
  farmer,
  email,
  phone,
  children,
}: {
  userId: string;
  /** Session farmer (the fallback until the farmer saves their own details) */
  farmer: Farmer;
  /** Sign-in email (session) */
  email: string;
  /** Contact number (session) */
  phone: string;
  children?: React.ReactNode;
}) {
  const edit = useProfileEdit(userId);
  const saveEdit = useProfileEdits((s) => s.saveEdit);
  const { showSuccess } = useToast();
  const [editing, setEditing] = useState(false);
  const farm = edit?.farm ?? farmFallback(farmer);
  const saved: FarmProfileValues = {
    fullName: (edit && fullName(edit)) || farmer.name,
    phone: formatPhoneLocal(edit?.phone ?? phone),
    location: edit?.location || farmer.location,
    ...farm,
    yearsFarming: farm.yearsFarming as FarmProfileValues['yearsFarming'],
  };
  const form = useForm<FarmProfileValues, unknown, z.output<typeof farmProfileSchema>>({
    resolver: zodResolver(farmProfileSchema),
    values: saved,
  });
  const { errors, isSubmitting } = form.formState;
  const readOnly = 'read-only:cursor-default read-only:bg-muted/50 read-only:focus-visible:ring-0';
  const prettyPhone = formatPhone(edit?.phone ?? phone);

  const onSubmit = form.handleSubmit(async (v) => {
    // TODO(Phase 4): PATCH /farmer/profile
    await mockLatency(400);
    const [firstName, ...rest] = v.fullName.trim().split(/\s+/);
    saveEdit(userId, {
      firstName,
      lastName: rest.join(' '),
      phone: v.phone,
      location: v.location,
      farm: {
        farmName: v.farmName,
        farmSize: v.farmSize,
        produce: v.produce,
        yearsFarming: v.yearsFarming,
      },
    });
    setEditing(false);
    showSuccess('Profile updated', 'Buyers see your farm details on your public profile.');
  });

  return (
    <AppCard as="section" aria-label="Farm profile">
      <div className="flex flex-wrap items-start gap-4 sm:flex-nowrap">
        <AppProfileAvatar userId={userId} fallback={farmer.name} src={farmer.avatar} size="lg" />
        <div className="min-w-0 flex-1 basis-40">
          <h2 className="h5-b break-words text-text">{saved.fullName}</h2>
          <p className="b2-r mt-0.5 text-ts">
            <span className="break-all">{email}</span> ·{' '}
            <span className="num whitespace-nowrap">{prettyPhone}</span>
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            <FarmerVerifiedPill userId={userId} fallback={farmer.verified} />
            <span className="f1-b inline-flex items-center gap-1 rounded-full bg-cream px-2.5 py-1 text-text">
              <Sprout className="size-3.5 text-primary" aria-hidden /> {farm.farmName}
            </span>
          </div>
        </div>
        {!editing && (
          <AppButton
            variant="secondary"
            size="sm"
            startIcon={<Pencil />}
            aria-label="Edit farm profile"
            onClick={() => setEditing(true)}
          >
            Edit
          </AppButton>
        )}
      </div>

      <form onSubmit={onSubmit} noValidate className="mt-6 space-y-6">
        <fieldset className="space-y-4">
          <legend className="f1-b mb-3 tracking-wide text-ts uppercase">Your details</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            <AppInput
              label="Full name"
              autoComplete="name"
              readOnly={!editing}
              className={readOnly}
              error={errors.fullName?.message}
              {...form.register('fullName')}
            />
            <AppInput
              label="Phone"
              prefix={editing ? '+234' : undefined}
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              readOnly={!editing}
              className={readOnly}
              hint={editing ? 'Where order requests and field-officer calls come.' : undefined}
              error={errors.phone?.message}
              {...form.register('phone')}
            />
          </div>
          <AppInput
            label="Email"
            value={email}
            readOnly
            className={readOnly}
            hint="You sign in with this email. To change it, contact support."
            startAddon={<Lock className="size-3.5" aria-label="Locked" />}
          />
        </fieldset>

        <fieldset className="space-y-4">
          <legend className="f1-b mb-3 tracking-wide text-ts uppercase">Your farm</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            <AppInput
              label="Farm name"
              readOnly={!editing}
              className={readOnly}
              error={errors.farmName?.message}
              {...form.register('farmName')}
            />
            <AppInput
              label="Farm location"
              autoComplete="address-level2"
              readOnly={!editing}
              className={readOnly}
              hint={editing ? 'Town and state, e.g. Abeokuta, Ogun State.' : undefined}
              error={errors.location?.message}
              {...form.register('location')}
            />
            <AppInput
              label="Farm size (approximate)"
              readOnly={!editing}
              className={readOnly}
              error={errors.farmSize?.message}
              {...form.register('farmSize')}
            />
            <AppSelect
              label="Years farming"
              options={YEARS_FARMING}
              disabled={!editing}
              className="disabled:cursor-default disabled:bg-muted/50 disabled:opacity-100"
              error={errors.yearsFarming?.message}
              {...form.register('yearsFarming')}
            />
          </div>
          {editing ? (
            <Controller
              control={form.control}
              name="produce"
              render={({ field }) => (
                <AppMultiCombobox
                  label="What do you grow?"
                  placeholder="Type to search crops"
                  hint="Your main crops. Not listed? Type it and add it."
                  groups={FARM_PRODUCE_GROUPS}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  allowCustom
                  max={MAX_FARM_PRODUCE}
                  error={errors.produce?.message}
                />
              )}
            />
          ) : (
            <div className="space-y-1.5">
              <p className="b2-b text-text">What you grow</p>
              <ul className="flex flex-wrap gap-2">
                {farm.produce.map((p) => (
                  <li
                    key={p}
                    className="f1-m rounded-full bg-primary-light px-3 py-1.5 text-primary"
                  >
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </fieldset>

        {editing && (
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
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
