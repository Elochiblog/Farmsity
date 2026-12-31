import AppIconTile from '@/components/AppIconTile';
import SectionWrapper from '@/components/SectionWrapper';
import { promises } from '../data/how-it-works.data';

/** "What you can count on": the full price, every farm named, and what happens if something is wrong. */
export default function PromisesSection() {
  return (
    <SectionWrapper
      background="cream"
      displayType="center"
      header="Once we're live"
      subheader="What you can count on"
    >
      <ul className="mx-auto grid max-w-xl gap-5 md:max-w-none md:grid-cols-3">
        {promises.map((p) => (
          <li key={p.title} className="flex flex-col rounded-card bg-white p-6 shadow-xs sm:p-7">
            <AppIconTile icon={p.icon} size="sm" className="size-11 [&_svg]:size-5" />
            <h3 className="h6-b mt-5 text-text">{p.title}</h3>
            <p className="b2-r mt-2 text-pretty text-ts">{p.body}</p>
          </li>
        ))}
      </ul>
    </SectionWrapper>
  );
}
