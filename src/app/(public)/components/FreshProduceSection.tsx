import { ArrowRight } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppProduceCard from '@/components/AppProduceCard';
import AppSectionHeader from '@/components/AppSectionHeader';
import { farmerById, products } from '@/lib/data/mock.data';

export default function FreshProduceSection() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container-site space-y-8">
        <AppSectionHeader
          eyebrow="Picked this morning"
          title="Fresh from the farm"
          action={
            <AppButton variant="outline" size="sm" href="/buyer/browse" endIcon={<ArrowRight />}>
              View all
            </AppButton>
          }
        />
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {products.map((p) => (
            <AppProduceCard
              key={p.id}
              product={p}
              farmer={farmerById(p.farmerId)}
              variant="public"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
