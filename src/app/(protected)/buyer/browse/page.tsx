import { Search } from 'lucide-react';
import AppPlaceholder from '@/components/AppPlaceholder';

export default function Page() {
  return (
    <AppPlaceholder
      title="Browse Produce"
      phase="Phase 2"
      icon={Search}
      description="Filterable grid (category, availability, price), search, produce cards with farmer trust signals."
    />
  );
}
