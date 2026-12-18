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

export const adminApi = {
  /** Everyone with an account (deleted ones excluded), newest first. */
  users: () => api<{ users: AdminUser[] }>('/admin/users'),
};
