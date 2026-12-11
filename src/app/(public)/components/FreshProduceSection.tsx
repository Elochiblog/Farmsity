import { ArrowRight } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';
import { weeklyProduce } from '../data/landing.data';
import WeeklyProduceCard from './WeeklyProduceCard';

/** "This week from our farms" — six items, each showing its farm and harvest day. */
export default function FreshProduceSection() {
  return (
    <SectionWrapper
      background="page"
      id="this-week"
      spacing="sm"
      headerStyle="eyebrow"
      titleSize="lg"
      header="This week from our farms"
      subheader="Fresh produce, each with its farm"
      description="Prices fixed Monday to Sunday."
      cta={{
        label: 'Shop from our farmers',
        href: '/buyer/browse',
        variant: 'primary',
        endIcon: <ArrowRight />,
        className: 'w-full md:w-auto',
      }}
      className="scroll-mt-20 gap-6 lg:gap-8"
    >
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-6">
        {weeklyProduce.map((item) => (
          // Phones show the first two items; the full list is one tap away in Browse
          <li key={item.id} className="flex max-sm:nth-[n+3]:hidden">
            <WeeklyProduceCard item={item} />
          </li>
        ))}
      </ul>
    </SectionWrapper>
  );
}
