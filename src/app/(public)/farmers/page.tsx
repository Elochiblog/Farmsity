import type { Metadata } from 'next';
import AppPlaceholder from '@/components/AppPlaceholder';

export const metadata: Metadata = { title: 'Meet Our Farmers' };

export default function Page() {
  return (
    <div className="container-site py-12">
      <AppPlaceholder
        title="Meet Our Farmers"
        phase="Phase 1 (public site)"
        description="Public page. See the design brief for section content."
      />
    </div>
  );
}
