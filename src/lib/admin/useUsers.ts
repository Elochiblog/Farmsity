'use client';

import { useQuery } from '@tanstack/react-query';
import { useQualityFlags } from '@/lib/admin/useQualityFlags';
import { type AdminUser, adminApi } from '@/lib/api/admin.api';
import { ApiError } from '@/lib/api/client';
import { platformUsers } from '@/lib/data/mock.data';

export type UserStatus = 'active' | 'pending' | 'suspended' | 'offboarded';

export interface DirectoryUser {
  id: string;
  name: string;
  businessName?: string;
  role: AdminUser['role'];
  accountType?: AdminUser['accountType'];
  email?: string;
  /** Undefined for sample accounts */
  emailVerified?: boolean;
  phone?: string;
  location?: string;
  /** ISO date */
  joinedAt?: string;
  status: UserStatus;
  /** Joined in the last week */
  isNewSignup: boolean;
}

const NEW_SIGNUP_DAYS = 7;
const isRecent = (iso: string) =>
  Date.now() - Date.parse(iso) < NEW_SIGNUP_DAYS * 24 * 60 * 60 * 1000;

function statusOf(u: AdminUser): UserStatus {
  if (u.status === 'suspended' || u.farmerStatus === 'suspended') return 'suspended';
  if (u.farmerStatus === 'offboarded') return 'offboarded';
  if (u.farmerStatus === 'pending') return 'pending';
  return 'active';
}

const toDirectoryUser = (u: AdminUser): DirectoryUser => ({
  ...u,
  status: statusOf(u),
  isNewSignup: isRecent(u.joinedAt),
});

export type UsersSource = 'loading' | 'live' | 'sample' | 'error';

/**
 * Everyone with an account, newest first, from GET /admin/users. Drives the dashboard count and the
 * Users page (one request, shared through React Query).
 *
 * Signed out (401: a design review with AUTH_ENFORCED=false) it shows the sample accounts instead,
 * and says so (`source: 'sample'`). Any other failure is an error, never sample data.
 */
export function useUsers() {
  const offboarded = useQualityFlags((s) => s.offboarded);
  const query = useQuery({
    queryKey: ['admin', 'users'],
    queryFn: adminApi.users,
    retry: (count, e) => !(e instanceof ApiError && e.status < 500) && count < 1,
  });

  const signedOut = query.error instanceof ApiError && query.error.status === 401;
  const source: UsersSource = query.data
    ? 'live'
    : signedOut
      ? 'sample'
      : query.isError
        ? 'error'
        : 'loading';

  const users: DirectoryUser[] =
    source === 'live'
      ? query.data!.users.map(toDirectoryUser)
      : source === 'sample'
        ? platformUsers
            .map((u) => ({
              ...u,
              isNewSignup: false,
              status: offboarded[u.id]
                ? ('offboarded' as const)
                : u.role === 'farmer' && !u.verified
                  ? ('pending' as const)
                  : ('active' as const),
            }))
            .sort((a, b) => (b.joinedAt ?? '').localeCompare(a.joinedAt ?? ''))
        : [];

  return { users, source, error: query.error, refetch: query.refetch };
}

/** Buyers and farmers who can use the platform right now (Ops accounts aren't counted). */
export function useActiveUserCounts() {
  const { users, source } = useUsers();
  const active = users.filter((u) => u.role !== 'admin' && u.status === 'active');
  const buyers = active.filter((u) => u.role === 'buyer').length;
  return { source, total: active.length, buyers, farmers: active.length - buyers };
}
