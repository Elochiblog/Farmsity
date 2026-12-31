import SectionWrapper from '@/components/SectionWrapper';
import { featuredFarms } from '../data/landing.data';
import FarmCard from './FarmCard';

/** "The farms": three example farm cards and a link to all of them. */
export default function FarmersSection() {
  return (
    <SectionWrapper
      background="page"
      spacing="md"
      displayType="narrow"
      headerStyle="eyebrow"
      titleSize="lg"
      header="The farms"
      subheader="The farms behind your orders"
      description="Every farm is visited by our team before it can sell. Profiles go live as each farm agrees to be featured. These are examples."
      cta={{
        label: 'See all farms',
        href: '/farmers',
        className: 'w-full border-primary md:w-auto',
      }}
      className="gap-6 lg:gap-8"
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {featuredFarms.map((f) => (
          <li key={f.id}>
            <FarmCard farm={f} />
          </li>
        ))}
      </ul>
    </SectionWrapper>
  );
}
