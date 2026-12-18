'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { CloudOff, Clock, SearchX, ShoppingBasket, Sprout, Users } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppEmptyState from '@/components/AppEmptyState';
import AppList from '@/components/AppList';
import AppPagination from '@/components/AppPagination';
import AppPill from '@/components/AppPill';
import AppSearchInput from '@/components/AppSearchInput';
import AppSegmentedControl from '@/components/AppSegmentedControl';
import AppSkeleton from '@/components/AppSkeleton';
import AppStatCard from '@/components/AppStatCard';
import AppTable from '@/components/AppTable';
import { type DirectoryUser, type UserStatus, useUsers } from '@/lib/admin/useUsers';
import { errorMessage } from '@/lib/api/client';
import { PAGE_SIZES } from '@/lib/constants';
import { usePagedList } from '@/lib/hooks/usePagedList';
import { formatDate, formatPhone, pageSummary } from '@/lib/utils';
import type { Role } from '@/types/auth.types';
import AccountTypePill from '../../components/AccountTypePill';

export type UserRoleFilter = 'all' | Role;
export interface UserFilters {
  q: string;
  role: UserRoleFilter;
}

const STATUS: Record<UserStatus, { label: string; tone: 'success' | 'warning' | 'error' }> = {
  active: { label: 'Active', tone: 'success' },
  pending: { label: 'Awaiting verification', tone: 'warning' },
  suspended: { label: 'Suspended', tone: 'error' },
  offboarded: { label: 'Offboarded', tone: 'error' },
};

function TypePill({ user }: { user: DirectoryUser }) {
  if (user.role === 'buyer') return <AccountTypePill type={user.accountType ?? 'household'} />;
  return (
    <AppPill tone={user.role === 'farmer' ? 'verified' : 'neutral'} caps>
      {user.role === 'farmer' ? 'Farmer' : 'Ops'}
    </AppPill>
  );
}

const StatusPill = ({ status }: { status: UserStatus }) => (
  <AppPill tone={STATUS[status].tone} caps>
    {STATUS[status].label}
  </AppPill>
);

function Name({ user }: { user: DirectoryUser }) {
  return (
    <>
      <p className="b2-b flex flex-wrap items-center gap-x-2 gap-y-1 text-text">
        {user.businessName ?? user.name}
        {user.isNewSignup && (
          <AppPill tone="info" caps>
            New sign-up
          </AppPill>
        )}
        {user.emailVerified === false && (
          <AppPill tone="warning" caps>
            Email unconfirmed
          </AppPill>
        )}
      </p>
      <p className="f1-r break-all text-ts">
        {user.businessName && `${user.name} · `}
        {user.email && `${user.email} · `}
        {user.phone ? <span className="num">{formatPhone(user.phone)}</span> : 'No phone'}
      </p>
    </>
  );
}

const matches = (u: DirectoryUser, q: string) => {
  const digits = q.replace(/\D/g, '');
  return (
    [u.name, u.businessName, u.email, u.location].some((v) => v?.toLowerCase().includes(q)) ||
    (digits.length >= 3 && !!u.phone?.replace(/\D/g, '').includes(digits.replace(/^0/, '')))
  );
};

/**
 * Everyone with an account: summary tiles, search (name, business, phone, location), a role filter
 * and 20 per page. Search, role and page live in the URL. Table from `xl`, stacked cards below.
 * TODO(Phase 4): filter + page server-side (GET /admin/users?q=&role=&page=).
 */
