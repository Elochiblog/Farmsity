'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, Award, ShieldCheck, Truck } from 'lucide-react';
import AppButton from '@/components/AppButton';
import { cn } from '@/lib/utils';
import { heroSlides, heroStats, trustPoints } from '../data/landing.data';
import heroPhoto from '@/assets/images/farmers/Nigeria-Market.webp';

const INTERVAL_MS = 4500;
const TRUST_ICONS = [ShieldCheck, Award, Truck];

/** Homepage hero — headline rotates through the three audiences every 4.5s. */
export default function HeroSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % heroSlides.length), INTERVAL_MS);
    return () => clearInterval(t);
  }, [paused]);

  const slide = heroSlides[index];

  return (
    <section className="bg-primary">
      <div className="container-site grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-20">
        <div
          className="space-y-8"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
        >
          <p className="f2-b inline-flex rounded-full bg-white/10 px-3 py-1 tracking-wider text-white uppercase">
            Starting in Lagos · Nigeria-wide mission
          </p>

          {/* Audience tabs — also manual controls for the rotation */}
          <div
            role="tablist"
            aria-label="Choose your audience"
            className="-mx-1 flex scrollbar-none gap-2 overflow-x-auto px-1"
          >
            {heroSlides.map((s, i) => (
              <button
                key={s.audience}
                type="button"
                role="tab"
                aria-selected={i === index}
                onClick={() => setIndex(i)}
                className={cn(
                  'f1-b shrink-0 rounded-full px-3.5 py-1.5 transition-colors',
                  i === index
                    ? 'bg-white text-primary'
                    : 'bg-white/10 text-white/80 hover:bg-white/20',
                )}
              >
                {s.audience}
              </button>
            ))}
          </div>

          <div
            key={index}
            className="min-h-[13rem] animate-in space-y-4 duration-500 fade-in slide-in-from-bottom-2 sm:min-h-[12rem]"
            aria-live="polite"
          >
            <h1 className="h1-b text-white">{slide.title}</h1>
            <p className="b1-r max-w-xl text-white/80">{slide.body}</p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <AppButton variant="gold" size="lg" href={slide.cta.href} endIcon={<ArrowRight />}>
              {slide.cta.label}
            </AppButton>
            <AppButton variant="inverse" size="lg" href="/how-it-works">
              How It Works
            </AppButton>
          </div>

          <dl className="grid grid-cols-3 gap-4 border-t border-white/15 pt-6">
            {heroStats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="num h4-b text-white">{s.value}</dd>
                <dd className="f1-r text-white/70">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative hidden aspect-[4/5] overflow-hidden rounded-app-radius bg-primary-dark lg:block">
          <Image
            src={heroPhoto}
            alt="A young trader at his grain stall in a Nigerian market"
            fill
            preload
            placeholder="blur"
            sizes="(min-width: 1024px) 50vw, 0px"
            className="object-cover"
          />
          <div className="absolute inset-x-5 bottom-5 rounded-card bg-white/95 p-4">
            <p className="b2-b">Mama Toyin Adeyemi</p>
            <p className="f1-r text-ts">Abeokuta, Ogun State · Tomatoes & peppers</p>
          </div>
        </div>
      </div>

      <div className="bg-soil">
        <ul className="container-site flex flex-col gap-2 py-3 sm:flex-row sm:justify-center sm:gap-10">
          {trustPoints.map((label, i) => {
            const Icon = TRUST_ICONS[i];
            return (
              <li key={label} className="f1-m flex items-center gap-2 text-white/85">
                <Icon className="size-4 text-white" aria-hidden />
                {label}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
