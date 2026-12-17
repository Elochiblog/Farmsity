export type Role = 'buyer' | 'farmer' | 'admin';

/** Buyer sub-type: one buyer app, business tools are layered on for "business". */
export type AccountType = 'household' | 'business';

/** Business subscription (details in lib/business/plans.ts) */
export type BusinessPlanId = 'starter' | 'growth' | 'premium';

/** The signed-in user, as the API's GET /auth/me returns it. */
export interface SessionUser {
  id: string;
  name: string;
  firstName: string;
  lastName: string;
  /** Sign-in identifier (lower-case) */
  email: string;
  /** False until the user opens the link in the verification email */
  emailVerified: boolean;
  /** Contact number (+234…) for deliveries and order updates, not used to sign in */
  phone: string;
  role: Role;
  accountType?: AccountType; // only for role === "buyer"
  businessName?: string; // business accounts
  businessType?: string; // business accounts: Restaurant, Hotel, Caterer…
  plan?: BusinessPlanId; // business accounts
  location?: string;
  avatarUrl?: string;
  /** ISO date the account was created */
  memberSince?: string;
  /** False only for accounts Ops created that haven't chosen a password yet */
  hasPassword: boolean;
  /** Farmers: false until the field visit + quality check are done */
  verified?: boolean;
}
