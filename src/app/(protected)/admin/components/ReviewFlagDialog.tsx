'use client';

import { useState } from 'react';
import AppButton from '@/components/AppButton';
import AppInput from '@/components/AppInput';
import AppModal from '@/components/AppModal';
import AppRadioCards from '@/components/AppRadioCards';
import AppTextarea from '@/components/AppTextarea';
import { useToast } from '@/components/ToastProvider';
import {
  FLAG_RESOLUTIONS,
  type FlagOutcome,
  type FlagResolution,
  resolutionLabel,
  useQualityFlags,
} from '@/lib/admin/useQualityFlags';
import { mockLatency } from '@/lib/api/mockLatency';
import { farmerById, flagTitle, type QualityFlag } from '@/lib/data/mock.data';
import { formatNaira } from '@/lib/utils';
import FlagSeverityPill from './FlagSeverityPill';

/**
 * review → all four outcomes (dashboard "Review")
 * resolve → Replacement / Dismiss ("Mark Resolved")
 * refund → Full / Partial refund ("Issue Refund")
 */
export type ReviewMode = 'review' | 'resolve' | 'refund';

const MODES: Record<ReviewMode, { title: string; submit: string; options: FlagResolution[] }> = {
  review: {
    title: 'Review',
    submit: 'Resolve flag',
    options: ['full_refund', 'partial_refund', 'replacement', 'dismiss'],
  },
  resolve: { title: 'Resolve', submit: 'Mark resolved', options: ['replacement', 'dismiss'] },
  refund: { title: 'Refund', submit: 'Issue refund', options: ['full_refund', 'partial_refund'] },
};

/** Evidence + the outcome for a quality flag; resolving notifies the buyer and farmer. */
export default function ReviewFlagDialog({
  flag,
  mode = 'review',
  open,
  onOpenChange,
}: {
  /** The flag under review (kept while the dialog animates closed) */
  flag: QualityFlag | null;
  mode?: ReviewMode;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const resolve = useQualityFlags((s) => s.resolve);
  const { showSuccess } = useToast();
  const config = MODES[mode];
  const [picked, setPicked] = useState<FlagResolution | null>(null);
  const [amount, setAmount] = useState('');
  const [amountError, setAmountError] = useState<string>();
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);
  // Default to the first option of the current mode (the dialog is reused across modes)
  const resolution = picked && config.options.includes(picked) ? picked : config.options[0];

  const close = () => {
    onOpenChange(false);
    setPicked(null);
    setAmount('');
    setAmountError(undefined);
    setNote('');
  };

  const submit = async () => {
    if (!flag) return;
    const outcome: FlagOutcome = { resolution };
    if (resolution === 'full_refund') outcome.refundKobo = flag.orderKobo;
    if (resolution === 'partial_refund') {
      const kobo = Math.round(Number(amount.replace(/[,\s]/g, '')) * 100);
      if (!Number.isFinite(kobo) || kobo < 100 || kobo >= flag.orderKobo) {
        setAmountError(`Enter an amount below the order value of ${formatNaira(flag.orderKobo)}`);
        return;
      }
      outcome.refundKobo = kobo;
    }
    setSaving(true);
    // TODO(Phase 4): POST /admin/quality-flags/:id/resolve { resolution, refundKobo, note }
    await mockLatency();
    resolve(flag.id, outcome);
    setSaving(false);
    showSuccess(
      `${flag.id} resolved · ${resolutionLabel(outcome)}`,
      outcome.refundKobo
        ? `${formatNaira(outcome.refundKobo)} is on its way back to ${flag.buyer}.`
        : 'The buyer and farmer have been notified.',
    );
    close();
  };

  const farmer = flag ? farmerById(flag.farmerId) : undefined;
  const options = FLAG_RESOLUTIONS.filter((r) => config.options.includes(r.value)).map((r) =>
    r.value === 'full_refund' && flag
      ? { ...r, description: `Refund the buyer ${formatNaira(flag.orderKobo)}` }
      : r,
  );

  return (
    <AppModal
      open={open && !!flag}
      onOpenChange={(o) => (o ? onOpenChange(true) : !saving && close())}
      title={flag ? `${config.title}: ${flagTitle(flag)}` : config.title}
      description={
        flag ? `${flag.orderId} · reported ${flag.reported} by ${flag.buyer}` : undefined
      }
      footer={
        <>
          <AppButton variant="outline" onClick={close} disabled={saving}>
            Cancel
          </AppButton>
          <AppButton onClick={submit} loading={saving}>
            {config.submit}
          </AppButton>
        </>
      }
    >
      {flag && (
        <div className="space-y-5">
          <div className="space-y-3 rounded-btn-radius bg-muted p-4">
            <dl className="grid grid-cols-2 gap-3">
              <div>
                <dt className="f1-r text-ts">Farmer</dt>
                <dd className="b2-b text-text">{farmer?.name ?? '—'}</dd>
              </div>
              <div>
                <dt className="f1-r text-ts">Order value</dt>
                <dd className="num b2-b text-text">{formatNaira(flag.orderKobo)}</dd>
              </div>
              <div>
                <dt className="f1-r text-ts">Severity</dt>
                <dd className="mt-0.5">
                  <FlagSeverityPill severity={flag.severity} />
                </dd>
              </div>
              <div>
                <dt className="f1-r text-ts">Flag</dt>
                <dd className="num b2-b text-text">{flag.id}</dd>
              </div>
            </dl>
            <blockquote className="b2-r border-l-2 border-error/40 pl-3 text-text">
              “{flag.note}”
            </blockquote>
          </div>

          <AppRadioCards
            ariaLabel="Resolution"
            options={options}
            value={resolution}
            onChange={setPicked}
          />

          {resolution === 'partial_refund' && (
            <AppInput
              label="Refund amount"
              startAddon="₦"
              inputMode="decimal"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                setAmountError(undefined);
              }}
              hint={`Less than ${formatNaira(flag.orderKobo)}, the order value.`}
              error={amountError}
            />
          )}

          <AppTextarea
            label="Note to buyer and farmer (optional)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g. Replacement plantain on tomorrow’s 7am run"
            maxLength={300}
            rows={2}
          />
        </div>
      )}
    </AppModal>
  );
}
