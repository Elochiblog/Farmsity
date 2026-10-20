'use client';

import AppProfileAvatar from '@/components/AppProfileAvatar';
import FarmerVerifiedPill from '../../components/FarmerVerifiedPill';
import { siteConfig } from '@/lib/config/site.config';
import { fullName, useProfileEdit } from '@/lib/profile/useProfileEdits';
import { formatNaira } from '@/lib/utils';
import type { Farmer } from '@/types/catalogue.types';

/** Green identity card: who you are, partner since, total earnings this year. */
export default function EarningsHero({
  userId,
  farmer,
  partnerSince,
  totalKobo,
}: {
  userId: string;
  farmer: Farmer;
  partnerSince: string;
  totalKobo: number;
}) {
  const edit = useProfileEdit(userId);
  const name = (edit && fullName(edit)) || farmer.name;
  const location = edit?.location || farmer.location;
  const since = new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric' }).format(
    new Date(partnerSince),
  );

  return (
    <section
      aria-label="Earnings overview"
      className="flex flex-col gap-6 rounded-card bg-primary p-5 text-white shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-8"
    >
      <div className="flex min-w-0 items-center gap-4">
        <AppProfileAvatar
          userId={userId}
          fallback={farmer.name}
          src={farmer.avatar}
          size="lg"
          shape="rounded"
          className="ring-2 ring-white/30"
        />
        <div className="min-w-0 space-y-1.5">
          <FarmerVerifiedPill userId={userId} fallback={farmer.verified} overlay />
          <h1 className="h4-b break-words text-white">{name}</h1>
          <p className="f1-r text-white/75">
            {location} · {siteConfig.name} partner since {since}
          </p>
        </div>
      </div>
      <div className="border-t border-white/15 pt-4 sm:border-0 sm:pt-0 sm:text-right">
        <p className="f1-m text-white/75">Total earnings (2026)</p>
        <p className="num h2-b text-white">{formatNaira(totalKobo)}</p>
      </div>
    </section>
  );
}
