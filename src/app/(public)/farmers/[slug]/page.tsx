import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowRight, CalendarCheck, MapPin, Sprout } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppEmptyState from '@/components/AppEmptyState';
import AppBackLink from '@/components/AppBackLink';
import { joinHref } from '@/lib/config/site.config';
import { farmers, products } from '@/lib/data/mock.data';
import { initials } from '@/lib/utils';
import { farmTags, visitedLabel } from '../../components/FarmCard';
import FarmerProduceGrid from './components/FarmerProduceGrid';

const find = (slug: string) => farmers.find((f) => f.slug === slug);

export function generateStaticParams() {
  return farmers.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<'/farmers/[slug]'>): Promise<Metadata> {
  const farmer = find((await params).slug);
  return farmer
    ? { title: `${farmer.name}, ${farmer.location}`, description: farmer.bio }
    : { title: 'Farm not found' };
}

/**
 * A farm's profile: name, town, what it grows or raises, when our team visited, and its produce.
 * No ratings, sales claims or badges.
 */
export default async function FarmerProfilePage({ params }: PageProps<'/farmers/[slug]'>) {
  const farmer = find((await params).slug);
  if (!farmer) notFound();
  const listings = products.filter((p) => p.farmerId === farmer.id);
  const tags = farmTags(farmer);

  return (
    <div className="bg-cream pb-16 lg:pb-24">
      {/* Green band the header card overlaps */}
      <div className="bg-primary">
        <div className="container-site pt-6 pb-28 sm:pt-8 sm:pb-32">
          <AppBackLink href="/farmers" tone="inverse">
            All farms
          </AppBackLink>
        </div>
      </div>

      <div className="container-site -mt-24 space-y-6 sm:-mt-28">
        <header className="flex flex-col gap-5 rounded-card border bg-surface p-5 shadow-sm sm:flex-row sm:items-center sm:gap-8 sm:p-8">
          <span
            aria-hidden
            className="flex size-24 shrink-0 items-center justify-center rounded-2xl bg-primary text-3xl font-extrabold tracking-tight text-white/90"
          >
            {initials(farmer.name)}
          </span>
          <div className="min-w-0 flex-1 space-y-3">
            <h1 className="h3-b text-text">{farmer.name}</h1>
            <p className="b2-r flex items-center gap-1.5 text-ts">
              <MapPin className="size-4 shrink-0" aria-hidden /> {farmer.location}
            </p>
            {farmer.visitedOn && (
              <p className="b2-r flex items-center gap-1.5 text-ts">
                <CalendarCheck className="size-4 shrink-0 text-primary" aria-hidden />
                Visited by our team in {visitedLabel(farmer.visitedOn)}
              </p>
            )}
            {tags.length > 0 && (
              <ul aria-label="Grows or raises" className="flex flex-wrap gap-2">
                {tags.map((t) => (
                  <li key={t} className="f1-m rounded-full bg-primary-light px-3 py-1 text-primary">
                    {t}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <AppButton
            href={joinHref()}
            endIcon={<ArrowRight />}
            className="self-start sm:self-center"
          >
            Join the waitlist to order
          </AppButton>
        </header>

        <section
          aria-labelledby="about"
          className="rounded-card border bg-surface p-5 shadow-xs sm:p-8"
        >
          <h2 id="about" className="h5-b text-text">
            About the farm
          </h2>
          {farmer.bio && <p className="b1-r mt-4 max-w-3xl text-pretty text-ts">{farmer.bio}</p>}
        </section>

        <section aria-labelledby="produce" className="space-y-4">
          <div>
            <h2 id="produce" className="h5-b text-text">
              Produce
            </h2>
            <p className="b2-r mt-1 text-ts">These are examples.</p>
          </div>
          {listings.length > 0 ? (
            <FarmerProduceGrid products={listings} farmer={farmer} />
          ) : (
            <div className="rounded-card border bg-surface">
              <AppEmptyState
                icon={Sprout}
                title="Listings coming soon"
                description="This farm's produce will show here once we open."
              />
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
