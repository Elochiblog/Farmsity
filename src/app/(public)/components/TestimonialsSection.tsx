'use client';

import { useState } from 'react';
import { Star } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';
import { cn } from '@/lib/utils';
import { testimonialTabs, type TestimonialTab } from '../data/landing.data';

/** "Trusted by all sides" — tabbed quotes for consumers, vendors and farmers. */
export default function TestimonialsSection() {
  const [active, setActive] = useState<TestimonialTab>('consumers');
  const tab = testimonialTabs.find((t) => t.value === active) ?? testimonialTabs[0];

  return (
    <SectionWrapper
      background="primary"
      displayType="center"
      subheader="Trusted by all sides of the food chain"
    >
      <div className="flex flex-col items-center gap-8 lg:gap-10">
        <div
          role="tablist"
          aria-label="Testimonials by audience"
          className="flex max-w-full [scrollbar-width:none] gap-2 overflow-x-auto [&::-webkit-scrollbar]:hidden"
        >
          {testimonialTabs.map((t) => {
            const selected = t.value === active;
            return (
              <button
                key={t.value}
                type="button"
                role="tab"
                id={`testimonial-tab-${t.value}`}
                aria-selected={selected}
                aria-controls="testimonial-panel"
                onClick={() => setActive(t.value)}
                className={cn(
                  'b2-b shrink-0 cursor-pointer rounded-full px-4 py-2.5 whitespace-nowrap transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-white/40 sm:px-5',
                  selected
                    ? 'bg-white text-primary shadow-xs'
                    : 'bg-white/10 text-white/80 hover:bg-white/20 hover:text-white',
                )}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <ul
          key={active}
          id="testimonial-panel"
          role="tabpanel"
          aria-labelledby={`testimonial-tab-${active}`}
          className="-mx-4 flex w-[calc(100%+2rem)] animate-in snap-x snap-mandatory [scrollbar-width:none] gap-4 overflow-x-auto px-4 pb-2 duration-500 fade-in sm:mx-0 sm:w-full sm:px-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:pb-0 [&::-webkit-scrollbar]:hidden"
        >
          {tab.quotes.map((q) => (
            <li
              key={q.name}
              className="flex w-[85%] shrink-0 snap-center flex-col rounded-card bg-white/10 p-6 ring-1 ring-white/10 sm:w-[70%] sm:p-7 md:w-auto"
            >
              <div className="flex gap-1" aria-label="Rated 5 out of 5">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} className="size-3.5 fill-gold text-gold" aria-hidden />
                ))}
              </div>
              <blockquote className="b1-r mt-4 flex-1 text-white/90 italic">
                &ldquo;{q.quote}&rdquo;
              </blockquote>
              <footer className="mt-6">
                <p className="b2-b text-white">{q.name}</p>
                <p className="f1-r mt-0.5 text-white/60">{q.location}</p>
              </footer>
            </li>
          ))}
        </ul>
      </div>
    </SectionWrapper>
  );
}
