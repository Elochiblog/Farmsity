'use client';

import Link from 'next/link';
import { Users } from 'lucide-react';
import AppStatCard from '@/components/AppStatCard';
import { useActiveUserCounts } from '@/lib/admin/useUsers';

/** Dashboard KPI: buyers + farmers who can use the platform now, linking to the Users page. */
export default function ActiveUsersCard() {
  const { source, total, buyers, farmers } = useActiveUserCounts();
  const ready = source === 'live' || source === 'sample';
  return (
    <Link
      href="/admin/users"
      aria-label={
        ready
          ? `${total} active users: ${buyers} buyers, ${farmers} farmers. Open Users`
          : 'Active users. Open Users'
      }
      className="rounded-card outline-none focus-visible:ring-[3px] focus-visible:ring-primary/40"
    >
      <AppStatCard
        tone="highlight"
        icon={Users}
        label="Active Users"
        value={ready ? total.toLocaleString('en-NG') : '—'}
        hint={
          source === 'error'
            ? "Couldn't load users"
            : ready
              ? `${buyers} buyers · ${farmers} farmers${source === 'sample' ? ' (sample)' : ''}`
              : 'Loading…'
        }
        className="h-full transition-shadow hover:shadow-md"
      />
    </Link>
  );
}
