'use client';

import { useState } from 'react';
import AppButton from '@/components/AppButton';
import AppModal from '@/components/AppModal';
import AppTextarea from '@/components/AppTextarea';
import { useToast } from '@/components/ToastProvider';
import { mockLatency } from '@/lib/api/mockLatency';
import { siteConfig } from '@/lib/config/site.config';
import { useQualityFlags } from '@/lib/admin/useQualityFlags';
import type { Farmer } from '@/types/catalogue.types';

/** Destructive confirm: removes the farmer's badge and listings. Needs a reason for the audit trail. */
export default function OffboardFarmerDialog({
  farmer,
  open,
  onOpenChange,
}: {
  /** Kept while the dialog animates closed */
  farmer: Farmer | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const offboard = useQualityFlags((s) => s.offboard);
  const { showSuccess } = useToast();
  const [reason, setReason] = useState('');
  const [error, setError] = useState<string>();
  const [saving, setSaving] = useState(false);

  const close = () => {
    onOpenChange(false);
    setReason('');
    setError(undefined);
  };

  const submit = async () => {
    if (!farmer) return;
    if (reason.trim().length < 10) {
      setError('Add a short reason (at least 10 characters) for the record.');
      return;
    }
    setSaving(true);
    // TODO(Phase 4): POST /admin/farmers/:id/offboard { reason }
    await mockLatency();
    offboard(farmer.id);
    setSaving(false);
    showSuccess(`${farmer.name} offboarded`, 'Their listings are hidden and payouts are paused.');
    close();
  };

  return (
    <AppModal
      open={open && !!farmer}
      onOpenChange={(o) => (o ? onOpenChange(true) : !saving && close())}
      title={farmer ? `Offboard ${farmer.name}?` : 'Offboard farmer?'}
      description={`This removes their ${siteConfig.verifiedLabel} badge, hides their produce from buyers and pauses payouts. Open flags stay open until you resolve them.`}
      footer={
        <>
          <AppButton variant="outline" onClick={close} disabled={saving}>
            Cancel
          </AppButton>
          <AppButton variant="danger" onClick={submit} loading={saving}>
            Offboard farmer
          </AppButton>
        </>
      }
    >
      <AppTextarea
        label="Reason"
        value={reason}
        onChange={(e) => {
          setReason(e.target.value);
          setError(undefined);
        }}
        placeholder="e.g. Third quality flag this month after a warning on 2 Jul"
        maxLength={300}
        rows={3}
        error={error}
      />
    </AppModal>
  );
}
