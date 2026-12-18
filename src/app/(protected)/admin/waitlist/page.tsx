import type { Metadata } from 'next';
import AppPageHeader from '@/components/AppPageHeader';
import WaitlistBoard from './components/WaitlistBoard';

export const metadata: Metadata = { title: 'Waitlist' };

export default function AdminWaitlistPage() {
  return (
    <div className="space-y-6">
      <AppPageHeader
        title="Waitlist"
        subtitle="Pre-launch sign-ups from the /waitlist page: who they are, where they are and which campaign brought them."
      />
      <WaitlistBoard />
    </div>
  );
}
