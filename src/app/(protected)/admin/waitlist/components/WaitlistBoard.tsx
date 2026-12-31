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
import AppSelect from '@/components/AppSelect';
import AppSkeleton from '@/components/AppSkeleton';
import AppStatCard from '@/components/AppStatCard';
import AppTable, { type AppTableColumn } from '@/components/AppTable';
import { type WaitlistEntry, adminApi } from '@/lib/api/admin.api';
import { errorMessage } from '@/lib/api/client';
import { PAGE_SIZES } from '@/lib/constants';
import { usePagedList } from '@/lib/hooks/usePagedList';
import { formatDate, formatPhone, pageSummary } from '@/lib/utils';
import { answers, summary } from '@/lib/waitlist/answers';

type RoleFilter = 'all' | WaitlistEntry['role'];
const ROLE_LABEL: Record<WaitlistEntry['role'], string> = {
  household: 'Home',
  business: 'Business',
  farmer: 'Farmer',
};
const ALL_AREAS = '';

/** Where a sign-up came from: a friend's link, a campaign (utm_source) or straight to the page. */
const sourceOf = (e: WaitlistEntry) =>
  e.referredBy ? `Referred by ${e.referredBy}` : (e.utmSource ?? 'Direct');

/** Farms are filtered by state as well as town, so "Ogun" finds every Ogun farm */
const areasOf = (e: WaitlistEntry) => [e.area, e.farmState].filter((a): a is string => !!a);

const matches = (e: WaitlistEntry, q: string) =>
  [
    e.firstName,
    e.email,
    e.businessName,
    e.farmName,
    e.area,
    e.farmState,
    e.utmSource,
    e.utmCampaign,
    e.phone,
  ].some((v) => v?.toLowerCase().includes(q));

