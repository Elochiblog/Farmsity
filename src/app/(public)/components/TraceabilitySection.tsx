import { MapPin } from 'lucide-react';
import AppPill from '@/components/AppPill';
import SectionWrapper from '@/components/SectionWrapper';
import { sampleOrder } from '../data/landing.data';

/** "Every item has a named farm" — copy beside a sample order that shows each line's farm. */
export default function TraceabilitySection() {
  return (
    <SectionWrapper background="page" spacing="sm">
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <p className="eyebrow text-primary">Know where your food comes from</p>
          <h2 className="h2-b mt-3 text-balance text-text">Every item will name its farm.</h2>
          <p className="b1-r mt-4 max-w-xl text-ts sm:text-lg sm:leading-8">
            Tomatoes from Abeokuta, picked {sampleOrder.harvestDay}. Every line on your order and
            invoice will show the farm, the town and the day it was picked. Our team visits each
            farm before it can sell, and that goes for poultry, egg and fish farms too.
          </p>
        </div>

        <figure className="overflow-hidden rounded-card border bg-surface shadow-xs">
          <figcaption className="flex items-center justify-between gap-3 bg-cream/60 px-4 py-3.5 sm:px-5">
            <span className="b2-m text-text">{sampleOrder.title}</span>
            <AppPill tone="verified">Example</AppPill>
          </figcaption>
          <ul className="space-y-5 px-4 py-5 sm:px-5">
            {sampleOrder.lines.map((l) => (
              <li key={l.item} className="flex gap-3.5">
                <MapPin className="mt-1 size-4 shrink-0 text-primary" aria-hidden />
                <div className="min-w-0">
                  <p className="b2-m text-text">
                    {l.item} · {l.quantity}
                  </p>
                  <p className="f1-r mt-0.5 text-ts">
                    {l.farm} · picked {sampleOrder.harvestDay}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </figure>
      </div>
    </SectionWrapper>
  );
}
