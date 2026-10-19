'use client';

import Image, { type StaticImageData } from 'next/image';
import { useState } from 'react';
import { CircleCheck, Flag, TriangleAlert, X } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppModal from '@/components/AppModal';
import AppRadioChips from '@/components/AppRadioChips';
import AppStarRating from '@/components/AppStarRating';
import AppSuccessState from '@/components/AppSuccessState';
import { useToast } from '@/components/ToastProvider';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { ISSUE_TYPES, type IssueType } from '@/types/order.types';

export interface ConfirmItem {
  id: string;
  name: string;
  image?: StaticImageData | string;
}

interface Feedback {
  rating: number;
  issue?: { type: IssueType; note: string };
}

/** Per-item star rating + optional issue report → submit → thank-you state. */
export default function ConfirmDelivery({
  header,
  items,
}: {
  /** Page heading — hidden once feedback is sent so the thank-you screen stands alone */
  header: React.ReactNode;
  items: ConfirmItem[];
}) {
  const [feedback, setFeedback] = useState<Record<string, Feedback>>({});
  const [reporting, setReporting] = useState<ConfirmItem | null>(null);
  const [draft, setDraft] = useState<{ type?: IssueType; note: string }>({ note: '' });
  const [showErrors, setShowErrors] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const { showError, hideToast } = useToast();

  const update = (id: string, patch: Partial<Feedback>) =>
    setFeedback((f) => ({ ...f, [id]: { ...(f[id] ?? { rating: 0 }), ...patch } }));

  const missing = items.filter((i) => !feedback[i.id]?.rating && !feedback[i.id]?.issue);
  const issues = items.filter((i) => feedback[i.id]?.issue);

  const openReport = (item: ConfirmItem) => {
    const existing = feedback[item.id]?.issue;
    setDraft(existing ? { ...existing } : { note: '' });
    setReporting(item);
  };

  const submit = async () => {
    if (missing.length > 0) {
      setShowErrors(true);
      showError(
        `Rate ${missing.length === 1 ? '1 more item' : `${missing.length} more items`}`,
        'Give each item a star rating, or report an issue with it.',
      );
      document
        .getElementById(`item-${missing[0].id}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setSubmitting(true);
    // TODO(Phase 3): POST /orders/:id/confirm { ratings, issues } — issues open quality flags for admin.
    await new Promise((r) => setTimeout(r, 800));
    setSubmitting(false);
    hideToast(); // drop any leftover "Rate N more items" error
    setDone(true);
    window.scrollTo({ top: 0 });
  };

  if (done) {
    return (
      <AppSuccessState
        title="Thanks for the feedback!"
        description={
          issues.length > 0 ? (
            <p>
              We&apos;ve flagged {issues.length === 1 ? '1 item' : `${issues.length} items`} with
              the farmer. Expect a same-day replacement or a full refund — our team will reach out
              shortly.
            </p>
          ) : (
            <p>Your ratings help keep our farmer quality high. See you next order!</p>
          )
        }
        actions={
          <div className="flex w-full flex-col gap-3 sm:flex-row">
            <AppButton size="lg" href="/buyer">
              Back to Home
            </AppButton>
            <AppButton variant="secondary" size="lg" href="/buyer/browse">
              Order again
            </AppButton>
          </div>
        }
      />
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {header}
      <ul className="space-y-3">
        {items.map((item) => {
          const fb = feedback[item.id];
          const invalid = showErrors && !fb?.rating && !fb?.issue;
          return (
            <li
              key={item.id}
              id={`item-${item.id}`}
              className={cn(
                'flex items-center gap-3 rounded-card border bg-surface p-4 shadow-xs transition-colors sm:gap-4 sm:p-5',
                invalid && 'border-error/50 bg-error-light/40',
                fb?.issue && 'border-gold/40',
              )}
            >
              <span className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-primary-light sm:size-16">
                {item.image && (
                  <Image src={item.image} alt="" fill sizes="64px" className="object-cover" />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <p className="b1-b truncate text-text">{item.name}</p>
                <AppStarRating
                  label={`Rate ${item.name}`}
                  value={fb?.rating ?? 0}
                  onChange={(rating) => update(item.id, { rating })}
                  size="sm"
                  className="mt-1 -ml-0.5"
                />
                {fb?.issue && (
                  <p className="f1-m mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-gold-light px-2.5 py-1 text-gold-dark">
                    <Flag className="size-3" aria-hidden />
                    {fb.issue.type}
                    <button
                      type="button"
                      onClick={() => update(item.id, { issue: undefined })}
                      aria-label={`Remove issue report for ${item.name}`}
                      className="-mr-1 rounded-full p-0.5 hover:bg-gold/20"
                    >
                      <X className="size-3" />
                    </button>
                  </p>
                )}
                {invalid && (
                  <p className="f1-m mt-1 text-error" role="alert">
                    Rate this item or report an issue
                  </p>
                )}
              </div>
              <AppButton
                variant="ghost"
                size="icon"
                onClick={() => openReport(item)}
                aria-label={`Report an issue with ${item.name}`}
                title="Report an issue"
                className={cn(
                  'shrink-0 self-start bg-cream text-text hover:bg-gold-light hover:text-gold-dark sm:self-center',
                  fb?.issue && 'bg-gold-light text-gold-dark',
                )}
              >
                <TriangleAlert />
              </AppButton>
            </li>
          );
        })}
      </ul>

      <AppButton
        size="lg"
        fullWidth
        loading={submitting}
        startIcon={<CircleCheck />}
        onClick={submit}
      >
        Confirm &amp; Submit Ratings
      </AppButton>
      <p className="f1-r -mt-3 text-center text-ts">
        Something wrong? Tap <TriangleAlert className="inline size-3.5 align-[-2px]" aria-hidden />{' '}
        on the item — we replace or refund same-day.
      </p>

      <AppModal
        open={!!reporting}
        onOpenChange={(open) => !open && setReporting(null)}
        title="Report an issue"
        description={reporting ? `What was wrong with the ${reporting.name}?` : undefined}
        footer={
          <div className="flex w-full flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <AppButton variant="outline" onClick={() => setReporting(null)}>
              Cancel
            </AppButton>
            <AppButton
              disabled={!draft.type}
              onClick={() => {
                if (!reporting || !draft.type) return;
                update(reporting.id, { issue: { type: draft.type, note: draft.note.trim() } });
                setReporting(null);
              }}
            >
              Report issue
            </AppButton>
          </div>
        }
      >
        <div className="space-y-4">
          <AppRadioChips
            ariaLabel="Issue type"
            options={ISSUE_TYPES}
            value={draft.type}
            onChange={(type) => setDraft((d) => ({ ...d, type }))}
          />
          <div className="space-y-1.5">
            <label htmlFor="issue-note" className="b2-b block text-text">
              Details (optional)
            </label>
            <Textarea
              id="issue-note"
              value={draft.note}
              onChange={(e) => setDraft((d) => ({ ...d, note: e.target.value }))}
              placeholder="e.g. 2 of the 3 kg were soft and bruised"
              maxLength={300}
              rows={3}
            />
          </div>
        </div>
      </AppModal>
    </div>
  );
}
