import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import AppButton from '@/components/AppButton';
import { siteConfig } from '@/lib/config/site.config';
import { aboutPhotos } from '../data/about.data';

export default function AboutHero() {
  const { hero } = aboutPhotos;
  return (
    <section className="overflow-hidden bg-primary text-white">
      <div className="container-site grid items-center gap-10 py-14 sm:py-16 lg:grid-cols-2 lg:gap-14 lg:py-24">
        <div className="flex flex-col items-start">
          <h1 className="h1-b text-balance">
            Starting in {siteConfig.launchCity}. Built for all of Nigeria.
          </h1>
          <p className="b1-r mt-5 max-w-xl text-pretty text-white/75">
            {siteConfig.name} was founded in 2024 out of a simple frustration — talented Lagos cooks
            spending two hours at Oyingbo market, while smallholder farmers in Ogun and Osun were
            watching their harvest spoil unsold. We built the bridge between them.
          </p>
          <AppButton
            variant="gold"
            size="lg"
            href="/get-started"
            endIcon={<ArrowRight />}
            className="mt-8"
          >
            Join Us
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
