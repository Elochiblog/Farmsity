import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CircleCheck,
  Clock,
  MapPin,
  ShoppingBasket,
  Sprout,
} from 'lucide-react';
import AppAvatar from '@/components/AppAvatar';
import AppButton from '@/components/AppButton';
import AppEmptyState from '@/components/AppEmptyState';
import AppRating from '@/components/AppRating';
import AppVerifiedPill from '@/components/AppVerifiedPill';
import { siteConfig } from '@/lib/config/site.config';
import { farmers, products } from '@/lib/data/mock.data';
import FarmerProduceGrid from './components/FarmerProduceGrid';

const CHECKS = [
  'Field visit completed',
  'Quality charter signed',
  'Harvest logging active',
  'No quality flags in 12 months',
];

const find = (slug: string) => farmers.find((f) => f.slug === slug);

export function generateStaticParams() {
  return farmers.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<'/farmers/[slug]'>): Promise<Metadata> {
  const farmer = find((await params).slug);
  return farmer
    ? { title: `${farmer.name} · ${farmer.location}`, description: farmer.bio }
    : { title: 'Farmer not found' };
}

/** Public farmer profile (Figma): header card on a green band, about + produce, verification + location. */
export default async function FarmerProfilePage({ params }: PageProps<'/farmers/[slug]'>) {
  const farmer = find((await params).slug);
  if (!farmer) notFound();
  const listings = products.filter((p) => p.farmerId === farmer.id);
  const firstName = farmer.name.split(' ')[0];
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(farmer.location)}`;

  return (
    <div className="bg-cream pb-16 lg:pb-24">
      {/* Green band the header card overlaps */}
      <div className="bg-primary">
        <div className="container-site pt-6 pb-28 sm:pt-8 sm:pb-32">
          <Link
            href="/farmers"
            className="b2-m inline-flex items-center gap-2 rounded-lg py-1 text-white/85 transition-colors hover:text-white focus-visible:ring-[3px] focus-visible:ring-white/40 focus-visible:outline-none"
          >
            <ArrowLeft className="size-4" aria-hidden /> All Farmers
          </Link>
        </div>
      </div>

      <div className="container-site -mt-24 space-y-6 sm:-mt-28">
        <header className="flex flex-col gap-5 rounded-card border bg-surface p-5 shadow-sm sm:flex-row sm:items-center sm:gap-8 sm:p-8">
          <AppAvatar name={farmer.name} src={farmer.avatar} size="xl" shape="rounded" />
          <div className="min-w-0 flex-1 space-y-3">
            {farmer.verified && <AppVerifiedPill />}
            <h1 className="h3-b text-text">{farmer.name}</h1>
            <p className="b2-r flex items-center gap-1.5 text-ts">
              <MapPin className="size-4 shrink-0" aria-hidden /> {farmer.location}
            </p>
            <AppRating value={farmer.rating} count={farmer.ordersCount} showStars />
            <ul className="b2-r flex flex-wrap gap-x-6 gap-y-2 text-ts">
              <li className="flex items-center gap-1.5">
                <CalendarDays className="size-4 text-primary" aria-hidden />
                <span className="num">{farmer.yearsFarming}</span> yrs farming
              </li>
              <li className="flex items-center gap-1.5">
                <ShoppingBasket className="size-4 text-primary" aria-hidden />
                <span className="num">{farmer.ordersCount}</span> orders
              </li>
            </ul>
            {farmer.produce && farmer.produce.length > 0 && (
              <ul aria-label="Grows" className="flex flex-wrap gap-2">
                {farmer.produce.map((p) => (
                  <li
                    key={p}
                    className="f1-b rounded-full bg-primary-light px-3 py-1 tracking-wide text-primary uppercase"
                  >
                    {p}
                  </li>
                ))}
              </ul>
            )}
          </div>
          {listings.length > 0 && (
            <AppButton
              href={`/buyer/browse?q=${encodeURIComponent(farmer.name)}`}
              endIcon={<ArrowRight />}
              className="self-start sm:self-center"
            >
              Shop from {firstName}
            </AppButton>
          )}
        </header>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] xl:grid-cols-[minmax(0,1fr)_24rem]">
          <div className="min-w-0 space-y-6">
            <section
              aria-labelledby="about"
              className="rounded-card border bg-surface p-5 shadow-xs sm:p-8"
            >
              <h2 id="about" className="h5-b text-text">
                About {firstName}
              </h2>
              <div className="b1-r mt-4 space-y-4 text-pretty text-ts">
                {farmer.bio && <p>{farmer.bio}</p>}
                <p>
                  All produce from this farm is harvested to order. {siteConfig.name}&apos;s field
                  team visits quarterly. Specialty:{' '}
                  <strong className="text-text">{farmer.specialties.join(' & ')}</strong>.
                </p>
              </div>
            </section>

            <section aria-labelledby="produce" className="space-y-4">
              <h2 id="produce" className="h5-b text-text">
                Available produce
              </h2>
              {listings.length > 0 ? (
                <FarmerProduceGrid products={listings} farmer={farmer} />
              ) : (
                <div className="rounded-card border bg-surface">
                  <AppEmptyState
                    icon={Sprout}
                    title="Fresh listings coming soon"
                    description={`${firstName} lists produce as each harvest comes in. Check back soon.`}
                  />
                </div>
              )}
            </section>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24">
            <section
              aria-labelledby="verified"
              className="rounded-card border border-primary/20 bg-primary-light p-5 sm:p-6"
            >
              <h2 id="verified" className="b1-b text-primary">
                {farmer.verified ? `${siteConfig.verifiedLabel}` : 'Verification in progress'}
              </h2>
              {farmer.verified ? (
                <ul className="mt-4 space-y-3">
                  {CHECKS.map((c) => (
                    <li key={c} className="b2-m flex items-center gap-2.5 text-primary">
                      <CircleCheck
                        className="size-5 shrink-0 fill-primary text-white"
                        aria-hidden
                      />
                      {c}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="b2-r mt-3 flex gap-2 text-ts">
                  <Clock className="mt-0.5 size-4 shrink-0" aria-hidden />
                  Our field team is completing this farm&apos;s visit and quality checks.
                </p>
              )}
            </section>

            <section
              aria-labelledby="location"
              className="rounded-card border bg-surface p-5 shadow-xs sm:p-6"
            >
              <h2 id="location" className="b1-b text-text">
                Farm location
              </h2>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-4 flex aspect-[16/10] flex-col items-center justify-center gap-2 rounded-xl border border-cream-stroke bg-cream bg-[radial-gradient(circle_at_1px_1px,rgb(0_0_0/0.06)_1px,transparent_0)] bg-[size:16px_16px] text-center transition-colors hover:border-primary/30 focus-visible:ring-[3px] focus-visible:ring-primary/30 focus-visible:outline-none"
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-error text-white shadow-md">
                  <MapPin className="size-5" aria-hidden />
                </span>
                <span className="b2-b text-text">{farmer.location}</span>
                <span className="f1-m text-primary group-hover:underline">
                  Open in Google Maps
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
              </a>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
