import type { WaitlistEntry } from '@/lib/api/admin.api';
import {
  BUSINESS_TYPES,
  BUY_FREQUENCIES,
  CONTACT_ROLES,
  FARM_PRODUCE,
  HEARD_FROM,
  HOUSEHOLD_SIZES,
  PRODUCE,
  TRUCK_ACCESS,
  labelOf,
  spendLabel,
} from './options';

/** A waitlist entry's answers as the Ops console shows them: labels, not saved keys. */
export function answers(e: WaitlistEntry) {
  const list = (keys: string[] | undefined, options: typeof PRODUCE | typeof FARM_PRODUCE) =>
    keys?.length ? keys.map((k) => labelOf(options, k)).join(', ') : undefined;
  return {
    heardFrom: labelOf(HEARD_FROM, e.heardFrom),
    businessType: labelOf(BUSINESS_TYPES, e.businessType),
    contactRole: labelOf(CONTACT_ROLES, e.contactRole),
    branches: e.branches,
    buyFrequency: labelOf(BUY_FREQUENCIES, e.buyFrequency),
    spend: e.spendBand ? spendLabel(e.spendBand, e.spendPeriod) : undefined,
    buysMost: list(e.buysMost, PRODUCE),
    householdSize: labelOf(HOUSEHOLD_SIZES, e.householdSize),
    farmName: e.farmName,
    farmState: e.farmState,
    grows: list(e.grows, FARM_PRODUCE),
    weeklyHarvest: e.weeklyHarvest,
    truckAccess: labelOf(TRUCK_ACCESS, e.truckAccess),
  };
}

/** One line for the "All" view, e.g. "Restaurant · 3 branches · ₦300,000 to ₦1m a week" */
export function summary(e: WaitlistEntry) {
  const a = answers(e);
  const parts =
    e.role === 'business'
      ? [
          a.businessType,
          a.branches && `${a.branches} ${a.branches === 1 ? 'branch' : 'branches'}`,
          a.spend,
        ]
      : e.role === 'household'
        ? [a.householdSize, a.spend]
        : [
            a.farmState,
            a.grows,
            a.truckAccess && `Truck to the gate: ${a.truckAccess.toLowerCase()}`,
          ];
  return parts.filter(Boolean).join(' · ') || undefined;
}
