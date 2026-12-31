'use client';

import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { CloudOff, History, Pencil, Sprout, Truck, Users } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppCard from '@/components/AppCard';
import AppEmptyState from '@/components/AppEmptyState';
import AppList from '@/components/AppList';
import AppModal from '@/components/AppModal';
import AppPill, { type AppPillTone } from '@/components/AppPill';
import AppSkeleton from '@/components/AppSkeleton';
import AppTable from '@/components/AppTable';
import { useToast } from '@/components/ToastProvider';
import { errorMessage } from '@/lib/api/client';
import { type Rate, type RateChange, type RateKey, pricingApi } from '@/lib/api/pricing.api';
import { DELIVERY_ZONES } from '@/lib/delivery/zones';
import { formatDate } from '@/lib/utils';
import ChangeRateDialog from './ChangeRateDialog';
import { longDate, rateLabel } from './rateFormat';

const GROUPS: { title: string; icon: typeof Users; keys: RateKey[]; note?: string }[] = [
  {
    title: 'Buyer fees',
    icon: Users,
    keys: ['serviceFeeBps', 'vatBps', 'bulkSurchargeKobo', 'bulkMinKg', 'homeMinBasketKobo'],
  },
  {
    title: 'Delivery by zone',
    icon: Truck,
    keys: ['zoneLekkiViFeeKobo', 'zoneIkejaFeeKobo'],
    note: 'Flat fee per delivery for kitchens and homes, plus the bulk charge.',
  },
  { title: 'Farmer fees', icon: Sprout, keys: ['commissionBps'] },
];

/** Window shown under each zone's fee */
const ZONE_HOURS: Partial<Record<RateKey, string>> = {
  zoneLekkiViFeeKobo: DELIVERY_ZONES.find((z) => z.name.startsWith('Lekki'))?.hours,
  zoneIkejaFeeKobo: DELIVERY_ZONES.find((z) => z.name === 'Ikeja')?.hours,
};

const STATUS: Record<RateChange['status'], { label: string; tone: AppPillTone }> = {
  applied: { label: 'In effect', tone: 'success' },
  scheduled: { label: 'Scheduled', tone: 'gold' },
  cancelled: { label: 'Cancelled', tone: 'neutral' },
};

const unitOf = (rates: Rate[], key: RateKey) => rates.find((r) => r.key === key)?.unit ?? 'kobo';

/**
 * Fees & pricing, editable: each rate with a Change button, farmer-rate changes waiting out their
 * notice (with Cancel), and the change log. Everything comes from GET /admin/pricing.
 */