export default function UsersDirectory({ initial }: { initial: UserFilters }) {
  const router = useRouter();
  const pathname = usePathname();
  const [filters, setFilters] = useState(initial);
  const { users, source, error, refetch } = useUsers();

  // Any search or filter change starts back at page 1 (no ?page=)
  const update = (patch: Partial<UserFilters>) => {
    const next = { ...filters, ...patch };
    setFilters(next);
    const params = new URLSearchParams();
    if (next.q.trim()) params.set('q', next.q.trim());
    if (next.role !== 'all') params.set('role', next.role);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const q = filters.q.trim().toLowerCase();
  const shown = users.filter(
    (u) => (filters.role === 'all' || u.role === filters.role) && (!q || matches(u, q)),
  );
  const paged = usePagedList(shown, PAGE_SIZES.users);

  const members = users.filter((u) => u.role !== 'admin');
  const active = members.filter((u) => u.status === 'active');
  const activeBuyers = active.filter((u) => u.role === 'buyer');
  const business = activeBuyers.filter((u) => u.accountType === 'business').length;
  const activeFarmers = active.length - activeBuyers.length;
  const pending = members.filter((u) => u.status === 'pending').length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <AppStatCard
          tone="highlight"
          icon={Users}
          label="Active Users"
          value={active.length.toLocaleString('en-NG')}
          hint="Buyers + verified farmers (sign-ups count before email is confirmed)"
        />
        <AppStatCard
          icon={ShoppingBasket}
          label="Buyers"
          value={activeBuyers.length.toLocaleString('en-NG')}
          hint={`${activeBuyers.length - business} household · ${business} business`}
        />
        <AppStatCard
          icon={Sprout}
          label="Farmers"
          value={activeFarmers.toLocaleString('en-NG')}
          hint="Verified and selling"
        />
        <AppStatCard
          icon={Clock}
          label="Awaiting Verification"
          value={pending.toLocaleString('en-NG')}
          hint="New farmers before the field visit"
        />
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <AppSearchInput
          value={filters.q}
          onChange={(v) => update({ q: v })}
          placeholder="Search name, business, email, phone or location…"
          ariaLabel="Search users"
          className="flex-1"
        />
        <AppSegmentedControl<UserRoleFilter>
          ariaLabel="Account type"
          // No counts in the labels: the tiles and the summary line show them, and four short
          // labels fit on one line at phone width
          options={[
            { value: 'all', label: 'All' },
            { value: 'buyer', label: 'Buyers' },
            { value: 'farmer', label: 'Farmers' },
            { value: 'admin', label: 'Ops' },
          ]}
          value={filters.role}
          onChange={(role) => update({ role })}
          className="self-start lg:self-auto"
        />
      </div>

      {source === 'sample' && (
        <p className="f1-r rounded-card border border-dashed bg-surface px-4 py-3 text-ts">
          Showing sample accounts: you&apos;re not signed in. Sign in with an Ops account to see
          real users.
        </p>
      )}

      {source === 'loading' ? (
        <div className="space-y-3" aria-busy="true" aria-label="Loading users">
          {Array.from({ length: 5 }, (_, i) => (
            <AppSkeleton key={i} className="h-16 w-full rounded-card" />
          ))}
        </div>
      ) : source === 'error' ? (
        <AppEmptyState
          icon={CloudOff}
          title="Couldn't load users"
          description={errorMessage(error)}
          action={
            <AppButton variant="outline" onClick={() => void refetch()}>
              Try again
            </AppButton>
          }
        />
      ) : (
        <p className="f1-r text-ts" aria-live="polite">
          {shown.length === 0 ? 'No users' : pageSummary(paged, ['user', 'users'])}
        </p>
      )}

      {source === 'loading' || source === 'error' ? null : shown.length === 0 ? (
        <AppEmptyState
          icon={SearchX}
          title="No users match"
          description="Try another name, business, email, phone number or location, or clear the filters."
          action={
            <AppButton variant="outline" onClick={() => update({ q: '', role: 'all' })}>
              Clear filters
            </AppButton>
          }
        />
      ) : (
        <>
          <AppTable
            caption="Users"
            rows={paged.items}
            rowKey={(u) => u.id}
            stackBelow="xl"
            cards={
              <AppList>
                {paged.items.map((u) => (
                  <li key={u.id} className="space-y-2.5 px-4 py-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <Name user={u} />
                      </div>
                      <TypePill user={u} />
                    </div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      <StatusPill status={u.status} />
                      <span className="f1-r text-ts">
                        {u.location ?? 'No location'}
                        {u.joinedAt && ` · Joined ${formatDate(u.joinedAt)}`}
                      </span>
                    </div>
                  </li>
                ))}
              </AppList>
            }
            columns={[
              { header: 'User', cell: (u) => <Name user={u} /> },
              { header: 'Type', cell: (u) => <TypePill user={u} /> },
              { header: 'Location', className: 'text-text', cell: (u) => u.location ?? '—' },
              {
                header: 'Joined',
                className: 'whitespace-nowrap text-ts',
                cell: (u) => (u.joinedAt ? formatDate(u.joinedAt) : '—'),
              },
              { header: 'Status', cell: (u) => <StatusPill status={u.status} /> },
            ]}
          />
          <AppPagination
            page={paged.page}
            pageCount={paged.pageCount}
            hrefFor={paged.hrefFor}
            className="pt-1"
          />
        </>
      )}
    </div>
  );
}
