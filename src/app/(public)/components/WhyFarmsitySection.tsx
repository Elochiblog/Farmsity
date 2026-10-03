import { ArrowRight, CircleCheck } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppIconTile from '@/components/AppIconTile';
import AppSectionHeader from '@/components/AppSectionHeader';
import { audienceColumns } from '../data/landing.data';

/** Three equal columns — farmers, consumers, vendors (correction brief §1). */
export default function WhyFarmsitySection() {
  return (
    <section className="bg-cream py-16 lg:py-24">
      <div className="container-site space-y-10">
        <AppSectionHeader
          align="center"
          eyebrow="Why Farmsity"
          title="Built for everyone in the food chain"
          description="Farmsity serves three groups equally — farmers who grow, vendors who cook, and households who eat. Starting in Lagos, on a mission to transform Nigeria's food value chain."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {audienceColumns.map((col) => (
            <article
              key={col.eyebrow}
              className="flex flex-col gap-4 rounded-card bg-white p-6 shadow-xs"
            >
              <AppIconTile icon={col.icon} />
              <div className="space-y-1">
                <p className="eyebrow text-primary">{col.eyebrow}</p>
                <h3 className="h6-b">{col.title}</h3>
              </div>
              <ul className="flex-1 space-y-2.5">
                {col.points.map((p) => (
                  <li key={p} className="b2-r flex gap-2 text-ts">
                    <CircleCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
              <AppButton
                variant="secondary"
                href={col.cta.href}
                endIcon={<ArrowRight />}
                className="self-start"
              >
                {col.cta.label}
              </AppButton>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
