import type { AccountType, Role } from '@/types/auth.types';
import { api } from './client';

/* Ops console endpoints (farmsity-api /v1/admin). Admin sessions only: anyone else gets 403. */

/** One account, as GET /admin/users returns it. */
export interface AdminUser {
  id: string;
  /** The person (for business accounts, the contact) */
  name: string;
  email: string;
  /** False until they open the link in the verification email. The account works either way. */
  emailVerified: boolean;
  phone: string;
  role: Role;
  /** Suspended accounts can't sign in */
  status: 'active' | 'suspended';
  accountType?: AccountType; // buyers only
  businessName?: string; // business buyers
  /** The user's area, or for farmers the farm's town and state */
  location?: string;
  /** Farmers: pending until the field visit + quality check are done */
  farmerStatus?: 'pending' | 'verified' | 'suspended' | 'offboarded';
  /** ISO time the account was created */
  joinedAt: string;
  lastLoginAt?: string;
}

/** One pre-launch waitlist sign-up, as GET /admin/waitlist returns it. */
export interface WaitlistEntry {
  id: string;
  firstName: string;
  email: string;
  role: 'household' | 'business' | 'farmer';
  area: string;
  businessName?: string;
  phone?: string;
  whatsappOptIn: boolean;
  /*
   * The qualifying questions: option keys from lib/waitlist/options.ts. Only the answers given are
   * present (entries from before the questions have none).
   */
  heardFrom?: string;
  businessType?: string;
  contactRole?: string;
  branches?: number;
  buyFrequency?: string;
  spendPeriod?: string;
  spendBand?: string;
  /** Empty or missing when not asked */
  buysMost?: string[];
  householdSize?: string;
  farmName?: string;
  farmState?: string;
  /** Empty or missing when not asked */
  grows?: string[];
  weeklyHarvest?: string;
  truckAccess?: string;
  referralCode: string;
  /** First name of the person whose link they joined through */
  referredBy?: string;
  /** How many people joined through their link */
  referrals: number;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  /** ISO time they joined */
  joinedAt: string;
}

export const adminApi = {
  /** Everyone with an account (deleted ones excluded), newest first. */
  users: () => api<{ users: AdminUser[] }>('/admin/users'),
  /** Everyone on the pre-launch waitlist, newest first. */
  waitlist: () => api<{ entries: WaitlistEntry[] }>('/admin/waitlist'),
};
