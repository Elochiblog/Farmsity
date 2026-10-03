import type { Metadata } from 'next';
import AppPlaceholder from '@/components/AppPlaceholder';

export const metadata: Metadata = { title: 'How It Works' };

export default function Page() {
  return (
    <div className="container-site py-12">
      <AppPlaceholder
        title="How It Works"
        phase="Phase 1 (public site)"
        description="Public page. See the design brief for section content."
      />
    </div>
  );
}
