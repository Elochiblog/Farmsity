import { ArrowRight } from 'lucide-react';
import AppFarmerCard from '@/components/AppFarmerCard';
import SectionWrapper from '@/components/SectionWrapper';
import { farmers } from '@/lib/data/mock.data';

export default function FarmersSection() {
  return (
    <SectionWrapper
      background="cream"
      header="Our farmers"
      subheader="You know who grew your food"
      cta={{ label: 'Meet them all', href: '/farmers', size: 'sm', endIcon: <ArrowRight /> }}
    >
      <div className="grid gap-4 sm:gap-5 lg:grid-cols-2">
        {farmers.slice(0, 2).map((f) => (
          <AppFarmerCard key={f.id} farmer={f} href={`/farmers/${f.slug}`} />
        ))}
      </div>
    </SectionWrapper>
  );
}
