import { Banknote, CircleCheck, CircleX, MessageCircle, TriangleAlert } from 'lucide-react';
import AppAvatar from '@/components/AppAvatar';
import AppButton from '@/components/AppButton';
import AppPill from '@/components/AppPill';
import { type ReviewedFlag, resolutionLabel } from '@/lib/admin/useQualityFlags';
import { siteConfig } from '@/lib/config/site.config';
import { farmerById, flagTitle } from '@/lib/data/mock.data';
import { cn, formatDate, formatNaira } from '@/lib/utils';
import FlagSeverityPill from '../../components/FlagSeverityPill';

/** Card frame + header tint: open flags by severity, resolved flags in green. */
const TONE = {
  high: { card: 'border-error/40', head: 'bg-error-light border-error/20', icon: 'text-error' },
  medium: { card: 'border-gold/50', head: 'bg-gold-light border-gold/20', icon: 'text-gold' },
  low: { card: '', head: '', icon: 'text-gold' },
  resolved: { card: '', head: 'bg-success-light border-success/15', icon: 'text-success' },
};

/** WhatsApp chat with the flag already described (same pattern as the rider card's Chat). */
const whatsappHref = (phone: string, f: ReviewedFlag) =>
  `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(
    `Hello from ${siteConfig.name} Ops. A buyer flagged ${f.product} on order ${f.orderId}: ${f.issue.toLowerCase()}. Can we talk?`,
  )}`;

export default function FlagCard({
  flag: f,
  onResolve,
  onRefund,
  onOffboard,
}: {
  flag: ReviewedFlag;
  onResolve: () => void;
  onRefund: () => void;
  onOffboard: () => void;
}) {
  const farmer = farmerById(f.farmerId);
  const tone = TONE[f.outcome ? 'resolved' : f.severity];
  const Icon = f.outcome ? CircleCheck : TriangleAlert;
  const title = `${f.id} · ${flagTitle(f)}`;

  return (
    <article
      aria-labelledby={`${f.id}-title`}
      className={cn('overflow-hidden rounded-card border bg-surface shadow-xs', tone.card)}
    >
      <header
        className={cn(
          'flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b px-4 py-3.5 sm:px-6',
          tone.head,
        )}
      >
        <h2 id={`${f.id}-title`} className="b2-b flex min-w-0 items-start gap-2 text-text">
          <Icon aria-hidden className={cn('mt-0.5 size-4 shrink-0', tone.icon)} />
          <span className="num">{title}</span>
        </h2>
        <div className="flex items-center gap-2">
          <FlagSeverityPill severity={f.severity} />
          {f.outcome && (
            <AppPill tone="success" caps>
              Resolved
            </AppPill>
          )}
        </div>
      </header>

      <div className="space-y-4 p-4 sm:p-6">
        <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          <div className="col-span-2 sm:col-span-1">
            <dt className="f1-b tracking-wide text-ts uppercase">Farmer</dt>
            <dd className="mt-1.5 flex items-center gap-2">
              <AppAvatar
                name={farmer?.name ?? '?'}
                src={farmer?.avatar}
                size="sm"
                shape="rounded"
              />
              <span className="b2-b text-text">{farmer?.name ?? 'Unknown farmer'}</span>
              {f.offboarding && (
                <AppPill tone="error" caps>
                  Removed
                </AppPill>
              )}
            </dd>
          </div>
          <div>
            <dt className="f1-b tracking-wide text-ts uppercase">Reported by</dt>
            <dd className="b2-b mt-1.5 text-text">{f.buyer}</dd>
          </div>
          <div>
            <dt className="f1-b tracking-wide text-ts uppercase">Date</dt>
            <dd className="b2-r mt-1.5 text-ts">{f.reported}</dd>
          </div>
        </dl>

        <p className="b2-r rounded-btn-radius border border-cream-stroke bg-cream/60 px-4 py-3 text-text">
          {f.note}
        </p>

        {f.offboarding && (
          <p className="f1-r text-ts">
            Removed by <span className="b2-b text-text">{f.offboarding.by}</span> on{' '}
            {formatDate(f.offboarding.at)}: {f.offboarding.reason}
          </p>
        )}

        {f.outcome ? (
          <p className="f1-r text-ts">
            Outcome: <span className="b2-b text-text">{resolutionLabel(f.outcome)}</span>
            {f.outcome.refundKobo !== undefined && (
              <span className="num"> · {formatNaira(f.outcome.refundKobo)}</span>
            )}
          </p>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <AppButton size="sm" startIcon={<CircleCheck />} onClick={onResolve}>
              Mark resolved
            </AppButton>
            {farmer?.phone && (
              <AppButton
                variant="secondary"
                size="sm"
                startIcon={<MessageCircle />}
                href={whatsappHref(farmer.phone, f)}
                target="_blank"
                aria-label={`Contact ${farmer.name} on WhatsApp`}
              >
                Contact farmer
              </AppButton>
            )}
            <AppButton variant="secondary" size="sm" startIcon={<Banknote />} onClick={onRefund}>
              Issue refund
            </AppButton>
            {!f.offboarding && (
              <AppButton
                variant="outline"
                size="sm"
                startIcon={<CircleX />}
                onClick={onOffboard}
                className="border-error/30 bg-error-light text-error hover:bg-error/15 hover:text-error sm:ml-auto"
              >
                Remove farmer
              </AppButton>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
