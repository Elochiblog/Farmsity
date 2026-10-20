'use client';

import { useState } from 'react';
import AppButton from '@/components/AppButton';
import AppModal from '@/components/AppModal';
import AppPlanPicker from '@/components/AppPlanPicker';
import { useToast } from '@/components/ToastProvider';
import { planById, planLabel } from '@/lib/business/plans';
import { useProfileEdits } from '@/lib/profile/useProfileEdits';
import { formatNaira } from '@/lib/utils';
import type { BusinessPlanId } from '@/types/auth.types';

/** Plan cards in a dialog; confirming saves the new plan. */
export default function ChangePlanDialog({
  open,
  onOpenChange,
  userId,
  current,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  userId: string;
  current: BusinessPlanId;
}) {
  const saveEdit = useProfileEdits((s) => s.saveEdit);
  const { showSuccess } = useToast();
  const [picked, setPicked] = useState<BusinessPlanId | null>(null);
  const selected = picked ?? current;
  const plan = planById(selected);
  const close = () => {
    setPicked(null);
    onOpenChange(false);
  };

  return (
    <AppModal
      open={open}
      onOpenChange={(o) => (o ? onOpenChange(true) : close())}
      title="Change plan"
      description="Changes apply from your next billing cycle. First 3 orders are free on any plan."
      className="max-h-[90dvh] overflow-y-auto sm:max-w-xl"
      footer={
        <div className="flex w-full flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <AppButton variant="outline" onClick={close}>
            Cancel
          </AppButton>
          <AppButton
            disabled={selected === current}
            onClick={() => {
              // TODO(Phase 5): PATCH /billing/subscription
              saveEdit(userId, { plan: selected });
              showSuccess('Plan updated', `You're now on the ${planLabel(selected)}.`);
              close();
            }}
          >
            {selected === current
              ? 'Current plan'
              : `Switch to ${plan.name}${plan.priceKobo ? ` · ${formatNaira(plan.priceKobo)}/mo` : ''}`}
          </AppButton>
        </div>
      }
    >
      <AppPlanPicker value={selected} onChange={setPicked} current={current} />
    </AppModal>
  );
}
