import { ArrowRight } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppFarmerCard from '@/components/AppFarmerCard';
import AppSectionHeader from '@/components/AppSectionHeader';
import { farmers } from '@/lib/data/mock.data';

export default function FarmersSection() {
  return (
    <section className="bg-cream py-16 lg:py-24">
      <div className="container-site space-y-8">
        <AppSectionHeader
          eyebrow="Our farmers"
          title="You know who grew your food"
          action={
            <AppButton variant="outline" size="sm" href="/farmers" endIcon={<ArrowRight />}>
              Meet them all
            </AppButton>
          }
        />
        <div className="grid gap-4 md:grid-cols-2">
          {farmers.slice(0, 2).map((f) => (
            <AppFarmerCard key={f.id} farmer={f} href={`/farmers/${f.slug}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
