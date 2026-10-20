'use client';

import { Clock } from 'lucide-react';
import AppPill from '@/components/AppPill';
import AppVerifiedPill from '@/components/AppVerifiedPill';
import { useFarmerVerified } from '@/lib/farmer/useFarmerVerified';

/** "Farmsity Verified", or "Verification pending" for farmers awaiting their field visit. */
export default function FarmerVerifiedPill({
  userId,
  fallback,
  overlay,
}: {
  userId: string;
  fallback: boolean;
  overlay?: boolean;
}) {
  const verified = useFarmerVerified(userId, fallback);
  return verified ? (
    <AppVerifiedPill overlay={overlay} className={overlay ? 'text-primary' : undefined} />
  ) : (
    <AppPill
      tone="warning"
      caps
      icon={<Clock aria-hidden />}
      className={overlay ? 'bg-white/90' : undefined}
    >
      Verification pending
    </AppPill>
  );
}
