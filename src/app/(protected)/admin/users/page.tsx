import type { Metadata } from 'next';
import AppPageHeader from '@/components/AppPageHeader';
import UsersDirectory, { type UserRoleFilter } from './components/UsersDirectory';
import { firstParam } from '@/lib/utils';

export const metadata: Metadata = { title: 'Users' };

const ROLES: UserRoleFilter[] = ['all', 'buyer', 'farmer', 'admin'];

export default async function UsersPage({ searchParams }: PageProps<'/admin/users'>) {
  const sp = await searchParams;
  const role = firstParam(sp.role) as UserRoleFilter;

  return (
    <div className="space-y-6">
      <AppPageHeader
        title="Users"
        badge={
          <p className="b2-r text-ts">
            Everyone with an account: household and business buyers, farmers and the Ops team.
          </p>
        }
      />
      <UsersDirectory
        initial={{ q: firstParam(sp.q), role: ROLES.includes(role) ? role : 'all' }}
      />
    </div>
  );
}
