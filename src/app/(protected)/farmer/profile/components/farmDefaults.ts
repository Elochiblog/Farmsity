import { YEARS_FARMING } from '@/lib/constants';
import type { ProfileEdit } from '@/lib/profile/useProfileEdits';
import type { Farmer } from '@/types/catalogue.types';

const yearsBucket = (years: number) =>
  years < 2
    ? YEARS_FARMING[0]
    : years <= 5
      ? YEARS_FARMING[1]
      : years <= 10
        ? YEARS_FARMING[2]
        : YEARS_FARMING[3];

/** DEMO: farm details for the mock farmer until the farmer has saved their own. */
export function farmFallback(farmer: Farmer): NonNullable<ProfileEdit['farm']> {
  const surname = farmer.name.split(' ').at(-1);
  return {
    farmName: `${surname} Farm`,
    farmSize: '2 hectares',
    produce: farmer.produce ?? farmer.specialties,
    yearsFarming: yearsBucket(farmer.yearsFarming),
  };
}

/** DEMO payout account for the mock farmer. */
export const PAYOUT_FALLBACK: NonNullable<ProfileEdit['payout']> = {
  bank: 'First Bank of Nigeria',
  last4: '4821',
  accountName: 'Toyin Adeyemi',
  verified: true,
};
