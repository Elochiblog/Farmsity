import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import AppButton from '@/components/AppButton';
import { joinHref, siteConfig } from '@/lib/config/site.config';
import { aboutPhotos } from '../data/about.data';

export default function AboutHero() {
  const { hero } = aboutPhotos;
  return (
    <section className="overflow-hidden bg-primary text-white">
      <div className="container-site grid items-center gap-10 py-14 sm:py-16 lg:grid-cols-2 lg:gap-14 lg:py-24">
        <div className="flex flex-col items-start">
          <h1 className="h1-b text-balance">Built in Lagos, for the people who feed it.</h1>
          <p className="b1-r mt-5 max-w-xl text-pretty text-white/80">
            Lagos cooks spend hours at Mile 12 and Oyingbo buying produce they cannot trace. A short
            drive away, farmers watch good harvests spoil for want of a buyer. We&apos;re building{' '}
            {siteConfig.name} to connect the two, with the farm named on every order.
          </p>
          <AppButton
            variant="gold"
            size="lg"
            href={joinHref()}
            endIcon={<ArrowRight />}
            className="mt-8"
          >
            Join the waitlist
          </AppButton>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-primary-dark shadow-lg sm:aspect-[16/11]">
          <Image
            src={hero.src}
            alt={hero.alt}
            fill
            preload
            sizes="(min-width: 1280px) 600px, (min-width: 1024px) 46vw, 100vw"
            style={{ objectPosition: hero.position }}
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
