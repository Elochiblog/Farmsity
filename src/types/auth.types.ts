export type Role = 'buyer' | 'farmer' | 'admin';

/** Buyer sub-type: one buyer app, vendor tools are layered on for "vendor". */
export type AccountType = 'household' | 'vendor';

export interface SessionUser {
  id: string;
  name: string;
  phone: string;
  role: Role;
  accountType?: AccountType; // only for role === "buyer"
  businessName?: string; // vendor accounts
  location?: string;
  avatarUrl?: string;
}
