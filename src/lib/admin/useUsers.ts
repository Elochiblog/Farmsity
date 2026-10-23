'use client';

import { type DemoAccount, useDemoAccountList } from '@/lib/auth/demoAccounts';
import { useQualityFlags } from '@/lib/admin/useQualityFlags';
import { type PlatformUser, platformUsers } from '@/lib/data/mock.data';

export type UserStatus = 'active' | 'pending' | 'offboarded';

export type DirectoryUser = PlatformUser & {
  status: UserStatus;
  /** Signed up through /sign-up on this device (not seed data) */
  isNewSignup: boolean;
};

const fromSignup = (phone: string, a: DemoAccount): PlatformUser => ({
  id: `u_${phone}`,
  name: [a.profile.firstName, a.profile.lastName].filter(Boolean).join(' ') || phone,
  businessName: a.profile.businessName || undefined,
  role: a.path,
  accountType: a.path === 'buyer' ? (a.accountType ?? 'household') : undefined,
  phone,
  location: a.profile.location,
  joinedAt: a.createdAt,
  verified: a.path === 'farmer' ? (a.profile.verified ?? false) : undefined,
});

/**
 * Everyone with an account, newest first: the seed accounts plus anyone who signed up on this
 * device, with Ops' offboarding applied. Drives the dashboard count and the Users page.
 * TODO(Phase 4): replace with GET /admin/users — the only place that needs to change.
 */
export function useUsers(): DirectoryUser[] {
  const signups = useDemoAccountList();
  const offboarded = useQualityFlags((s) => s.offboarded);
  const known = new Set(platformUsers.map((u) => u.phone));

  return [
    ...platformUsers.map((u) => ({ user: u, isNewSignup: false })),
    // A sign-up with a seed account's number is that same person, not a second user
    ...signups
      .filter(([phone]) => !known.has(phone))
      .map(([phone, a]) => ({ user: fromSignup(phone, a), isNewSignup: true })),
  ]
    .map(({ user, isNewSignup }) => ({
      ...user,
      isNewSignup,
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
