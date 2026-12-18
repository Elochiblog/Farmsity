'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ChefHat, CloudOff, Download, House, ListChecks, SearchX, Tractor } from 'lucide-react';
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
import { type WaitlistEntry, adminApi } from '@/lib/api/admin.api';
import { errorMessage } from '@/lib/api/client';
import { PAGE_SIZES } from '@/lib/constants';
import { usePagedList } from '@/lib/hooks/usePagedList';
import { formatDate, formatPhone, pageSummary } from '@/lib/utils';

type RoleFilter = 'all' | WaitlistEntry['role'];
const ROLE_LABEL: Record<WaitlistEntry['role'], string> = {
  household: 'Home',
  business: 'Business',
  farmer: 'Farmer',
};

/** Where a sign-up came from: a friend's link, a campaign (utm_source) or straight to the page. */
const sourceOf = (e: WaitlistEntry) =>
  e.referredBy ? `Referred by ${e.referredBy}` : (e.utmSource ?? 'Direct');

const matches = (e: WaitlistEntry, q: string) =>
  [e.firstName, e.email, e.businessName, e.area, e.utmSource, e.utmCampaign, e.phone].some((v) =>
    v?.toLowerCase().includes(q),
  );

/** Every entry as a CSV file (for email or WhatsApp campaigns). */
function downloadCsv(entries: WaitlistEntry[]) {
  const cols: [string, (e: WaitlistEntry) => string | number | boolean | undefined][] = [
    ['Joined', (e) => e.joinedAt],
    ['First name', (e) => e.firstName],
    ['Email', (e) => e.email],
    ['Type', (e) => ROLE_LABEL[e.role]],
    ['Business', (e) => e.businessName],
    ['Area', (e) => e.area],
    ['Phone', (e) => e.phone],
    ['WhatsApp updates', (e) => (e.whatsappOptIn ? 'yes' : 'no')],
    ['Referred by', (e) => e.referredBy],
    ['Referrals', (e) => e.referrals],
    ['utm_source', (e) => e.utmSource],
    ['utm_medium', (e) => e.utmMedium],
    ['utm_campaign', (e) => e.utmCampaign],
  ];
  // Quote every cell; a leading = + - @ is neutralised so spreadsheets never run it as a formula
  const cell = (v: unknown) => {
    const s = v === undefined ? '' : String(v);
    return `"${(/^[=+\-@]/.test(s) ? `'${s}` : s).replace(/"/g, '""')}"`;
  };
  const csv = [cols.map(([h]) => cell(h)), ...entries.map((e) => cols.map(([, f]) => cell(f(e))))]
    .map((row) => row.join(','))
    .join('\r\n');
  const url = URL.createObjectURL(new Blob([`﻿${csv}`], { type: 'text/csv;charset=utf-8' }));
  const a = Object.assign(document.createElement('a'), {
    href: url,
    download: `farmsity-waitlist-${new Date().toISOString().slice(0, 10)}.csv`,
  });
  a.click();
  URL.revokeObjectURL(url);
}

function Person({ e }: { e: WaitlistEntry }) {
  return (
    <>
      <p className="b2-b flex flex-wrap items-center gap-x-2 gap-y-1 text-text">
        {e.businessName ?? e.firstName}
        {e.whatsappOptIn && (
          <AppPill tone="success" caps>
            WhatsApp
          </AppPill>
        )}
      </p>
      <p className="f1-r break-all text-ts">
        {e.businessName && `${e.firstName} · `}
        {e.email}
        {e.phone && (
          <>
            {' · '}
            <span className="num">{formatPhone(e.phone)}</span>
          </>
        )}
      </p>
    </>
  );
}

