import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppPill from '@/components/AppPill';
import { siteConfig } from '@/lib/config/site.config';
import { aboutPhotos, teamStats } from '../data/about.data';

export default function TeamSection() {
  const { team } = aboutPhotos;
  return (
    <section className="bg-cream">
      <div className="container-site grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-14 lg:py-24">
        <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-primary-light shadow-sm">
          <Image
            src={team.src}
            alt={team.alt}
            fill
            sizes="(min-width: 1280px) 600px, (min-width: 1024px) 46vw, 100vw"
            style={{ objectPosition: team.position }}
            className="object-cover"
          />
        </div>

        <div className="flex flex-col items-start">
          <AppPill tone="secondary" caps>
            The team
          </AppPill>
          <h2 className="h2-b mt-4 text-balance text-text">
            Built in {siteConfig.launchCity}, for Nigeria
          </h2>
          <div className="b1-r mt-5 space-y-4 text-pretty text-ts">
            <p>
              We are a team of 22 based in Lagos, with a field operations team embedded across Ogun,
              Oyo, and Osun states. Our founders came from agriculture, logistics, and consumer
              tech.
            </p>
            <p>
              We&apos;re currently live in Lagos and expanding to Ibadan, Abuja, and Port Harcourt
              in 2026. {siteConfig.name} is backed by leading African agritech investors and is
              proud to be part of the Lagos State AgroInvest programme.
            </p>
          </div>

          <dl className="mt-7 grid w-full grid-cols-3 gap-4 border-y border-cream-stroke py-5">
            {teamStats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="f1-r mt-1 text-ts">{s.label}</dt>
                <dd className="num h4-b text-primary">{s.value}</dd>
              </div>
            ))}
          </dl>

          <AppButton
            variant="secondary"
            size="lg"
            href="/farmers"
            endIcon={<ArrowRight />}
            className="mt-7"
          >
            Meet Our Farmers
          </AppButton>
        </div>
      </div>
    </section>
  );
}
