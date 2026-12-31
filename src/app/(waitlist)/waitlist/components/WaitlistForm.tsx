'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { type Control, Controller, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppCheckbox from '@/components/AppCheckbox';
import AppCheckboxChips from '@/components/AppCheckboxChips';
import AppInput from '@/components/AppInput';
import AppRadioChips from '@/components/AppRadioChips';
import AppSegmentedControl from '@/components/AppSegmentedControl';
import AppSelect from '@/components/AppSelect';
import { ApiError, errorMessage } from '@/lib/api/client';
import { type JoinWaitlistResult, waitlistApi } from '@/lib/api/waitlist.api';
import {
  WAITLIST_ROLES,
  type WaitlistRole,
  type WaitlistValues,
  waitlistSchema,
} from '@/lib/validations/waitlist.schema';
import {
  BUSINESS_TYPES,
  BUY_FREQUENCIES,
  CONTACT_ROLES,
  FARM_PRODUCE,
  FARM_STATES,
  HEARD_FROM,
  HOUSEHOLD_SIZES,
  LAGOS_AREAS,
  PRODUCE,
  SPEND_BANDS,
  SPEND_PERIODS,
  TRUCK_ACCESS,
  bandLabel,
  isBuyer,
  labelOf,
} from '@/lib/waitlist/options';
import { useWaitlistRole } from '@/lib/waitlist/useWaitlistRole';
import { areaField, roleOptions } from '../data/waitlist.data';
import WaitlistJoined from './WaitlistJoined';

const DEFAULTS: WaitlistValues = {
  role: undefined as unknown as WaitlistRole,
  firstName: '',
  email: '',
  phone: '',
  whatsappOptIn: false,
  heardFrom: '',
  area: '',
  businessName: '',
  businessType: '',
  contactRole: '',
  branches: '',
  buyFrequency: '',
  spendPeriod: 'week',
  spendBand: '',
  buysMost: [],
  householdSize: '',
  farmName: '',
  farmState: '',
  grows: [],
  weeklyHarvest: '',
  truckAccess: '',
};
const FIELDS = Object.keys(DEFAULTS);
/** Selects the same size as the form's large inputs */
const SELECT_LG = 'h-13 rounded-xl pl-4 text-base md:text-base';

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

/** Only the questions asked of their audience go to the API. */
function audienceAnswers(d: ReturnType<typeof waitlistSchema.parse>) {
  const spend = { spendPeriod: d.spendPeriod, spendBand: d.spendBand, buysMost: d.buysMost };
  switch (d.role) {
    case 'business':
      return {
        businessName: d.businessName,
        businessType: d.businessType,
        contactRole: d.contactRole,
        branches: Number(d.branches),
        buyFrequency: d.buyFrequency,
        ...spend,
      };
    case 'household':
      return { householdSize: d.householdSize, ...spend };
    case 'farmer':
      return {
        farmName: d.farmName,
        farmState: d.farmState,
        grows: d.grows,
        weeklyHarvest: d.weeklyHarvest || undefined,
        truckAccess: d.truckAccess,
      };
  }
}

