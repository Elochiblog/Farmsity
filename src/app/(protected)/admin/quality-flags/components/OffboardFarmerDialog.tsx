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

/**
 * Destructive confirm: hides the farm and its produce. Needs a reason, and records who removed it
 * and when, shown on the flag afterwards.
 */
export default function OffboardFarmerDialog({
  farmer,
  open,
  onOpenChange,
  adminName,
}: {
  /** The signed-in Ops user, kept with the record */
  adminName: string;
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
    offboard(farmer.id, adminName, reason.trim());
    setSaving(false);
    showSuccess(`${farmer.name} removed`, 'Their listings are hidden and payouts are paused.');
    close();
  };

  return (
    <AppModal
      open={open && !!farmer}
      onOpenChange={(o) => (o ? onOpenChange(true) : !saving && close())}
      title={farmer ? `Remove ${farmer.name}?` : 'Remove this farmer?'}
      description={`This takes the farm off ${siteConfig.name}, hides its produce from buyers and pauses payouts. Your name, the time and the reason are recorded. Open flags stay open until you resolve them.`}
      footer={
        <>
          <AppButton variant="outline" onClick={close} disabled={saving}>
            Cancel
          </AppButton>
          <AppButton variant="danger" onClick={submit} loading={saving}>
            Remove farmer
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
