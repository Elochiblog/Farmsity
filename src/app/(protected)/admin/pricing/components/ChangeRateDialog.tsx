'use client';

import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import AppButton from '@/components/AppButton';
import AppInput from '@/components/AppInput';
import AppModal from '@/components/AppModal';
import AppNote from '@/components/AppNote';
import AppTextarea from '@/components/AppTextarea';
import { useToast } from '@/components/ToastProvider';
import { ApiError, errorMessage } from '@/lib/api/client';
import { type Rate, pricingApi } from '@/lib/api/pricing.api';
import { longDate, parseRateInput, rateInput, rateLabel, rateSuffix } from './rateFormat';

/**
 * Change one rate: the new value and a reason (both go in the change log). A farmer rate is
 * scheduled after the notice period, and the dialog says the date before saving.
 */
export default function ChangeRateDialog({
  rate,
  openedAt,
  noticeDays,
  open,
  onOpenChange,
}: {
  /** When Change was pressed (ms), for the date a farmer-rate change would take effect */
  openedAt: number;
  /** Kept while the dialog animates closed */
  rate: Rate | null;
  noticeDays: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const queryClient = useQueryClient();
  const { showSuccess } = useToast();
  const [value, setValue] = useState('');
  const [reason, setReason] = useState('');
  const [errors, setErrors] = useState<{ value?: string; reason?: string; form?: string }>({});
  const [openedFor, setOpenedFor] = useState<string>();
  const [takesEffect, setTakesEffect] = useState('');

  // Start from the current value each time the dialog opens for a rate
  if (open && rate && openedFor !== rate.key) {
    setOpenedFor(rate.key);
    setTakesEffect(new Date(openedAt + noticeDays * 86_400_000).toISOString());
    setValue(rateInput(rate.unit, rate.value));
    setReason('');
    setErrors({});
  }
  if (!open && openedFor) setOpenedFor(undefined);

  const farmer = rate?.side === 'farmer';

  const save = useMutation({
    mutationFn: pricingApi.change,
    onSuccess: (change) => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'pricing'] });
      showSuccess(
        change.status === 'scheduled' ? 'Change scheduled' : 'Rate changed',
        change.status === 'scheduled'
          ? `${change.label} becomes ${rateLabel(rate!.unit, change.newValue)} on ${longDate(change.effectiveFrom)}.`
          : `${change.label} is now ${rateLabel(rate!.unit, change.newValue)}.`,
      );
      onOpenChange(false);
    },
    onError: (e) => {
      const field = e instanceof ApiError ? e.fieldErrors[0] : undefined;
      if (field?.path === 'value' || field?.path === 'reason')
        setErrors({ [field.path]: field.message });
      else setErrors({ form: errorMessage(e) });
    },
  });

  const submit = () => {
    if (!rate) return;
    const parsed = parseRateInput(rate.unit, value);
    const next: typeof errors = {};
    if (parsed === null) next.value = 'Enter a number';
    else if (parsed < rate.min || parsed > rate.max)
      next.value = `Enter a value from ${rateLabel(rate.unit, rate.min)} to ${rateLabel(rate.unit, rate.max)}`;
    else if (parsed === rate.value) next.value = 'That is already the current value';
    if (reason.trim().length < 10)
      next.reason = 'Say why you are changing it (at least 10 characters)';
    setErrors(next);
    if (Object.keys(next).length || parsed === null) return;
    save.mutate({ key: rate.key, value: parsed, reason: reason.trim() });
  };

  return (
    <AppModal
      open={open && !!rate}
      onOpenChange={(o) => (o ? onOpenChange(true) : !save.isPending && onOpenChange(false))}
      title={rate ? `Change ${rate.label.toLowerCase()}` : 'Change rate'}
      description={rate ? `Now ${rateLabel(rate.unit, rate.value)}.` : undefined}
      footer={
        <>
          <AppButton
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={save.isPending}
          >
            Cancel
          </AppButton>
          <AppButton onClick={submit} loading={save.isPending}>
            {farmer ? 'Schedule change' : 'Save change'}
          </AppButton>
        </>
      }
    >
      {rate && (
        <div className="space-y-4">
          <AppInput
            label="New value"
            inputMode="decimal"
            prefix={rate.unit === 'kobo' ? '₦' : undefined}
            endAdornment={
              rateSuffix(rate.unit) && <span className="b2-r text-ts">{rateSuffix(rate.unit)}</span>
            }
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              setErrors((x) => ({ ...x, value: undefined }));
            }}
            error={errors.value}
          />
          <AppTextarea
            label="Reason (kept in the change log)"
            value={reason}
            onChange={(e) => {
              setReason(e.target.value);
              setErrors((x) => ({ ...x, reason: undefined }));
            }}
            placeholder="e.g. The delivery partner raised the Ikeja van rate from 1 February"
            maxLength={300}
            rows={3}
            error={errors.reason}
          />
          <AppNote tone={farmer ? 'gold' : 'cream'}>
            {farmer
              ? `Farmers get ${noticeDays} days' notice: this takes effect on ${longDate(takesEffect)}. Until then the current rate applies, and you can cancel the change.`
              : 'Takes effect as soon as you save. Your name, the time and the reason are recorded.'}
          </AppNote>
          {errors.form && <p className="b2-m text-error">{errors.form}</p>}
        </div>
      )}
    </AppModal>
  );
}
