'use client';

import { useState } from 'react';
import { Bell, CircleCheck, PackageCheck } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppPill from '@/components/AppPill';
import { useToast } from '@/components/ToastProvider';
import { mockLatency } from '@/lib/api/mockLatency';
import { type FarmerIncomingOrder, productById } from '@/lib/data/mock.data';
import { stageOf, useFarmerOrders, useFarmerOrderStatus } from '@/lib/farmer/useFarmerOrders';
import { formatNaira, formatQuantity } from '@/lib/utils';
import type { IncomingOrderCardProps } from './IncomingOrderCard';

export const titleOf = (o: Pick<FarmerIncomingOrder, 'productId' | 'quantity'>) => {
  const p = productById(o.productId);
  return p ? `${p.name} — ${formatQuantity(o.quantity, p.unit)}` : `${o.quantity} items`;
};

export const earningsOf = (o: Pick<FarmerIncomingOrder, 'productId' | 'quantity'>) =>
  (productById(o.productId)?.priceKobo ?? 0) * o.quantity;

/**
 * Card props + buttons for an incoming order at its current stage — so the dashboard and My Orders
 * behave the same. `onDecline` opens the decline dialog (My Orders only).
 */
export function useOrderActions(onDecline?: (order: FarmerIncomingOrder) => void) {
  const status = useFarmerOrderStatus();
  const accept = useFarmerOrders((s) => s.accept);
  const markReady = useFarmerOrders((s) => s.markReady);
  const { showSuccess } = useToast();
  const [busy, setBusy] = useState<string | null>(null);

  const run = async (id: string, fn: () => void) => {
    setBusy(id);
    // TODO(Phase 4): POST /farmer/orders/:id/{accept|ready}
    await mockLatency();
    fn();
    setBusy(null);
  };

  const cardFor = (o: FarmerIncomingOrder): IncomingOrderCardProps & { key: string } => {
    const stage = stageOf(o, status);
    const title = titleOf(o);
    const base = { key: o.id, id: o.id, title, buyer: o.buyer, due: o.due };

    if (stage === 'new') {
      return {
        ...base,
        icon: Bell,
        highlight: true,
        badge: (
          <AppPill tone="secondary" caps>
            New
          </AppPill>
        ),
        meta: `You earn ${formatNaira(earningsOf(o))} · harvest by ${o.harvestBy}`,
        actions: (
          <>
            {onDecline && (
              <AppButton
                variant="outline"
                size="sm"
                onClick={() => onDecline(o)}
                disabled={busy === o.id}
                aria-label={`Decline ${title} for ${o.buyer}`}
              >
                Decline
              </AppButton>
            )}
            <AppButton
              size="sm"
              startIcon={<CircleCheck />}
              loading={busy === o.id}
              aria-label={`Accept ${title} for ${o.buyer}`}
              onClick={() =>
                run(o.id, () => {
                  accept(o.id);
                  showSuccess(
                    'Order accepted',
                    `Harvest by ${o.harvestBy}. The rider collects soon after.`,
                  );
                })
              }
            >
              Accept
            </AppButton>
          </>
        ),
      };
    }

    if (stage === 'ready') {
      return {
        ...base,
        icon: PackageCheck,
        badge: (
          <AppPill tone="success" caps>
            Ready for pickup
          </AppPill>
        ),
        meta: 'Packed and waiting for the rider',
      };
    }

    // accepted → still to harvest
    return {
      ...base,
      icon: CircleCheck,
      meta: `Harvest by ${o.harvestBy}`,
      actions: (
        <AppButton
          variant="secondary"
          size="sm"
          startIcon={<PackageCheck />}
          loading={busy === o.id}
          aria-label={`Mark ${title} for ${o.buyer} ready for pickup`}
          onClick={() =>
            run(o.id, () => {
              markReady(o.id);
              showSuccess('Marked ready', "We've told the rider it's packed and waiting.");
            })
          }
        >
          Mark ready
        </AppButton>
      ),
    };
  };

  return { status, cardFor };
}
