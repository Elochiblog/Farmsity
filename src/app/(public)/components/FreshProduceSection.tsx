import { ArrowRight } from 'lucide-react';
import AppProduceCard from '@/components/AppProduceCard';
import SectionWrapper from '@/components/SectionWrapper';
import { farmerById, products } from '@/lib/data/mock.data';

export default function FreshProduceSection() {
  return (
    <SectionWrapper
      header="Picked this morning"
      subheader="Fresh from the farm"
      cta={{ label: 'View all', href: '/buyer/browse', size: 'sm', endIcon: <ArrowRight /> }}
    >
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {products.slice(0, 4).map((p) => (
          <AppProduceCard key={p.id} product={p} farmer={farmerById(p.farmerId)} variant="public" />
        ))}
      </div>
    </SectionWrapper>
  );
}
