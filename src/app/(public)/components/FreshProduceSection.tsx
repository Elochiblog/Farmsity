import { ArrowRight } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';
import { joinHref } from '@/lib/config/site.config';
import { weeklyProduce } from '../data/landing.data';
import WeeklyProduceCard from './WeeklyProduceCard';

/**
 * "This week from farms we have visited": crops and livestock, each showing its farm. Examples
 * until we're live; how the weekly price is set is still being decided, so confirm the price line
 * before launch.
 */
export default function FreshProduceSection() {
  return (
    <SectionWrapper
      background="page"
      id="this-week"
      spacing="sm"
      headerStyle="eyebrow"
      titleSize="lg"
      header="This week from farms we have visited"
      subheader="Vegetables, tubers, poultry, eggs and fish"
      description="Once we're live, prices are fixed for the week, Monday to Sunday. These are examples."
      cta={{
        label: 'Join the waitlist to order',
        href: joinHref(),
        variant: 'primary',
        endIcon: <ArrowRight />,
        className: 'w-full md:w-auto',
      }}
      className="scroll-mt-20 gap-6 lg:gap-8"
    >
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
        {weeklyProduce.map((item) => (
          // Phones show four items: two crops, then chicken and eggs
          <li
            key={item.id}
            className="flex max-sm:nth-[3]:hidden max-sm:nth-[4]:hidden max-sm:nth-[5]:hidden max-sm:nth-[6]:hidden max-sm:nth-[n+9]:hidden"
          >
            <WeeklyProduceCard item={item} />
          </li>
        ))}
      </ul>
    </SectionWrapper>
  );
}
