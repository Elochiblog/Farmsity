import { ChevronDown } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';
import { faqs } from '../data/waitlist.data';

/** Questions people ask before joining. Native <details>: works without JavaScript. */
export default function FaqSection() {
  return (
    <SectionWrapper
      background="white"
      spacing="md"
      header="Questions"
      headerStyle="eyebrow"
      subheader="Good to know"
      displayType="center"
    >
      <div className="mx-auto max-w-3xl divide-y rounded-card border">
        {faqs.map((f) => (
          <details key={f.q} className="group px-5 sm:px-6">
            <summary className="b1-b flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-text outline-none focus-visible:text-primary [&::-webkit-details-marker]:hidden">
              {f.q}
              <ChevronDown
                className="size-5 shrink-0 text-ts transition-transform group-open:rotate-180"
                aria-hidden
              />
            </summary>
            <p className="b2-r pb-5 text-ts sm:text-base">{f.a}</p>
          </details>
        ))}
      </div>
    </SectionWrapper>
  );
}
