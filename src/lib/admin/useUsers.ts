'use client';

import { useQualityFlags } from '@/lib/admin/useQualityFlags';
import { type PlatformUser, platformUsers } from '@/lib/data/mock.data';

export type UserStatus = 'active' | 'pending' | 'offboarded';

export type DirectoryUser = PlatformUser & {
  status: UserStatus;
  /** Joined through /sign-up (not seed data). Always false until the list comes from the API. */
  isNewSignup: boolean;
};

/**
 * Everyone with an account, newest first, with Ops' offboarding applied. Drives the dashboard
 * count and the Users page. Sample accounts for now: real sign-ups live in the API.
 * TODO(Phase 4): replace with GET /admin/users — the only place that needs to change.
 */
export function useUsers(): DirectoryUser[] {
  const offboarded = useQualityFlags((s) => s.offboarded);

  return platformUsers
    .map((user) => ({
      ...user,
      isNewSignup: false,
      status: offboarded[user.id]
        ? ('offboarded' as const)
        : user.role === 'farmer' && !user.verified
          ? ('pending' as const)
          : ('active' as const),
    }))
    .sort((a, b) => (b.joinedAt ?? '').localeCompare(a.joinedAt ?? ''));
}

/** Buyers and farmers who can use the platform right now (Ops accounts aren't counted). */
export function useActiveUserCounts() {
  const users = useUsers().filter((u) => u.role !== 'admin' && u.status === 'active');
  const buyers = users.filter((u) => u.role === 'buyer').length;
  return { total: users.length, buyers, farmers: users.length - buyers };
}
