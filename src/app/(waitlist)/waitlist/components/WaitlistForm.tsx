'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppCheckbox from '@/components/AppCheckbox';
import AppInput from '@/components/AppInput';
import AppRadioChips from '@/components/AppRadioChips';
import { ApiError, errorMessage } from '@/lib/api/client';
import { type JoinWaitlistResult, waitlistApi } from '@/lib/api/waitlist.api';
import {
  WAITLIST_ROLES,
  type WaitlistRole,
  type WaitlistValues,
  waitlistSchema,
} from '@/lib/validations/waitlist.schema';
import { useWaitlistRole } from '@/lib/waitlist/useWaitlistRole';
import { areaField, lagosAreas, roleOptions } from '../data/waitlist.data';
import WaitlistJoined from './WaitlistJoined';

const FIELDS = ['role', 'firstName', 'email', 'businessName', 'area', 'phone', 'whatsappOptIn'];

/** Campaign + referral details from the page URL (?utm_source=…&ref=…), sent with the sign-up. */
function attribution() {
  const p = new URLSearchParams(window.location.search);
  const get = (k: string) => p.get(k)?.trim().slice(0, 100) || undefined;
  const utm = {
    source: get('utm_source'),
    medium: get('utm_medium'),
    campaign: get('utm_campaign'),
  };
  return {
    ref: get('ref')?.slice(0, 32),
    utm: Object.values(utm).some(Boolean) ? utm : undefined,
  };
}

/**
 * The waitlist sign-up: role, name, email, area (+ business name, optional phone for WhatsApp).
 * Turns into the "you're on the list" card with share buttons once joined.
 */
export default function WaitlistForm() {
  const [joined, setJoined] = useState<
    (JoinWaitlistResult & { firstName: string; role: WaitlistRole; area: string }) | null
  >(null);
  const form = useForm<WaitlistValues>({
    resolver: zodResolver(waitlistSchema),
    defaultValues: {
      role: undefined,
      firstName: '',
      email: '',
      businessName: '',
      area: '',
      phone: '',
      whatsappOptIn: false,
    },
  });
  const {
    register,
    control,
    handleSubmit,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = form;
  const role = useWatch({ control, name: 'role' });

  useEffect(() => {
    void waitlistApi.wake();
  }, []);

  // A shared link can choose the role (?as=farmer), and so can the page's "Join for…" buttons
  useEffect(() => {
    const as = new URLSearchParams(window.location.search).get('as');
    if (WAITLIST_ROLES.includes(as as WaitlistRole)) setValue('role', as as WaitlistRole);
  }, [setValue]);
  const picked = useWaitlistRole((s) => s.role);
  const pickedAt = useWaitlistRole((s) => s.pickedAt);
  useEffect(() => {
    if (picked) setValue('role', picked, { shouldValidate: !!errors.role });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- re-apply on every pick, even the same role
  }, [picked, pickedAt, setValue]);

  if (joined) return <WaitlistJoined {...joined} />;

  const onSubmit = handleSubmit(async (values) => {
    const data = waitlistSchema.parse(values);
    try {
      const result = await waitlistApi.join({
        firstName: data.firstName,
        email: data.email,
        role: data.role,
        area: data.area,
        businessName: data.role === 'business' ? data.businessName : undefined,
        phone: data.phone || undefined,
        whatsappOptIn: !!data.phone && data.whatsappOptIn,
        ...attribution(),
      });
      setJoined({ ...result, firstName: data.firstName, role: data.role, area: data.area });
    } catch (e) {
      const fieldErrors = e instanceof ApiError ? e.fieldErrors : [];
      const known = fieldErrors.filter((f) => FIELDS.includes(f.path));
      if (known.length) {
        for (const f of known) {
          setError(f.path as keyof WaitlistValues, { message: f.message });
        }
      } else {
        setError('root', { message: errorMessage(e) });
      }
    }
  });

  const area = areaField[role ?? 'household'];
  const suggestAreas = role !== 'farmer';

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <fieldset className="space-y-2.5">
        <legend className="b2-b mb-2.5 text-text">I&apos;m joining for</legend>
        <Controller
          control={control}
          name="role"
          render={({ field }) => (
            <AppRadioChips<WaitlistRole>
              ariaLabel="I'm joining for"
              variant="pill"
              value={field.value}
              onChange={field.onChange}
              error={errors.role?.message}
              options={roleOptions.map((o) => ({
                value: o.value,
                label: (
                  <span className="inline-flex items-center gap-1.5">
                    <o.icon className="size-4" aria-hidden />
                    {o.label}
                  </span>
                ),
              }))}
            />
          )}
        />
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <AppInput
          label="First name"
          autoComplete="given-name"
          inputSize="lg"
          error={errors.firstName?.message}
          {...register('firstName')}
        />
        <AppInput
          label="Email"
          type="email"
          inputMode="email"
          autoComplete="email"
          inputSize="lg"
          error={errors.email?.message}
          {...register('email')}
        />
      </div>

      {role === 'business' && (
        <AppInput
          label="Business name"
          autoComplete="organization"
          inputSize="lg"
          placeholder="e.g. Ewa Kitchen & Grill"
          error={errors.businessName?.message}
          {...register('businessName')}
        />
      )}

      <AppInput
        label={area.label}
        placeholder={area.placeholder}
        autoComplete={suggestAreas ? 'address-level3' : 'address-level2'}
        inputSize="lg"
        list={suggestAreas ? 'waitlist-areas' : undefined}
        error={errors.area?.message}
        {...register('area')}
      />
      {suggestAreas && (
        <datalist id="waitlist-areas">
          {lagosAreas.map((a) => (
            <option key={a} value={a} />
          ))}
        </datalist>
      )}

      <div className="space-y-3">
        <AppInput
          label="Phone number (optional)"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          prefix="+234"
          inputSize="lg"
          hint={role === 'farmer' ? 'Our team will call you on this number.' : undefined}
          error={errors.phone?.message}
          {...register('phone')}
        />
        <AppCheckbox
          label="Send me launch updates on WhatsApp"
          error={errors.whatsappOptIn?.message}
          {...register('whatsappOptIn')}
        />
      </div>

      {errors.root && (
        <p role="alert" className="b2-m rounded-input-radius bg-error-light px-4 py-3 text-error">
          {errors.root.message}
        </p>
      )}

      <AppButton
        type="submit"
        size="lg"
        loading={isSubmitting}
        endIcon={<ArrowRight />}
        className="h-13 w-full rounded-xl text-base sm:text-lg"
      >
        Join the waitlist
      </AppButton>
      <p className="f1-r text-center text-ts">
        Free to join. We&apos;ll only contact you about Farmsity&apos;s launch.{' '}
        <Link href="/privacy" className="underline underline-offset-2 hover:text-text">
          Privacy policy
        </Link>
      </p>
    </form>
  );
}
