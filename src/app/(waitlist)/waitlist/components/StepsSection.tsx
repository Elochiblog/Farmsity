import SectionWrapper from '@/components/SectionWrapper';
import { steps } from '../data/waitlist.data';

/** How Farmsity works, in three steps. */
export default function StepsSection() {
  return (
    <SectionWrapper
      background="cream"
      spacing="md"
      header="How it works"
      headerStyle="eyebrow"
      subheader="From a verified farm to your door"
      displayType="center"
    >
      <ol className="grid gap-5 md:grid-cols-3 lg:gap-6">
        {steps.map((s, i) => (
          <li key={s.title} className="rounded-card bg-surface p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-full bg-primary-light">
                <s.icon className="size-5 text-primary" aria-hidden />
              </span>
              <span className="b2-b text-gold-dark">Step {i + 1}</span>
            </div>
            <h3 className="h6-b mt-4 text-text">{s.title}</h3>
            <p className="b2-r mt-1.5 text-ts">{s.body}</p>
          </li>
        ))}
      </ol>
    </SectionWrapper>
  );
}
