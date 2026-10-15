import AppIconTile from '@/components/AppIconTile';
import SectionWrapper from '@/components/SectionWrapper';
import { missionPillars } from '../data/about.data';

export default function MissionSection() {
  return (
    <SectionWrapper
      displayType="center"
      header="Our mission"
      subheader="Transform Nigeria's food value chain"
      description="Lagos is our starting point, not our ceiling. We are building city by city — a Nigeria-wide platform that ensures fresh food reaches every table and fair income reaches every farmer."
    >
      <ul className="mx-auto grid max-w-xl gap-5 md:max-w-none md:grid-cols-3 lg:gap-6">
        {missionPillars.map((p) => (
          <li
            key={p.title}
            className="flex flex-col items-center rounded-card border bg-surface p-7 text-center shadow-xs transition-shadow duration-300 hover:shadow-md sm:p-8"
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
