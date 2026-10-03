import type { Metadata } from 'next';
import AppPlaceholder from '@/components/AppPlaceholder';
import SectionWrapper from '@/components/SectionWrapper';

export const metadata: Metadata = { title: 'Terms of Service' };

export default function Page() {
  return (
    <SectionWrapper spacing="md">
      <AppPlaceholder
        title="Terms of Service"
        phase="Phase 1 (public site)"
        description="Public page. See the design brief for section content."
      />
    </SectionWrapper>
  );
}
