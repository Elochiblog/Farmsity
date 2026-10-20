'use client';

import { useState } from 'react';
import { Plus, RefreshCw } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppEmptyState from '@/components/AppEmptyState';
import AppModal from '@/components/AppModal';
import AppPageHeader from '@/components/AppPageHeader';
import { useToast } from '@/components/ToastProvider';
import { Skeleton } from '@/components/ui/skeleton';
import { usePlan } from '@/lib/business/usePlan';
import { useStandingOrders, useUserStandingOrders } from '@/lib/business/useStandingOrders';
import { productById } from '@/lib/data/mock.data';
import type { BusinessPlanId } from '@/types/auth.types';
import type { OrderLine } from '@/types/order.types';
import StandingOrderCard from './StandingOrderCard';
import StandingOrderForm from './StandingOrderForm';

const subtotalOf = (lines: OrderLine[]) =>
  lines.reduce((sum, l) => sum + (productById(l.productId)?.priceKobo ?? 0) * l.quantity, 0);

/** Standing Orders page: list, inline create/edit form, delete confirmation. */
export default function StandingOrdersManager({
  userId,
  fallbackPlan,
}: {
  userId: string;
  fallbackPlan: BusinessPlanId;
}) {
  const plan = usePlan(userId, fallbackPlan);
  const orders = useUserStandingOrders(userId);
  const save = useStandingOrders((s) => s.save);
  const remove = useStandingOrders((s) => s.remove);
  const { showSuccess } = useToast();
  /** 'new', an order id being edited, or null */
  const [editing, setEditing] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);
  const toDelete = orders?.find((o) => o.id === deleting);
  const perDelivery = (lines: OrderLine[]) =>
    Math.round(subtotalOf(lines) * (1 - plan.bulkDiscount));

  return (
    <div className="space-y-6">
      <AppPageHeader
        title="Standing Orders"
        badge={
          <p className="b2-r text-ts">
            Set recurring deliveries so you never run out of stock before an event.
          </p>
        }
        actions={
          editing !== 'new' && (
            <AppButton startIcon={<Plus />} onClick={() => setEditing('new')}>
              New Standing Order
            </AppButton>
          )
        }
      />

      {editing === 'new' && (
        <StandingOrderForm
          discount={plan.bulkDiscount}
          onCancel={() => setEditing(null)}
          onSave={(values) => {
            save(userId, values);
            setEditing(null);
            showSuccess('Standing order created', `${values.name} · first delivery is scheduled.`);
          }}
        />
      )}

      {!orders ? (
        <div className="space-y-4" aria-busy aria-label="Loading">
          <Skeleton className="h-36 w-full rounded-card" />
          <Skeleton className="h-36 w-full rounded-card" />
        </div>
      ) : orders.length === 0 && editing !== 'new' ? (
        <AppEmptyState
          icon={RefreshCw}
          title="No standing orders yet"
          description="Set up a recurring delivery once and we'll bring it on the same days every week."
          action={
            <AppButton startIcon={<Plus />} onClick={() => setEditing('new')}>
              New Standing Order
            </AppButton>
          }
        />
      ) : (
        <ul className="space-y-4">
          {orders.map((o) => (
            <li key={o.id}>
              {editing === o.id ? (
                <StandingOrderForm
                  initial={o}
                  discount={plan.bulkDiscount}
                  onCancel={() => setEditing(null)}
                  onSave={(values) => {
                    save(userId, values, o.id);
                    setEditing(null);
                    showSuccess('Standing order updated', values.name);
                  }}
                />
              ) : (
                <StandingOrderCard
                  order={o}
                  perDeliveryKobo={perDelivery(o.lines)}
                  deliveryWindow={plan.earliestWindow}
                  onEdit={() => setEditing(o.id)}
                  onDelete={() => setDeleting(o.id)}
                />
              )}
            </li>
          ))}
        </ul>
      )}

      <AppModal
        open={!!toDelete}
        onOpenChange={(open) => !open && setDeleting(null)}
        title="Delete standing order?"
        description={
          toDelete
            ? `"${toDelete.name}" will stop. Deliveries already on the way aren't affected.`
            : undefined
        }
        footer={
          <div className="flex w-full flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <AppButton variant="outline" onClick={() => setDeleting(null)}>
              Keep it
            </AppButton>
            <AppButton
              variant="danger"
              onClick={() => {
                if (!toDelete) return;
                remove(userId, toDelete.id);
                setDeleting(null);
                showSuccess('Standing order deleted', toDelete.name);
              }}
            >
              Delete
            </AppButton>
          </div>
        }
      />
    </div>
  );
}
