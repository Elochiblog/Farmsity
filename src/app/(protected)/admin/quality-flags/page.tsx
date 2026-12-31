import type { Metadata } from 'next';
import AppPageHeader from '@/components/AppPageHeader';
import { getSession } from '@/lib/auth/session';
import { OpenFlagsPill } from '../components/QualityFlagsPanel';
import QualityFlagsBoard, { type FlagStatusFilter } from './components/QualityFlagsBoard';

export const metadata: Metadata = { title: 'Quality flags' };

const STATUSES: FlagStatusFilter[] = ['all', 'open', 'resolved'];

export default async function QualityFlagsPage({
  searchParams,
}: PageProps<'/admin/quality-flags'>) {
  const [{ status }, user] = await Promise.all([searchParams, getSession()]);
  return (
    <div className="space-y-6">
      <AppPageHeader
        title="Quality flags"
        subtitle={
          <>Customer-reported produce quality issues. Investigate and escalate to the farmer.</>
        }
        actions={<OpenFlagsPill />}
      />
      <QualityFlagsBoard
        adminName={user.name}
        initialStatus={
          STATUSES.includes(status as FlagStatusFilter) ? (status as FlagStatusFilter) : 'all'
        }
      />
    </div>
  );
}
