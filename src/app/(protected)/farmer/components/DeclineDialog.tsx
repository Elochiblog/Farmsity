'use client';

import { useState } from 'react';
import { CircleCheck } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppModal from '@/components/AppModal';
import AppRadioChips from '@/components/AppRadioChips';
import { useToast } from '@/components/ToastProvider';
import type { FarmerOrderRequest } from '@/lib/data/mock.data';
import { buyerLabel } from '@/lib/farmer/money';
import { DECLINE_REASONS, useFarmerOrders } from '@/lib/farmer/useFarmerOrders';
import { requestTitle } from './RequestRow';

/** "I can't supply this": asks why (helps plan the farmer's next requests), then declines. */
export default function DeclineDialog({
  request,
  onClose,
}: {
  request: FarmerOrderRequest | null;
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
      open={!!request}
      onOpenChange={(o) => !o && close()}
      title="Can't supply this order?"
      description={
        request
          ? `${requestTitle(request)} for a ${buyerLabel(request).toLowerCase()}. We'll offer it to another verified farmer.`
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
              if (!request || !reason) return;
              // TODO(Phase 4): POST /farmer/requests/:id/decline { reason }
              decline(request.id);
              showSuccess('Order declined', "Thanks for letting us know. We've passed it on.");
              close();
            }}
          >
            Decline order
          </AppButton>
        </>
      }
    >
      <div className="space-y-2">
        <p className="b2-b text-text">Why can&apos;t you supply it?</p>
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
