import AppPill from '@/components/AppPill';
import { siteConfig } from '@/lib/config/site.config';

export default function FarmersHero() {
  return (
    <section className="bg-cream">
      <div className="container-site flex flex-col items-center py-16 text-center sm:py-20 lg:py-24">
        <AppPill tone="secondary" caps>
          Our farmers
        </AppPill>
        <h1 className="h1-b mt-4 max-w-4xl text-balance text-text">You know who grew your food</h1>
        <p className="b1-r mt-5 max-w-xl text-pretty text-ts">
          Every farmer on {siteConfig.name} has been verified by our field team. These are the
          people behind every tomato, pepper, and plantain that reaches your door.
        </p>
      </div>
    </section>
  );
}
