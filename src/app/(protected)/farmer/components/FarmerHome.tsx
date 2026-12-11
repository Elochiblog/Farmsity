'use client';

import AppSkeleton from '@/components/AppSkeleton';
import type { FarmerWeek } from '@/lib/delivery/schedule';
import { useFarmerVerifiedState } from '@/lib/farmer/useFarmerVerified';
import { useProfileEdit } from '@/lib/profile/useProfileEdits';
import FarmerToday from './FarmerToday';
import FarmerVerification from './FarmerVerification';

export interface FarmerHomeProps {
  userId: string;
  /** Demo farmer values, until the farmer's own profile has loaded */
  farmer: { name: string; verified: boolean; location: string };
  week: FarmerWeek;
  greeting: string;
  clusterPoint: string;
}

/** "Mama Toyin Adeyemi" → "Mama Toyin" (titles like Mama / Baba stay with the first name). */
const shortName = (name: string) => name.split(' ').slice(0, -1).join(' ') || name;

/** Picks the verification tracker or Today once the browser stores have loaded. */
export default function FarmerHome({ userId, farmer, ...rest }: FarmerHomeProps) {
  const verified = useFarmerVerifiedState(userId, farmer.verified);
  const edit = useProfileEdit(userId);
  const name = edit?.firstName ?? shortName(farmer.name);

  if (verified === undefined) {
    return (
      <div className="space-y-6" aria-busy="true" aria-label="Loading">
        <AppSkeleton className="h-12 w-2/3 max-w-md" />
        <AppSkeleton className="h-40 w-full rounded-card" />
        <AppSkeleton className="h-40 w-full rounded-card" />
      </div>
    );
  }
  return verified ? (
    <FarmerToday userId={userId} name={name} {...rest} />
  ) : (
    <FarmerVerification userId={userId} name={name} location={edit?.location || farmer.location} />
  );
}
