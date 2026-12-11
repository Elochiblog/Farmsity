'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ArrowRight, Inbox, MessageCircle, PackageCheck, Sprout } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppEmptyState from '@/components/AppEmptyState';
import AppNote from '@/components/AppNote';
import AppPagination from '@/components/AppPagination';
import AppPill from '@/components/AppPill';
import AppSegmentedControl from '@/components/AppSegmentedControl';
import { useToast } from '@/components/ToastProvider';
import { mockLatency } from '@/lib/api/mockLatency';
import { PAGE_SIZES } from '@/lib/constants';
import { farmerOrderHistory, productById } from '@/lib/data/mock.data';
import type { FarmerWeek } from '@/lib/delivery/schedule';
import { buyerLabel } from '@/lib/farmer/money';
import { useFarmerOrders, useFarmerRequests } from '@/lib/farmer/useFarmerOrders';
import { usePagedList } from '@/lib/hooks/usePagedList';
import { formatNaira } from '@/lib/utils';
import FarmerPageHeader from '../../components/FarmerPageHeader';
import RequestRow from '../../components/RequestRow';
import OrderHistoryList from './OrderHistoryList';

export type OrdersTab = 'new' | 'accepted' | 'completed';

/** Orders: New requests (Review) · Accepted (for the next drop-off) · Completed. Tab is in the URL. */
export default function FarmerOrdersView({ tab, week }: { tab: OrdersTab; week: FarmerWeek }) {
  const router = useRouter();
  const { fresh, accepted } = useFarmerRequests();
  const markReady = useFarmerOrders((s) => s.markReady);
  const { showSuccess } = useToast();
  const [busy, setBusy] = useState<string | null>(null);
  const earned = farmerOrderHistory.reduce(
    (sum, o) =>
      sum + (productById(o.productId)?.priceKobo ?? 0) * o.quantity - (o.issue?.refundKobo ?? 0),
    0,
  );
  const history = usePagedList(farmerOrderHistory, PAGE_SIZES.farmerHistory);
  const list = tab === 'new' ? fresh : accepted;

  const onPacked = async (id: string) => {
    setBusy(id);
    // TODO(Phase 4): POST /farmer/requests/:id/ready
    await mockLatency();
    markReady(id);
    setBusy(null);
    showSuccess('Marked packed', `Bring it to your cluster point by ${week.dropOff.time}.`);
  };

  return (
    <div className="space-y-6">
      <FarmerPageHeader
        title="Orders"
        subtitle={`Requests for ${week.delivery.long} · reply by ${week.replyBy.relative}`}
      />

      <AppSegmentedControl<OrdersTab>
        fullWidth
        ariaLabel="Order status"
        value={tab}
        onChange={(t) =>
          router.replace(t === 'new' ? '/farmer/orders' : `/farmer/orders?tab=${t}`, {
            scroll: false,
          })
        }
        options={[
          { value: 'new', label: `New (${fresh.length})` },
          { value: 'accepted', label: `Accepted (${accepted.length})` },
          { value: 'completed', label: 'Completed' },
        ]}
        className="sm:max-w-xl"
      />

      {tab === 'completed' ? (
        <section aria-label="Completed orders" className="space-y-3">
          <p className="b2-r text-ts">
            <span className="num font-bold text-text">{formatNaira(earned)}</span> earned from{' '}
            <span className="num">{farmerOrderHistory.length}</span> recent orders.
          </p>
          <OrderHistoryList orders={history.items} />
          <AppPagination
            page={history.page}
            pageCount={history.pageCount}
            hrefFor={history.hrefFor}
            className="pt-1"
          />
        </section>
      ) : list.length === 0 ? (
        <div className="rounded-card border bg-surface">
          {tab === 'new' ? (
            <AppEmptyState
              icon={Inbox}
              title="No new requests right now"
              description="We'll text you and send a WhatsApp message the moment a kitchen orders your produce."
            />
          ) : (
            <AppEmptyState
              icon={Sprout}
              title="Nothing accepted yet"
              description="Requests you accept appear here with their drop-off time."
            />
          )}
        </div>
      ) : (
        <ul
          aria-label={tab === 'new' ? 'New requests' : 'Accepted orders'}
          className="divide-y overflow-hidden rounded-card border bg-surface"
        >
          {list.map((r) => (
            <li key={r.id}>
              <RequestRow
                request={r}
                weekday={week.delivery.weekday}
                action={
                  tab === 'new' ? undefined : (
                    <div className="flex items-center gap-2">
                      {r.stage === 'ready' ? (
                        <AppPill tone="success" caps icon={<PackageCheck aria-hidden />}>
                          Packed
                        </AppPill>
                      ) : (
                        <AppButton
                          variant="secondary"
                          size="sm"
                          loading={busy === r.id}
                          startIcon={<PackageCheck />}
                          onClick={() => onPacked(r.id)}
                          aria-label={`Mark the order for ${buyerLabel(r)} packed`}
                        >
                          Mark packed
                        </AppButton>
                      )}
                      <AppButton
                        variant="ghost"
                        size="icon-sm"
                        href={`/farmer/orders/${r.id}`}
                        aria-label={`View the order for ${buyerLabel(r)}`}
                      >
                        <ArrowRight />
                      </AppButton>
                    </div>
                  )
                }
              />
            </li>
          ))}
        </ul>
      )}

      {tab !== 'completed' && (
        <AppNote icon={MessageCircle} tone="cream">
          Drop off at your cluster point on {week.dropOff.weekday} by {week.dropOff.time}. We send
          the same alerts by SMS and WhatsApp.
        </AppNote>
      )}
    </div>
  );
}
