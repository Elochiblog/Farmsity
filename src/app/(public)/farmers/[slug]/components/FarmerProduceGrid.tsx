import type { StaticImageData } from 'next/image';
import type { Farmer, Product } from '@/types/catalogue.types';
import WeeklyProduceCard from '../../../components/WeeklyProduceCard';

const DAY = { Tue: 'Tuesday', Fri: 'Friday' } as const;

/**
 * The farm's produce, in the same plain tile as the homepage: photo, name, price and harvest day.
 * No basket button or badges before launch.
 */
export default function FarmerProduceGrid({
  products,
  farmer,
}: {
  products: Product[];
  farmer: Farmer;
}) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
      {products.map((p) => (
        <li key={p.id} className="flex">
          <WeeklyProduceCard
            item={{
              id: p.id,
              name: p.name,
              farm: farmer.location,
              priceKobo: p.priceKobo,
              unit: p.unit,
              harvestDay: p.harvestDay && DAY[p.harvestDay],
              photo: {
                src: typeof p.image === 'object' ? (p.image as StaticImageData) : undefined,
                label: p.name,
              },
            }}
          />
        </li>
      ))}
    </ul>
  );
}
