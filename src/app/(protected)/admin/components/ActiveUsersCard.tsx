'use client';

import Link from 'next/link';
import { Users } from 'lucide-react';
import AppStatCard from '@/components/AppStatCard';
import { useActiveUserCounts } from '@/lib/admin/useUsers';

/** Dashboard KPI: buyers + farmers who can use the platform now, linking to the Users page. */
export default function ActiveUsersCard() {
  const { total, buyers, farmers } = useActiveUserCounts();
  return (
    <Link
      href="/admin/users"
      aria-label={`${total} active users: ${buyers} buyers, ${farmers} farmers. Open Users`}
      className="rounded-card outline-none focus-visible:ring-[3px] focus-visible:ring-primary/40"
    >
      <AppStatCard
        tone="highlight"
        icon={Users}
        label="Active Users"
        value={total.toLocaleString('en-NG')}
        hint={`${buyers} buyers · ${farmers} farmers`}
        className="h-full transition-shadow hover:shadow-md"
      />
    </Link>
  );
}
