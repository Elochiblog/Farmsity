export type Role = 'buyer' | 'farmer' | 'admin';

/** Buyer sub-type: one buyer app, business tools are layered on for "business". */
export type AccountType = 'household' | 'business';

/** Business subscription (details in lib/business/plans.ts) */
export type BusinessPlanId = 'starter' | 'growth' | 'premium';

export interface SessionUser {
  id: string;
  name: string;
  phone: string;
  role: Role;
  accountType?: AccountType; // only for role === "buyer"
  businessName?: string; // business accounts
  plan?: BusinessPlanId; // business accounts
  location?: string;
  avatarUrl?: string;
  email?: string;
  /** ISO date the account was created */
  memberSince?: string;
}

/** Which auth path the user is on — carried to /verify so the next step and toast fit. */
export type AuthFlow = 'signin' | 'signup' | 'reset';
