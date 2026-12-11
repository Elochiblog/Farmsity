'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Camera, Check, ImageIcon, Leaf, TriangleAlert, X } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppQuantityStepper from '@/components/AppQuantityStepper';
import { useToast } from '@/components/ToastProvider';
import { mockLatency } from '@/lib/api/mockLatency';
import { cn, formatNaira, formatQuantity } from '@/lib/utils';

export interface ReceivingLine {
  id: string;
  name: string;
  farm: string;
  unit: string;
  priceKobo: number;
  ordered: number;
}

const QUALITY_ISSUES = {
  soft: 'Soft',
  bruised: 'Bruised or damaged',
  'not-fresh': 'Not fresh',
  'wrong-grade': 'Wrong grade',
} as const;
type QualityIssue = keyof typeof QUALITY_ISSUES;

interface LineCheck {
  received: number;
  /** Quality problem on part of what arrived (credited at the line price, photo needed) */
  issue?: { type: QualityIssue; affected: number };
  /** File name of the photo (TODO(Phase 3): upload to the claims API) */
  photo?: string;
}

/** Weighed lines move in 0.1 kg; counted ones in whole units. Rounds away float drift. */
const stepFor = (unit: string) => (unit === 'kg' ? 0.1 : 1);
const tidy = (n: number) => Math.round(n * 10) / 10;
/** "2 hands" → "hands", "0.5 kg" → "kg" */
const unitWord = (n: number, unit: string) => formatQuantity(n, unit).replace(/^[\d.]+ /, '');

function lineCredits(line: ReceivingLine, check: LineCheck) {
  const short = tidy(Math.max(0, line.ordered - check.received));
  const shortKobo = Math.round(short * line.priceKobo);
  const issueKobo = check.issue ? Math.round(check.issue.affected * line.priceKobo) : 0;
  return { short, shortKobo, issueKobo };
}

/** Pill under each line: matches / short / quality problem (with its credit). */
function StatusPill({
  tone,
  icon: Icon,
  children,
}: {
  tone: 'success' | 'warning' | 'error';
  icon: typeof Check;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        'b2-m inline-flex items-center gap-1.5 rounded-full px-3 py-1.5',
        tone === 'success' && 'bg-primary-light text-primary',
        tone === 'warning' && 'bg-gold-light text-gold-dark',
        tone === 'error' && 'bg-error-light text-error',
      )}
    >
      <Icon className="size-4 shrink-0" strokeWidth={tone === 'success' ? 3 : 2.25} aria-hidden />
      <span className="num">{children}</span>
    </span>
  );
}

/** "Add photo" (opens the camera on phones), or the chosen file with a remove button. */
function PhotoControl({
  photo,
  onChange,
  label,
  missing,
}: {
  photo?: string;
  onChange: (name?: string) => void;
  label: string;
  missing?: boolean;
}) {
  if (photo) {
    return (
      <span className="f1-m inline-flex max-w-full items-center gap-1.5 rounded-full bg-primary-light py-1 pr-1 pl-3 text-primary">
        <ImageIcon className="size-3.5 shrink-0" aria-hidden />
        <span className="max-w-32 truncate">{photo}</span>
        <button
          type="button"
          onClick={() => onChange(undefined)}
          aria-label={`Remove photo for ${label}`}
          className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-primary/10"
        >
          <X className="size-3.5" aria-hidden />
        </button>
      </span>
    );
  }
  return (
    <label
      className={cn(
        'b2-m inline-flex cursor-pointer items-center rounded-full px-2 py-1.5 focus-within:ring-[3px] focus-within:ring-primary/30 hover:underline',
        missing ? 'text-error' : 'text-primary',
      )}
    >
      Add photo
      <input
        type="file"
        accept="image/*"
        capture="environment"
        className="sr-only"
        aria-label={`Add a photo of ${label}`}
        onChange={(e) => onChange(e.target.files?.[0]?.name)}
      />
    </label>
  );
}

/**
 * Business "Receiving check" (Figma): the rider's drop-off photo, then one card per line with the
 * weight received and what it means (matches / short / quality problem) with its credit. Short
 * weight is credited at the line price; quality problems are credited for the amount affected
 * once a photo is added. Farmers are paid on confirm, or 24 hours after delivery.
 */