export default function PricingBoard() {
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useToast();
  const query = useQuery({ queryKey: ['admin', 'pricing'], queryFn: pricingApi.admin });
  const [editing, setEditing] = useState<{ rate: Rate; at: number } | null>(null);
  const [cancelling, setCancelling] = useState<RateChange | null>(null);

  const cancel = useMutation({
    mutationFn: (id: string) => pricingApi.cancel(id),
    onSuccess: (c) => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'pricing'] });
      showSuccess('Change cancelled', `${c.label} stays as it is.`);
      setCancelling(null);
    },
    onError: (e) => showError("Couldn't cancel the change", errorMessage(e)),
  });

  if (query.isPending)
    return (
      <div className="grid gap-6 lg:grid-cols-2">
        <AppSkeleton className="h-72 rounded-card" />
        <AppSkeleton className="h-72 rounded-card" />
      </div>
    );
  if (query.isError)
    return (
      <AppEmptyState
        icon={CloudOff}
        title="Couldn't load the rates"
        description={errorMessage(query.error)}
        action={
          <AppButton variant="outline" onClick={() => query.refetch()}>
            Try again
          </AppButton>
        }
      />
    );

  const { rates, changes, farmerNoticeDays } = query.data;
  const byKey = (k: RateKey) => rates.find((r) => r.key === k)!;

  return (
    <div className="space-y-6 lg:space-y-8">
      <div className="grid items-start gap-6 lg:grid-cols-2">
        {GROUPS.map((g) => (
          <AppCard key={g.title} as="section" icon={g.icon} title={g.title}>
            <ul className="-my-2 divide-y">
              {g.keys.map((k) => {
                const r = byKey(k);
                return (
                  <li key={k} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3">
                    <div className="min-w-0 flex-1">
                      <p className="b2-m text-text">{r.label}</p>
                      {ZONE_HOURS[k] && <p className="f1-r text-ts">{ZONE_HOURS[k]}</p>}
                      {r.scheduled && (
                        <p className="f1-r mt-1 text-ts">
                          <AppPill tone="gold">Scheduled</AppPill>{' '}
                          {rateLabel(r.unit, r.scheduled.newValue)} from{' '}
                          {longDate(r.scheduled.effectiveFrom)} ·{' '}
                          <button
                            type="button"
                            onClick={() => setCancelling(r.scheduled!)}
                            className="cursor-pointer font-medium text-error hover:underline"
                          >
                            Cancel
                          </button>
                        </p>
                      )}
                    </div>
                    <p className="num b1-b text-text">{rateLabel(r.unit, r.value)}</p>
                    <AppButton
                      variant="outline"
                      size="sm"
                      startIcon={<Pencil />}
                      onClick={() => setEditing({ rate: r, at: Date.now() })}
                      disabled={!!r.scheduled}
                      aria-label={`Change ${r.label.toLowerCase()}`}
                    >
                      Change
                    </AppButton>
                  </li>
                );
              })}
              {g.title === 'Farmer fees' && (
                <>
                  <li className="flex items-center justify-between gap-4 py-3">
                    <p className="b2-m text-text">Farm-gate collection</p>
                    <p className="b2-r text-ts">Off until decided</p>
                  </li>
                  <li className="flex items-center justify-between gap-4 py-3">
                    <p className="b2-m text-text">Payout day</p>
                    <p className="b2-r text-ts">Not decided yet</p>
                  </li>
                </>
              )}
            </ul>
            {g.note && <p className="f1-r mt-4 text-ts">{g.note}</p>}
            {g.title === 'Farmer fees' && (
              <p className="f1-r mt-4 text-ts">
                Changes to farmer rates take effect after {farmerNoticeDays} days&apos; notice.
              </p>
            )}
          </AppCard>
        ))}
      </div>

      <AppCard as="section" icon={History} title="Change log">
        {changes.length === 0 ? (
          <p className="b2-r text-ts">
            No changes yet. Every rate is at its agreed starting value.
          </p>
        ) : (
          <AppTable
            caption="Change log"
            rows={changes}
            rowKey={(c) => c.id}
            stackBelow="lg"
            cards={
              <AppList>
                {changes.map((c) => (
                  <li key={c.id} className="space-y-1 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <p className="b2-b text-text">{c.label}</p>
                      <AppPill tone={STATUS[c.status].tone}>{STATUS[c.status].label}</AppPill>
                    </div>
                    <p className="b2-r text-text">
                      <span className="num">{rateLabel(unitOf(rates, c.key), c.oldValue)}</span> →{' '}
                      <span className="num">{rateLabel(unitOf(rates, c.key), c.newValue)}</span>
                    </p>
                    <p className="f1-r text-ts">
                      {c.changedBy?.name ?? 'Unknown'} · {formatDate(c.createdAt)} · takes effect{' '}
                      {longDate(c.effectiveFrom)}
                    </p>
                    <p className="f1-r text-ts">{c.reason}</p>
                  </li>
                ))}
              </AppList>
            }
            columns={[
              {
                header: 'When',
                className: 'whitespace-nowrap text-text',
                cell: (c) => formatDate(c.createdAt),
              },
              { header: 'Rate', className: 'b2-m text-text', cell: (c) => c.label },
              {
                header: 'Change',
                className: 'num whitespace-nowrap text-text',
                cell: (c) =>
                  `${rateLabel(unitOf(rates, c.key), c.oldValue)} → ${rateLabel(unitOf(rates, c.key), c.newValue)}`,
              },
              {
                header: 'Takes effect',
                className: 'whitespace-nowrap text-text',
                cell: (c) => longDate(c.effectiveFrom),
              },
              {
                header: 'By',
                className: 'text-text',
                cell: (c) => (
                  <>
                    {c.changedBy?.name ?? 'Unknown'}
                    {c.cancelledBy && (
                      <span className="f1-r block text-ts">Cancelled by {c.cancelledBy.name}</span>
                    )}
                  </>
                ),
              },
              { header: 'Reason', className: 'text-ts', cell: (c) => c.reason },
              {
                header: 'Status',
                cell: (c) => (
                  <AppPill tone={STATUS[c.status].tone}>{STATUS[c.status].label}</AppPill>
                ),
              },
            ]}
          />
        )}
      </AppCard>

      <ChangeRateDialog
        rate={editing?.rate ?? null}
        openedAt={editing?.at ?? 0}
        noticeDays={farmerNoticeDays}
        open={!!editing}
        onOpenChange={(o) => !o && setEditing(null)}
      />

      <AppModal
        open={!!cancelling}
        onOpenChange={(o) => !o && !cancel.isPending && setCancelling(null)}
        title="Cancel this scheduled change?"
        description={
          cancelling
            ? `${cancelling.label} stays at ${rateLabel(unitOf(rates, cancelling.key), cancelling.oldValue)}. To change it later, you schedule it again with a new ${farmerNoticeDays}-day notice.`
            : undefined
        }
        footer={
          <>
            <AppButton
              variant="outline"
              onClick={() => setCancelling(null)}
              disabled={cancel.isPending}
            >
              Keep it
            </AppButton>
            <AppButton
              variant="danger"
              loading={cancel.isPending}
              onClick={() => cancelling && cancel.mutate(cancelling.id)}
            >
              Cancel change
            </AppButton>
          </>
        }
      />
    </div>
  );
}
