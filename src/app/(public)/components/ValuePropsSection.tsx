import AppIconTile from '@/components/AppIconTile';
import SectionWrapper from '@/components/SectionWrapper';
import { valueProps } from '../data/landing.data';

/** Three promises under the hero — know your farm, plan your week, pay a fair price. */
export default function ValuePropsSection() {
  return (
    <SectionWrapper background="page" spacing="md">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {valueProps.map((v) => (
          <li
            key={v.title}
            className="rounded-card border bg-surface p-5 shadow-xs sm:p-6 sm:last:col-span-2 lg:last:col-span-1"
          >
            <AppIconTile icon={v.icon} size="sm" />
            <h3 className="h6-b mt-4 text-text">{v.title}</h3>
            <p className="b2-r mt-1.5 text-ts">{v.body}</p>
          </li>
        ))}
      </ul>
    </SectionWrapper>
  );
}