export default function ReceivingCheck({
  orderId,
  deliveredLabel,
  photoTime,
  lines,
}: {
  orderId: string;
  /** "Wed 11 Nov, 7:42am" */
  deliveredLabel: string;
  /** "7:42am" */
  photoTime: string;
  lines: ReceivingLine[];
}) {
  const router = useRouter();
  const { showSuccess, showError } = useToast();
  const [checks, setChecks] = useState<Record<string, LineCheck>>(() =>
    Object.fromEntries(lines.map((l) => [l.id, { received: l.ordered }])),
  );
  const [editing, setEditing] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [showErrors, setShowErrors] = useState(false);

  const update = (id: string, patch: Partial<LineCheck>) =>
    setChecks((c) => ({ ...c, [id]: { ...c[id], ...patch } }));

  const rows = lines.map((line) => ({
    line,
    check: checks[line.id],
    ...lineCredits(line, checks[line.id]),
  }));
  const totalCredit = rows.reduce((sum, r) => sum + r.shortKobo + r.issueKobo, 0);
  const missingPhotos = rows.filter((r) => r.check.issue && !r.check.photo);

  const confirm = async () => {
    if (missingPhotos.length) {
      setShowErrors(true);
      showError(
        'Add a photo for each problem',
        `${missingPhotos.map((r) => r.line.name).join(', ')} needs a photo before it can be credited.`,
      );
      return;
    }
    setSubmitting(true);
    try {
      // TODO(Phase 3): POST /orders/:id/receiving { lines: [{ productId, received, issue, photo }] }
      await mockLatency(800);
      showSuccess(
        'Delivery confirmed',
        totalCredit
          ? `${formatNaira(totalCredit)} credited to your next order. The farms are paid today.`
          : 'Thanks. The farms are paid today.',
      );
      router.push(`/buyer/orders/${orderId}`);
    } catch {
      showError("Couldn't confirm", 'Please try again.');
      setSubmitting(false);
    }
  };

  const confirmBlock = (
    <>
      <div className="flex items-baseline justify-between gap-4">
        <p className="b1-r text-text sm:text-lg">Credits on your next order</p>
        <p className="num b1-b text-text sm:text-lg">{formatNaira(totalCredit)}</p>
      </div>
      <p className="f1-r mt-1 text-ts sm:text-sm">
        Farmers are paid once you confirm, or 24 hours after delivery.
      </p>
      <AppButton
        size="lg"
        fullWidth
        loading={submitting}
        onClick={confirm}
        className="mt-4 h-13 rounded-xl text-base"
      >
        Confirm delivery
      </AppButton>
    </>
  );

  return (
    <div className="grid items-start gap-5 pb-48 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-6 lg:pb-0 xl:grid-cols-[minmax(0,1fr)_24rem]">
      <div className="min-w-0 space-y-4">
        <section aria-labelledby="delivered" className="rounded-card border bg-white p-4 sm:p-5">
          {/* TODO(Phase 3): the rider app's drop-off photo for this order */}
          <div className="flex h-36 flex-col items-center justify-center gap-2 bg-cream/70 text-center sm:h-44">
            <Leaf className="size-7 text-primary" aria-hidden />
            <p className="b2-r text-ts">Photo taken by the rider at {photoTime}</p>
          </div>
          <h2 id="delivered" className="h6-b mt-4 text-text sm:text-xl">
            Delivered {deliveredLabel}
          </h2>
          <p className="b2-r mt-2 text-ts sm:text-base">
            Weigh each line and confirm within 2 hours. Problems found later can still be reported
            to your account manager.
          </p>
        </section>

        <ul className="space-y-4" aria-label="Lines to check">
          {rows.map(({ line, check, short, shortKobo, issueKobo }) => {
            const open = editing === line.id;
            const step = stepFor(line.unit);
            return (
              <li key={line.id} className="rounded-card border bg-white p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="b1-b text-text sm:text-lg">{line.name}</p>
                    <p className="b2-r text-ts">
                      Ordered <span className="num">{formatQuantity(line.ordered, line.unit)}</span>
                      <span className="hidden sm:inline"> · {line.farm}</span>
                    </p>
                  </div>
                  <AppQuantityStepper
                    value={check.received}
                    onChange={(v) => update(line.id, { received: tidy(v) })}
                    min={0}
                    max={tidy(line.ordered * 2)}
                    step={step}
                    unit={line.unit === 'kg' ? 'kg' : undefined}
                    label={`${line.name} received`}
                    className="ml-auto"
                  />
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {!short && !check.issue && (
                    <StatusPill tone="success" icon={Check}>
                      Matches order
                    </StatusPill>
                  )}
                  {short > 0 && (
                    <StatusPill tone="warning" icon={TriangleAlert}>
                      Short {formatQuantity(short, line.unit)} · credit {formatNaira(shortKobo)}
                    </StatusPill>
                  )}
                  {check.issue && (
                    <button
                      type="button"
                      onClick={() => setEditing(open ? null : line.id)}
                      aria-expanded={open}
                      aria-label={`Edit the problem with ${line.name}`}
                      className="cursor-pointer rounded-full focus-visible:ring-[3px] focus-visible:ring-error/30 focus-visible:outline-none"
                    >
                      <StatusPill tone="error" icon={Camera}>
                        {check.issue.affected} {unitWord(check.issue.affected, line.unit)}{' '}
                        {QUALITY_ISSUES[check.issue.type].toLowerCase()} · credit{' '}
                        {formatNaira(issueKobo)}
                      </StatusPill>
                    </button>
                  )}
                  <span className="ml-auto">
                    {check.issue ? (
                      <PhotoControl
                        photo={check.photo}
                        onChange={(photo) => update(line.id, { photo })}
                        label={line.name}
                        missing={showErrors && !check.photo}
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          update(line.id, {
                            issue: { type: 'soft', affected: step === 1 ? 1 : 0.5 },
                          });
                          setEditing(line.id);
                        }}
                        className="b2-m cursor-pointer rounded-full px-2 py-1.5 text-ts hover:text-text hover:underline"
                      >
                        Report a problem
                      </button>
                    )}
                  </span>
                </div>

                {check.issue && open && (
                  <div className="mt-4 space-y-3 rounded-xl bg-muted p-3 sm:p-4">
                    <div
                      role="radiogroup"
                      aria-label={`Problem with ${line.name}`}
                      className="flex flex-wrap gap-2"
                    >
                      {(Object.keys(QUALITY_ISSUES) as QualityIssue[]).map((type) => {
                        const active = check.issue?.type === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => update(line.id, { issue: { ...check.issue!, type } })}
                            className={cn(
                              'f1-m min-h-9 cursor-pointer rounded-full px-3.5 transition-colors',
                              active ? 'bg-error text-white' : 'bg-white text-text hover:bg-cream',
                            )}
                          >
                            {QUALITY_ISSUES[type]}
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="f1-m text-ts">How much is affected?</span>
                      <AppQuantityStepper
                        value={check.issue.affected}
                        onChange={(v) =>
                          update(line.id, { issue: { ...check.issue!, affected: tidy(v) } })
                        }
                        min={step === 1 ? 1 : 0.5}
                        max={check.received || line.ordered}
                        step={step === 1 ? 1 : 0.5}
                        unit={line.unit === 'kg' ? 'kg' : undefined}
                        label={`${line.name} affected`}
                      />
                    </div>
                    <div className="flex justify-between gap-2">
                      <AppButton
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          update(line.id, { issue: undefined, photo: undefined });
                          setEditing(null);
                        }}
                        className="text-error hover:bg-error-light hover:text-error"
                      >
                        Remove problem
                      </AppButton>
                      <AppButton variant="outline" size="sm" onClick={() => setEditing(null)}>
                        Done
                      </AppButton>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <section
        aria-label="Credits"
        className="hidden rounded-card border bg-white p-5 sm:p-6 lg:sticky lg:top-24 lg:block"
      >
        {confirmBlock}
      </section>

      {/* Phones and tablets: sticky footer above the tabs */}
      <div className="fixed inset-x-0 bottom-[calc(4.25rem+env(safe-area-inset-bottom))] z-20 border-t bg-white px-5 py-4 shadow-[0_-8px_24px_-12px_rgb(0_0_0/0.12)] lg:hidden">
        <div className="mx-auto max-w-xl">{confirmBlock}</div>
      </div>
    </div>
  );
}