/** Tiles by type, top campaign sources, search + type filter, the paged list and a CSV export. */
export default function WaitlistBoard() {
  const { data, error, isPending, refetch } = useQuery({
    queryKey: ['admin', 'waitlist'],
    queryFn: adminApi.waitlist,
  });
  const [q, setQ] = useState('');
  const [role, setRole] = useState<RoleFilter>('all');

  const entries = data?.entries ?? [];
  const query = q.trim().toLowerCase();
  const shown = entries.filter(
    (e) => (role === 'all' || e.role === role) && (!query || matches(e, query)),
  );
  const paged = usePagedList(shown, PAGE_SIZES.users);
  const count = (r: WaitlistEntry['role']) => entries.filter((e) => e.role === r).length;

  const sources = Object.entries(
    entries.reduce<Record<string, number>>((acc, e) => {
      const key = e.referredBy ? 'Friend referrals' : (e.utmSource ?? 'Direct');
      acc[key] = (acc[key] ?? 0) + 1;
      return acc;
    }, {}),
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  if (isPending) {
    return (
      <div className="space-y-3" aria-busy="true" aria-label="Loading the waitlist">
        <AppSkeleton className="h-28 w-full rounded-card" />
        {Array.from({ length: 4 }, (_, i) => (
          <AppSkeleton key={i} className="h-16 w-full rounded-card" />
        ))}
      </div>
    );
  }
  if (error) {
    return (
      <AppEmptyState
        icon={CloudOff}
        title="Couldn't load the waitlist"
        description={errorMessage(error)}
        action={
          <AppButton variant="outline" onClick={() => void refetch()}>
            Try again
          </AppButton>
        }
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <AppStatCard
          tone="highlight"
          icon={ListChecks}
          label="On the waitlist"
          value={entries.length.toLocaleString('en-NG')}
          hint={`${entries.filter((e) => e.whatsappOptIn).length} want WhatsApp updates`}
        />
        <AppStatCard
          icon={House}
          label="Homes"
          value={count('household').toLocaleString('en-NG')}
        />
        <AppStatCard
          icon={ChefHat}
          label="Food businesses"
          value={count('business').toLocaleString('en-NG')}
        />
        <AppStatCard
          icon={Tractor}
          label="Farmers"
          value={count('farmer').toLocaleString('en-NG')}
        />
      </div>

      {sources.length > 0 && (
        <div className="rounded-card border bg-surface p-4 sm:p-5">
          <p className="b2-b text-text">Where sign-ups come from</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {sources.map(([name, n]) => (
              <li key={name} className="f1-m rounded-full bg-muted px-3 py-1.5 text-text">
                {name} <span className="num text-ts">· {n}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <AppSearchInput
          value={q}
          onChange={setQ}
          placeholder="Search name, email, business, area or campaign…"
          ariaLabel="Search the waitlist"
          className="flex-1"
        />
        <div className="flex flex-wrap items-center gap-3">
          <AppSegmentedControl<RoleFilter>
            ariaLabel="Type"
            options={[
              { value: 'all', label: 'All' },
              { value: 'household', label: 'Homes' },
              { value: 'business', label: 'Business' },
              { value: 'farmer', label: 'Farmers' },
            ]}
            value={role}
            onChange={setRole}
          />
          <AppButton
            variant="outline"
            startIcon={<Download />}
            disabled={shown.length === 0}
            onClick={() => downloadCsv(shown)}
          >
            Export CSV
          </AppButton>
        </div>
      </div>

      <p className="f1-r text-ts" aria-live="polite">
        {shown.length === 0 ? 'No sign-ups' : pageSummary(paged, ['sign-up', 'sign-ups'])}
      </p>

      {shown.length === 0 ? (
        <AppEmptyState
          icon={SearchX}
          title={entries.length ? 'No sign-ups match' : 'No sign-ups yet'}
          description={
            entries.length
              ? 'Try another search, or clear the filters.'
              : 'Share /waitlist on social media: sign-ups appear here as they come in.'
          }
          action={
            entries.length ? (
              <AppButton
                variant="outline"
                onClick={() => {
                  setQ('');
                  setRole('all');
                }}
              >
                Clear filters
              </AppButton>
            ) : undefined
          }
        />
      ) : (
        <>
          <AppTable
            caption="Waitlist"
            rows={paged.items}
            rowKey={(e) => e.id}
            stackBelow="xl"
            cards={
              <AppList>
                {paged.items.map((e) => (
                  <li key={e.id} className="space-y-2 px-4 py-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <Person e={e} />
                      </div>
                      <AppPill tone="neutral" caps>
                        {ROLE_LABEL[e.role]}
                      </AppPill>
                    </div>
                    <p className="f1-r text-ts">
                      {e.area} · {sourceOf(e)} · Joined {formatDate(e.joinedAt)}
                      {e.referrals > 0 && ` · ${e.referrals} referred`}
                    </p>
                  </li>
                ))}
              </AppList>
            }
            columns={[
              { header: 'Person', cell: (e) => <Person e={e} /> },
              {
                header: 'Type',
                cell: (e) => (
                  <AppPill tone="neutral" caps>
                    {ROLE_LABEL[e.role]}
                  </AppPill>
                ),
              },
              { header: 'Area', className: 'text-text', cell: (e) => e.area },
              {
                header: 'Source',
                className: 'text-ts',
                cell: (e) => (
                  <>
                    {sourceOf(e)}
                    {e.utmCampaign && <span className="f1-r block">{e.utmCampaign}</span>}
                  </>
                ),
              },
              {
                header: 'Referred',
                className: 'num text-text',
                cell: (e) => e.referrals || '—',
              },
              {
                header: 'Joined',
                className: 'whitespace-nowrap text-ts',
                cell: (e) => formatDate(e.joinedAt),
              },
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
