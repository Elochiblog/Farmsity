'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Clock, Landmark, ShieldCheck } from 'lucide-react';
import type { z } from 'zod';
import AppButton from '@/components/AppButton';
import AppCard from '@/components/AppCard';
import AppCheckbox from '@/components/AppCheckbox';
import AppInput from '@/components/AppInput';
import AppModal from '@/components/AppModal';
import AppPill from '@/components/AppPill';
import AppSelect from '@/components/AppSelect';
import { useToast } from '@/components/ToastProvider';
import { NIGERIAN_BANKS } from '@/lib/constants';
import { useProfileEdit, useProfileEdits } from '@/lib/profile/useProfileEdits';
import { initials } from '@/lib/utils';
import { payoutAccountSchema, type PayoutAccountValues } from '@/lib/validations/signup.schema';
import { PAYOUT_FALLBACK } from './farmDefaults';

const EMPTY: PayoutAccountValues = {
  accountNumber: '',
  bank: '',
  accountName: '',
  confirmAccount: false,
};

/** Where payouts go (masked) + change it. The name is checked with the bank before the next payout. */
export default function PayoutAccountCard({ userId }: { userId: string }) {
  const payout = useProfileEdit(userId)?.payout ?? PAYOUT_FALLBACK;
  const saveEdit = useProfileEdits((s) => s.saveEdit);
  const { showSuccess } = useToast();
  const [open, setOpen] = useState(false);
  const form = useForm<PayoutAccountValues, unknown, z.output<typeof payoutAccountSchema>>({
    resolver: zodResolver(payoutAccountSchema),
    defaultValues: EMPTY,
  });
  const { errors, isSubmitting } = form.formState;
  const close = () => {
    form.reset(EMPTY);
    setOpen(false);
  };
  const submit = form.handleSubmit(async (v) => {
    // TODO(Phase 4): PUT /farmer/payout-account (OTP-confirmed; resolve the account name via Paystack)
    await new Promise((r) => setTimeout(r, 500));
    saveEdit(userId, {
      payout: {
        bank: v.bank,
        last4: v.accountNumber.slice(-4),
        accountName: v.accountName.trim(),
        verified: false,
      },
    });
    showSuccess(
      'Payout account updated',
      "We'll confirm the name with your bank before your next payout.",
    );
    close();
  });

  return (
    <AppCard
      as="section"
      aria-labelledby="payout-heading"
      title={
        <span id="payout-heading" className="flex items-center gap-2">
          <Landmark className="size-5 text-primary" aria-hidden /> Payout account
        </span>
      }
      action={
        <AppButton variant="outline" size="sm" onClick={() => setOpen(true)}>
          Change
        </AppButton>
      }
    >
      <div className="flex flex-wrap items-center gap-3 rounded-xl border p-3 sm:p-4">
        <span className="f1-b flex h-9 w-11 shrink-0 items-center justify-center rounded-md bg-soil text-white">
          {initials(payout.bank.replace(/\(.*\)/, '')).slice(0, 3)}
        </span>
        <div className="min-w-40 flex-1">
          <p className="b2-b text-text">
            {payout.bank} · <span className="num">••••{payout.last4}</span>
          </p>
          <p className="f1-r text-ts">{payout.accountName}</p>
        </div>
        {payout.verified ? (
          <AppPill tone="success" caps icon={<ShieldCheck aria-hidden />}>
            Verified
          </AppPill>
        ) : (
          <AppPill tone="warning" caps icon={<Clock aria-hidden />}>
            Checking with bank
          </AppPill>
        )}
      </div>
      <p className="f1-r mt-3 text-ts">Payouts arrive weekly, once buyers confirm delivery.</p>

      <AppModal
        open={open}
        onOpenChange={(o) => (o ? setOpen(true) : close())}
        title="Change payout account"
        description="New payouts go here. We confirm the account name with your bank first."
        className="max-h-[90dvh] overflow-y-auto"
        footer={
          <div className="flex w-full flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <AppButton variant="outline" onClick={close}>
              Cancel
            </AppButton>
            <AppButton onClick={submit} loading={isSubmitting}>
              Save account
            </AppButton>
          </div>
        }
      >
        <form onSubmit={submit} noValidate className="space-y-4">
          <AppInput
            label="Bank account number"
            inputMode="numeric"
            autoComplete="off"
            maxLength={10}
            error={errors.accountNumber?.message}
            {...form.register('accountNumber')}
          />
          <AppSelect
            label="Bank"
            placeholder="Select your bank"
            options={NIGERIAN_BANKS}
            error={errors.bank?.message}
            {...form.register('bank')}
          />
          <AppInput
            label="Account name"
            autoComplete="name"
            hint="Exactly as it appears on your bank account."
            error={errors.accountName?.message}
            {...form.register('accountName')}
          />
          <AppCheckbox
            label="I confirm this is my active bank account"
            error={errors.confirmAccount?.message}
            {...form.register('confirmAccount')}
          />
        </form>
      </AppModal>
    </AppCard>
  );
}
