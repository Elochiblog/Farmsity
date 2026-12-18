import { Check } from 'lucide-react';
import AppPhotoSlot from '@/components/AppPhotoSlot';
import SectionWrapper from '@/components/SectionWrapper';
import { audiences } from '../data/waitlist.data';
import JoinButton from './JoinButton';

/** One card per side of the market, each with a "Join for…" button that sets the form's role. */
export default function AudienceSection() {
  return (
    <SectionWrapper
      background="page"
      spacing="md"
      header="Who it's for"
      headerStyle="eyebrow"
      subheader="One marketplace, from the farm to the city"
      displayType="center"
    >
      <ul className="grid gap-5 md:grid-cols-3 lg:gap-6">
        {audiences.map((a) => (
          <li
            key={a.role}
            className="flex flex-col overflow-hidden rounded-card border bg-surface shadow-xs"
          >
            <AppPhotoSlot
              src={a.photo.src}
              label={a.photo.label}
              position={a.photo.position}
              sizes="(min-width: 768px) 33vw, 100vw"
              className="aspect-[16/10] w-full"
            />
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <h3 className="h6-b text-text">{a.title}</h3>
              <ul className="mt-3 mb-6 flex-1 space-y-2.5">
                {a.points.map((p) => (
                  <li key={p} className="b2-r flex gap-2.5 text-ts">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
              <JoinButton role={a.role} variant="outline" className="border-primary">
                {a.cta}
              </JoinButton>
            </div>
          </li>
        ))}
      </ul>
    </SectionWrapper>
  );
}