/** "How much do you spend on fresh produce?" with a weekly / monthly switch that rescales the bands. */
function SpendQuestion({
  control,
  role,
  period,
  label,
  error,
}: {
  control: Control<WaitlistValues>;
  role: 'business' | 'household';
  period: WaitlistValues['spendPeriod'];
  label: string;
  error?: string;
}) {
  return (
    <fieldset className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <legend className="b2-b text-text">{label}</legend>
        <Controller
          control={control}
          name="spendPeriod"
          render={({ field }) => (
            <AppSegmentedControl
              ariaLabel="Per week or per month"
              options={SPEND_PERIODS.map((p) => ({ value: p.value, label: p.label }))}
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />
      </div>
      <Controller
        control={control}
        name="spendBand"
        render={({ field }) => (
          <AppRadioChips<string>
            ariaLabel={`${label} Per ${period}`}
            variant="pill"
            value={field.value || undefined}
            onChange={field.onChange}
            error={error}
            options={SPEND_BANDS[role][period].map((b) => ({ value: b, label: bandLabel(b) }))}
          />
        )}
      />
    </fieldset>
  );
}

/**
 * The waitlist sign-up. Everyone gives their name, email, phone and how they heard about us; then
 * each audience answers its own questions (from the website review), which help pick the first
 * restaurants and farms for the pilot. Turns into the "you're on the list" card once joined.
 */
export default function WaitlistForm() {
  const [joined, setJoined] = useState<
    (JoinWaitlistResult & { firstName: string; role: WaitlistRole; area: string }) | null
  >(null);
  const form = useForm<WaitlistValues>({
    resolver: zodResolver(waitlistSchema),
    defaultValues: DEFAULTS,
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
  const spendPeriod = useWatch({ control, name: 'spendPeriod' });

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

  // A farm's town and a buyer's Lagos area are different answers: clear it when switching between
  // them. The spend bands change with the audience and the period, so a chosen band is cleared too.
  const before = useRef({ role, spendPeriod });
  useEffect(() => {
    const prev = before.current;
    if (prev.role && (prev.role === 'farmer') !== (role === 'farmer')) setValue('area', '');
    if (prev.role !== role || prev.spendPeriod !== spendPeriod) setValue('spendBand', '');
    before.current = { role, spendPeriod };
  }, [role, spendPeriod, setValue]);

  if (joined) return <WaitlistJoined {...joined} />;

  const onSubmit = handleSubmit(async (values) => {
    const data = waitlistSchema.parse(values);
    try {
      const result = await waitlistApi.join({
        firstName: data.firstName,
        email: data.email,
        role: data.role,
        area: data.area,
        phone: data.phone || undefined,
        whatsappOptIn: !!data.phone && data.whatsappOptIn,
        heardFrom: data.heardFrom || undefined,
        ...audienceAnswers(data),
        ...attribution(),
      });
      setJoined({
        ...result,
        firstName: data.firstName,
        role: data.role,
        // "Lagos" is the "somewhere else" choice: the card then says "homes in your area"
        area: data.area === 'Lagos' && data.role !== 'farmer' ? 'your area' : data.area,
      });
    } catch (e) {
      const fieldErrors = e instanceof ApiError ? e.fieldErrors : [];
      const known = fieldErrors.filter((f) => FIELDS.includes(f.path.split('.')[0]));
      if (known.length) {
        for (const f of known) {
          setError(f.path.split('.')[0] as keyof WaitlistValues, { message: f.message });
        }
      } else {
        setError('root', { message: errorMessage(e) });
      }
    }
  });

  const area = role ? areaField[role] : undefined;
  const phoneRequired = role === 'business' || role === 'farmer';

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
        <>
          <AppInput
            label="Business name"
            autoComplete="organization"
            inputSize="lg"
            placeholder="e.g. Ewa Kitchen & Grill"
            error={errors.businessName?.message}
            {...register('businessName')}
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <AppSelect
              label="Type of business"
              placeholder="Choose one"
              options={BUSINESS_TYPES}
              className={SELECT_LG}
              error={errors.businessType?.message}
              {...register('businessType')}
            />
            <AppSelect
              label="Your role"
              placeholder="Choose one"
              options={CONTACT_ROLES}
              className={SELECT_LG}
              error={errors.contactRole?.message}
              {...register('contactRole')}
            />
          </div>
        </>
      )}

      {role === 'farmer' && (
        <>
          <AppInput
            label="Farm name"
            inputSize="lg"
            placeholder="e.g. Alade Farms"
            error={errors.farmName?.message}
            {...register('farmName')}
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <AppSelect
              label="State"
              placeholder="Choose your state"
              options={FARM_STATES}
              className={SELECT_LG}
              error={errors.farmState?.message}
              {...register('farmState')}
            />
            <AppInput
              label={areaField.farmer.label}
              placeholder={areaField.farmer.placeholder}
              autoComplete="address-level2"
              inputSize="lg"
              error={errors.area?.message}
              {...register('area')}
            />
          </div>
        </>
      )}

      {isBuyer(role) && area && (
        <div className="grid gap-5 sm:grid-cols-2">
          <AppSelect
            label={area.label}
            placeholder={area.placeholder}
            options={LAGOS_AREAS}
            className={SELECT_LG}
            error={errors.area?.message}
            {...register('area')}
          />
          {role === 'business' ? (
            <AppInput
              label="Number of branches"
              inputMode="numeric"
              inputSize="lg"
              placeholder="e.g. 1"
              error={errors.branches?.message}
              {...register('branches')}
            />
          ) : (
            <AppSelect
              label="Household size"
              placeholder="Choose one"
              options={HOUSEHOLD_SIZES}
              className={SELECT_LG}
              error={errors.householdSize?.message}
              {...register('householdSize')}
            />
          )}
        </div>
      )}

      {role === 'business' && (
        <fieldset className="space-y-2.5">
          <legend className="b2-b mb-2.5 text-text">How often do you buy produce?</legend>
          <Controller
            control={control}
            name="buyFrequency"
            render={({ field }) => (
              <AppRadioChips<string>
                ariaLabel="How often do you buy produce?"
                variant="pill"
                value={field.value || undefined}
                onChange={field.onChange}
                error={errors.buyFrequency?.message}
                options={BUY_FREQUENCIES}
              />
            )}
          />
        </fieldset>
      )}

      {isBuyer(role) && (
        <>
          <SpendQuestion
            control={control}
            role={role}
            period={spendPeriod}
            label={
              role === 'business'
                ? 'How much do you spend on fresh produce?'
                : 'Roughly how much do you spend on fresh food?'
            }
            error={errors.spendBand?.message}
          />
          <Controller
            control={control}
            name="buysMost"
            render={({ field }) => (
              <AppCheckboxChips
                label="What do you buy most?"
                hint="Choose all that apply."
                options={PRODUCE.map((p) => p.value)}
                optionLabel={(k) => labelOf(PRODUCE, k) ?? k}
                value={field.value}
                onChange={field.onChange}
                error={errors.buysMost?.message}
              />
            )}
          />
        </>
      )}

      {role === 'farmer' && (
        <>
          <Controller
            control={control}
            name="grows"
            render={({ field }) => (
              <AppCheckboxChips
                label="What do you grow or raise?"
                hint="Choose all that apply."
                options={FARM_PRODUCE.map((p) => p.value)}
                optionLabel={(k) => labelOf(FARM_PRODUCE, k) ?? k}
                value={field.value}
                onChange={field.onChange}
                error={errors.grows?.message}
              />
            )}
          />
          <AppInput
            label="Weekly harvest you could sell (optional)"
            inputSize="lg"
            placeholder="e.g. About 20 baskets of tomatoes"
            hint="A rough guess is fine."
            error={errors.weeklyHarvest?.message}
            {...register('weeklyHarvest')}
          />
          <fieldset className="space-y-2.5">
            <legend className="b2-b mb-2.5 text-text">Can a truck reach your farm gate?</legend>
            <Controller
              control={control}
              name="truckAccess"
              render={({ field }) => (
                <AppRadioChips<string>
                  ariaLabel="Can a truck reach your farm gate?"
                  variant="pill"
                  value={field.value || undefined}
                  onChange={field.onChange}
                  error={errors.truckAccess?.message}
                  options={TRUCK_ACCESS}
                />
              )}
            />
          </fieldset>
        </>
      )}

      <div className="space-y-3">
        <AppInput
          label={phoneRequired ? 'Phone number' : 'Phone number (optional)'}
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          prefix="+234"
          inputSize="lg"
          hint={
            role === 'farmer'
              ? 'Our team will call you on this number.'
              : role === 'business'
                ? 'Our team may call to learn what your kitchen buys.'
                : undefined
          }
          error={errors.phone?.message}
          {...register('phone')}
        />
        <AppCheckbox
          label="Send me launch updates on WhatsApp"
          error={errors.whatsappOptIn?.message}
          {...register('whatsappOptIn')}
        />
      </div>

      <AppSelect
        label="How did you hear about us?"
        placeholder="Choose one"
        options={HEARD_FROM}
        className={SELECT_LG}
        error={errors.heardFrom?.message}
        {...register('heardFrom')}
      />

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
