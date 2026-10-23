import type { Metadata } from 'next';
import AppPageHeader from '@/components/AppPageHeader';
import { OpenFlagsPill } from '../components/QualityFlagsPanel';
import QualityFlagsBoard, { type FlagStatusFilter } from './components/QualityFlagsBoard';

export const metadata: Metadata = { title: 'Quality flags' };

const STATUSES: FlagStatusFilter[] = ['all', 'open', 'resolved'];

export default async function QualityFlagsPage({
  searchParams,
}: PageProps<'/admin/quality-flags'>) {
  const { status } = await searchParams;
  return (
    <div className="space-y-6">
      <AppPageHeader
        title="Quality Flags"
        badge={
          <p className="b2-r text-ts">
            Customer-reported produce quality issues. Investigate and escalate to the farmer.
          </p>
        }
        actions={<OpenFlagsPill />}
      />
      <QualityFlagsBoard
        initialStatus={
          STATUSES.includes(status as FlagStatusFilter) ? (status as FlagStatusFilter) : 'all'
        }
      />
    </div>
  );
}
