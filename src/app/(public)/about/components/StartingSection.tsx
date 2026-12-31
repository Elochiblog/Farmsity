import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppPill from '@/components/AppPill';
import { aboutPhotos } from '../data/about.data';

/** Where we're starting */
export default function StartingSection() {
  const { starting } = aboutPhotos;
  return (
    <section className="bg-surface">
      <div className="container-site grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-14 lg:py-24">
        <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-primary-light shadow-sm">
          <Image
            src={starting.src}
            alt={starting.alt}
            fill
            sizes="(min-width: 1280px) 600px, (min-width: 1024px) 46vw, 100vw"
            style={{ objectPosition: starting.position }}
            className="object-cover"
          />
        </div>
        <div className="flex flex-col items-start">
          <AppPill tone="secondary" caps>
            Where we&apos;re starting
          </AppPill>
          <h2 className="h2-b mt-4 text-balance text-text">Lagos first, then area by area</h2>
          <p className="b1-r mt-5 text-pretty text-ts">
            We&apos;re going live in Lagos first, starting with restaurants, with farms in Ogun
            State, Lagos and Oyo. We&apos;ll grow area by area as farms and routes are ready.
          </p>
          <AppButton
            variant="secondary"
            size="lg"
            href="/farmers"
            endIcon={<ArrowRight />}
            className="mt-7"
          >
            Meet the farms
          </AppButton>
        </div>
      </div>
    </section>
  );
}
