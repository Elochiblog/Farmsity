import { Leaf } from 'lucide-react';
import AppPlaceholder from '@/components/AppPlaceholder';

export default function Page() {
  return (
    <AppPlaceholder
      title="Catalogue & Pricing"
      phase="Phase 2"
      icon={Leaf}
      description="Products, categories, units and price rules."
    />
  );
}
