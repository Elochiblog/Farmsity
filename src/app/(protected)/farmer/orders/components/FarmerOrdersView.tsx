'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { CircleCheck, Inbox, MessageCircle, Sprout } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppEmptyState from '@/components/AppEmptyState';
import AppModal from '@/components/AppModal';
import AppPageHeader from '@/components/AppPageHeader';
import AppPagination from '@/components/AppPagination';
import AppRadioChips from '@/components/AppRadioChips';
import AppSegmentedControl from '@/components/AppSegmentedControl';
import { useToast } from '@/components/ToastProvider';
import { PAGE_SIZES } from '@/lib/constants';
import {
  type FarmerIncomingOrder,
  farmerIncomingOrders,
  farmerOrderHistory,
  productById,
} from '@/lib/data/mock.data';
import { DECLINE_REASONS, stageOf, useFarmerOrders } from '@/lib/farmer/useFarmerOrders';
import { usePagedList } from '@/lib/hooks/usePagedList';
import { formatNaira } from '@/lib/utils';
import IncomingOrderCard from '../../components/IncomingOrderCard';
import { titleOf, useOrderActions } from '../../components/useOrderActions';
import OrderHistoryList from './OrderHistoryList';

export type OrdersTab = 'new' | 'harvest' | 'completed';

/** My Orders: New (accept / decline) · To harvest (mark ready) · Completed (history). Tab is in the URL. */
export default function FarmerOrdersView({ tab }: { tab: OrdersTab }) {
  const router = useRouter();
  const [declining, setDeclining] = useState<FarmerIncomingOrder | null>(null);
  const { status, cardFor } = useOrderActions(setDeclining);

  const fresh = farmerIncomingOrders.filter((o) => stageOf(o, status) === 'new');
  const toHarvest = farmerIncomingOrders.filter((o) =>
    ['accepted', 'ready'].includes(stageOf(o, status)),
  );
  const earned = farmerOrderHistory.reduce(
    (sum, o) =>
      sum + (productById(o.productId)?.priceKobo ?? 0) * o.quantity - (o.issue?.refundKobo ?? 0),
    0,
  );
  const list = tab === 'new' ? fresh : toHarvest;
  const history = usePagedList(farmerOrderHistory, PAGE_SIZES.farmerHistory);

  return (
    <div className="space-y-6">
      <AppPageHeader
        title="My Orders"
        badge={
          <p className="b2-r flex items-start gap-1.5 text-ts">
            <MessageCircle className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
            Accept new orders by 8pm the day before. We send the same alerts on WhatsApp.
          </p>
        }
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
          { value: 'harvest', label: `To harvest (${toHarvest.length})` },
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
              title="No new orders right now"
              description="We'll alert you on WhatsApp the moment a buyer orders your produce."
            />
          ) : (
            <AppEmptyState
              icon={Sprout}
              title="Nothing to harvest"
              description="Orders you accept appear here with their harvest time."
            />
          )}
        </div>
      ) : (
        <ul className="space-y-3" aria-label={tab === 'new' ? 'New orders' : 'Orders to harvest'}>
          {list.map((o) => {
            const { key, ...card } = cardFor(o);
            return (
              <li key={key}>
                <IncomingOrderCard {...card} />
              </li>
            );
          })}
        </ul>
      )}

      <DeclineDialog order={declining} onClose={() => setDeclining(null)} />
    </div>
  );
}

function DeclineDialog({
  order,
  onClose,
}: {
  order: FarmerIncomingOrder | null;
  onClose: () => void;
}) {
  const decline = useFarmerOrders((s) => s.decline);
  const { showSuccess } = useToast();
  const [reason, setReason] = useState<(typeof DECLINE_REASONS)[number]>();
  const close = () => {
    setReason(undefined);
    onClose();
  };

  return (
    <AppModal
      open={!!order}
      onOpenChange={(o) => !o && close()}
      title="Decline this order?"
      description={
        order
          ? `${titleOf(order)} for ${order.buyer}. We'll offer it to another verified farmer.`
          : undefined
      }
      footer={
        <>
          <AppButton variant="outline" onClick={close}>
            Keep order
          </AppButton>
          <AppButton
            variant="danger"
            disabled={!reason}
            onClick={() => {
              if (!order || !reason) return;
              // TODO(Phase 4): POST /farmer/orders/:id/decline { reason }
              decline(order.id);
              showSuccess(
                'Order declined',
                "Thanks for letting us know early. We've passed it on.",
              );
              close();
            }}
          >
            Decline order
          </AppButton>
        </>
      }
    >
      <div className="space-y-2">
        <p className="b2-b text-text">Why are you declining?</p>
        <AppRadioChips
          ariaLabel="Reason"
          options={DECLINE_REASONS}
          value={reason}
          onChange={setReason}
        />
        <p className="f1-r flex items-start gap-1.5 pt-1 text-ts">
          <CircleCheck className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden />
          Declining sometimes is fine. It doesn&apos;t affect your rating.
        </p>
      </div>
    </AppModal>
  );
}
