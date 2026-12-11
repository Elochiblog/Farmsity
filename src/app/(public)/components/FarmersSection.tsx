import AppPhotoSlot from '@/components/AppPhotoSlot';
import AppPill from '@/components/AppPill';
import SectionWrapper from '@/components/SectionWrapper';
import { featuredFarms } from '../data/landing.data';

/** "The farms behind your orders" — example farm profiles (no phone numbers or exact locations). */
export default function FarmersSection() {
  return (
    <SectionWrapper
      background="page"
      spacing="md"
      displayType="narrow"
      headerStyle="eyebrow"
      titleSize="lg"
      header="Meet the farmers"
      subheader="The farms behind your orders"
      description="Example profiles until farmers give consent. No phone numbers or exact locations are shown."
      cta={{
        label: 'See all farms',
        href: '/farmers',
        className: 'w-full border-primary md:w-auto',
      }}
      className="gap-6 lg:gap-8"
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {featuredFarms.map((f) => (
          <li key={f.name} className="rounded-card border bg-surface p-3 shadow-xs sm:p-3.5">
            <AppPhotoSlot
              src={f.photo.src}
              label={f.photo.label}
              position={f.photo.position}
              sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
              className="aspect-[16/9] rounded-sm"
            />
            <div className="px-1 pt-4 pb-2">
              <div className="flex items-center justify-between gap-3">
                <h3 className="b1-b text-text">{f.name}</h3>
                {f.verified && <AppPill tone="verified">Verified</AppPill>}
              </div>
              <p className="f1-r mt-2 text-ts">
                {f.crop} · {f.town} · {f.years} years
              </p>
              <p className="f1-m mt-2.5 text-primary">Rated {f.rating} by kitchens</p>
            </div>
          </li>
        ))}
      </ul>
    </SectionWrapper>
  );
}