/** Every entry as a CSV file (for email or WhatsApp campaigns, and picking the pilot). */
function downloadCsv(entries: WaitlistEntry[]) {
  const cols: [string, (e: WaitlistEntry) => string | number | boolean | undefined][] = [
    ['Joined', (e) => e.joinedAt],
    ['First name', (e) => e.firstName],
    ['Email', (e) => e.email],
    ['Type', (e) => ROLE_LABEL[e.role]],
    ['Business', (e) => e.businessName],
    ['Farm', (e) => e.farmName],
    ['Area', (e) => e.area],
    ['State', (e) => e.farmState],
    ['Phone', (e) => e.phone],
    ['WhatsApp updates', (e) => (e.whatsappOptIn ? 'yes' : 'no')],
    ['Heard about us', (e) => answers(e).heardFrom],
    ['Business type', (e) => answers(e).businessType],
    ['Their role', (e) => answers(e).contactRole],
    ['Branches', (e) => e.branches],
    ['Buys produce', (e) => answers(e).buyFrequency],
    ['Household size', (e) => answers(e).householdSize],
    ['Produce spend', (e) => answers(e).spend],
    ['Buys most', (e) => answers(e).buysMost],
    ['Grows or raises', (e) => answers(e).grows],
    ['Weekly harvest', (e) => e.weeklyHarvest],
    ['Truck to the gate', (e) => answers(e).truckAccess],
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
  const org = e.businessName ?? e.farmName;
  return (
    <>
      <p className="b2-b flex flex-wrap items-center gap-x-2 gap-y-1 text-text">
        {org ?? e.firstName}
        {e.whatsappOptIn && (
          <AppPill tone="success" caps>
            WhatsApp
          </AppPill>
        )}
      </p>
      <p className="f1-r break-all text-ts">
        {org && `${e.firstName} · `}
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

const dash = (v: React.ReactNode) => v || <span className="text-ts">—</span>;

/** The columns between Area and Source: each audience's answers, or a one-line summary for All. */
function answerColumns(role: RoleFilter): AppTableColumn<WaitlistEntry>[] {
  const a = answers;
  switch (role) {
    case 'business':
      return [
        { header: 'Business type', cell: (e) => dash(a(e).businessType) },
        { header: 'Branches', className: 'num', cell: (e) => dash(e.branches) },
        { header: 'Produce spend', cell: (e) => dash(a(e).spend) },
        { header: 'Buys most', cell: (e) => dash(a(e).buysMost) },
      ];
    case 'household':
      return [
        { header: 'Household', cell: (e) => dash(a(e).householdSize) },
        { header: 'Spend', cell: (e) => dash(a(e).spend) },
        { header: 'Buys most', cell: (e) => dash(a(e).buysMost) },
      ];
    case 'farmer':
      return [
        { header: 'State', cell: (e) => dash(e.farmState) },
        { header: 'Grows or raises', cell: (e) => dash(a(e).grows) },
        { header: 'Weekly harvest', cell: (e) => dash(e.weeklyHarvest) },
        { header: 'Truck to the gate', cell: (e) => dash(a(e).truckAccess) },
      ];
    default:
      return [
        {
          header: 'Type',
          cell: (e) => (
            <AppPill tone="neutral" caps>
              {ROLE_LABEL[e.role]}
            </AppPill>
          ),
        },
        { header: 'Answers', className: 'text-ts', cell: (e) => dash(summary(e)) },
      ];
  }
}

/** Tiles by type, top campaign sources, search + type and area filters, the paged list and a CSV export. */
export default function WaitlistBoard() {
  const { data, error, isPending, refetch } = useQuery({
    queryKey: ['admin', 'waitlist'],
    queryFn: adminApi.waitlist,
  });
  const [q, setQ] = useState('');
  const [role, setRole] = useState<RoleFilter>('all');
  const [area, setArea] = useState(ALL_AREAS);

  const entries = data?.entries ?? [];
  const ofRole = entries.filter((e) => role === 'all' || e.role === role);
  // The area choices follow the type filter: Lagos areas for buyers, towns and states for farms
  const areas = [...new Set(ofRole.flatMap(areasOf))].sort((x, y) => x.localeCompare(y));
  const query = q.trim().toLowerCase();
  const shown = ofRole.filter(
    (e) => (area === ALL_AREAS || areasOf(e).includes(area)) && (!query || matches(e, query)),
  );
  const paged = usePagedList(shown, PAGE_SIZES.users);
  const count = (r: WaitlistEntry['role']) => entries.filter((e) => e.role === r).length;
  const pickRole = (r: RoleFilter) => {
    setRole(r);
    setArea(ALL_AREAS);
  };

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
          icon={ChefHat}
          label="Food businesses"
          value={count('business').toLocaleString('en-NG')}
        />
        <AppStatCard
          icon={Tractor}
          label="Farmers"
          value={count('farmer').toLocaleString('en-NG')}
          hint={`${entries.filter((e) => e.truckAccess === 'yes').length} say a truck can reach the gate`}
        />
        <AppStatCard
          icon={House}
          label="Homes"
          value={count('household').toLocaleString('en-NG')}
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

      <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
        <AppSearchInput
          value={q}
          onChange={setQ}
          placeholder="Search name, email, business, farm, area or campaign…"
          ariaLabel="Search the waitlist"
          className="flex-1"
        />
        <div className="flex flex-wrap items-center gap-3">
          <AppSegmentedControl<RoleFilter>
            ariaLabel="Type"
            options={[
              { value: 'all', label: 'All' },
              { value: 'business', label: 'Business' },
              { value: 'farmer', label: 'Farmers' },
              { value: 'household', label: 'Homes' },
            ]}
            value={role}
            onChange={pickRole}
          />
          <AppSelect
            aria-label="Area"
            options={[
              { value: ALL_AREAS, label: 'All areas' },
              ...areas.map((a) => ({ value: a, label: a })),
            ]}
            value={area}
            onChange={(ev) => setArea(ev.target.value)}
            containerClassName="w-44"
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
                  pickRole('all');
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
                    {summary(e) && <p className="f1-m text-text">{summary(e)}</p>}
                    {e.role !== 'farmer' && answers(e).buysMost && (
                      <p className="f1-r text-ts">Buys most: {answers(e).buysMost}</p>
                    )}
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
              { header: 'Area', className: 'text-text', cell: (e) => e.area },
              ...answerColumns(role),
              {
                header: 'Source',
                className: 'text-ts',
                cell: (e) => (
                  <>
                    {sourceOf(e)}
                    {e.utmCampaign && <span className="f1-r block">{e.utmCampaign}</span>}
                    {e.referrals > 0 && <span className="f1-r block">{e.referrals} referred</span>}
                  </>
                ),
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
