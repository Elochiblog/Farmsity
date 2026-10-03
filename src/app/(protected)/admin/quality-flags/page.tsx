import { Flag } from 'lucide-react';
import AppPlaceholder from '@/components/AppPlaceholder';

export default function Page() {
  return (
    <AppPlaceholder
      title="Quality Flags"
      phase="Phase 4"
      icon={Flag}
      description="Open flags with photo evidence; resolve with Full Refund / Partial Refund / Replacement / Dismiss."
    />
  );
}
