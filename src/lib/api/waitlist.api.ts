import type { WaitlistRole } from '@/lib/validations/waitlist.schema';
import { api } from './client';

/* Pre-launch waitlist (farmsity-api /v1/waitlist). Public: no account needed. */

export interface JoinWaitlistBody {
  firstName: string;
  email: string;
  role: WaitlistRole;
  /** Buyers: their Lagos area. Farmers: town or local government area */
  area: string;
  businessName?: string;
  phone?: string;
  whatsappOptIn?: boolean;
  /** Option keys from lib/waitlist/options.ts. Only the questions asked of their audience are sent */
  heardFrom?: string;
  businessType?: string;
  contactRole?: string;
  branches?: number;
  buyFrequency?: string;
  spendPeriod?: string;
  spendBand?: string;
  buysMost?: string[];
  householdSize?: string;
  farmName?: string;
  farmState?: string;
  grows?: string[];
  weeklyHarvest?: string;
  truckAccess?: string;
  /** A friend's referral code (?ref=) */
  ref?: string;
  /** The page's utm_* parameters, for campaign reporting */
  utm?: { source?: string; medium?: string; campaign?: string };
}

export interface JoinWaitlistResult {
  /** True when the email was already on the list: nothing changed and no code is returned */
  alreadyJoined: boolean;
  /** New sign-ups: their share code for /waitlist?ref=<code> */
  referralCode?: string;
}

export const waitlistApi = {
  /**
   * Wakes the API while the visitor fills in the form: on Render's free plan it sleeps when idle and
   * can take up to a minute to start. Failures don't matter here; joining reports its own errors.
   */
  wake: () => api('/health').catch(() => undefined),
  join: (body: JoinWaitlistBody) =>
    api<JoinWaitlistResult>('/waitlist', { method: 'POST', json: body }),
};
