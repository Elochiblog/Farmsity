import AppIconTile from '@/components/AppIconTile';
import SectionWrapper from '@/components/SectionWrapper';
import { building } from '../data/about.data';

/** What we're building */
export default function MissionSection() {
  return (
    <SectionWrapper
      displayType="center"
      header="What we're building"
      subheader="The same truth for both sides"
    >
      <ul className="mx-auto grid max-w-xl gap-5 md:max-w-none md:grid-cols-3 lg:gap-6">
        {building.map((p) => (
          <li
            key={p.title}
            className="flex flex-col items-center rounded-card border bg-surface p-7 text-center shadow-xs sm:p-8"
          >
            <AppIconTile icon={p.icon} size="lg" />
            <h3 className="h6-b mt-5 text-text">{p.title}</h3>
            <p className="b2-r mt-3 text-pretty text-ts">{p.body}</p>
          </li>
        ))}
      </ul>
    </SectionWrapper>
  );
}
