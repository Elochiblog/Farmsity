import AppPill from '@/components/AppPill';
import { siteConfig } from '@/lib/config/site.config';
import { initials } from '@/lib/utils';
import { founders } from '../data/about.data';

/** The founders. Initials stand in until we have real photos. */
export default function TeamSection() {
  return (
    <section className="bg-cream">
      <div className="container-site flex flex-col items-center py-16 text-center lg:py-24">
        <AppPill tone="secondary" caps>
          The team
        </AppPill>
        <h2 className="h2-b mt-4 text-balance text-text">The people behind {siteConfig.name}</h2>
        <p className="b1-r mt-4 max-w-xl text-pretty text-ts">
          {siteConfig.name} is being built in Lagos by Shedrack Emekene (CEO), Elochukwu Allen (CTO)
          and Ayotomiwa Adeusi (COO).
        </p>
        <ul className="mt-10 grid w-full max-w-3xl gap-4 sm:grid-cols-3">
          {founders.map((f) => (
            <li
              key={f.name}
              className="flex flex-col items-center rounded-card border bg-surface p-6 shadow-xs"
            >
              <span
                aria-hidden
                className="flex size-20 items-center justify-center rounded-full bg-primary text-2xl font-extrabold tracking-tight text-white/90"
              >
                {initials(f.name)}
              </span>
              <p className="b1-b mt-4 text-text">{f.name}</p>
              <p className="b2-r mt-1 text-ts">{f.role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
