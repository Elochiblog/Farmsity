'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { ArrowRight, CircleCheck, Leaf, ShieldCheck, Truck } from 'lucide-react';
import AppButton from '@/components/AppButton';
import { siteConfig } from '@/lib/config/site.config';
import { cn } from '@/lib/utils';
import { heroSlides, heroStats, trustPoints } from '../data/landing.data';

const INTERVAL_MS = 3000;
const TRUST_ICONS = [ShieldCheck, CircleCheck, Truck];

export default function HeroSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || reduceMotion) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % heroSlides.length), INTERVAL_MS);
    return () => clearInterval(t);
  }, [paused]);

  const slide = heroSlides[index];

  return (
    <section className="overflow-hidden bg-primary">
      <div
        className="container-site grid gap-10 py-10 sm:py-14 lg:grid-cols-2 lg:items-stretch lg:gap-12 lg:py-20"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        <div className="flex flex-col justify-center">
          <div className="grid">
            {heroSlides.map((s, i) => (
              <p
                key={s.audience}
                aria-hidden={i !== index}
                className={cn(
                  'f1-b col-start-1 row-start-1 inline-flex w-fit items-center gap-1.5 self-start rounded-full bg-cream px-3 py-1 tracking-wide text-text uppercase',
                  i === index ? 'animate-in duration-500 fade-in' : 'invisible',
                )}
              >
                <Leaf className="size-3.5 shrink-0 text-primary" aria-hidden />
                {s.tag}
              </p>
            ))}
          </div>

          <div
            role="tablist"
            aria-label="Choose your audience"
            className="mt-4 flex flex-wrap gap-1.5 sm:gap-2"
          >
            {heroSlides.map((s, i) => (
              <button
                key={s.audience}
                type="button"
                role="tab"
                id={`hero-tab-${i}`}
                aria-selected={i === index}
                aria-controls="hero-panel"
                onClick={() => setIndex(i)}
                className={cn(
                  'f1-m shrink-0 rounded-full px-3 py-1.5 transition-colors sm:px-3.5 sm:text-sm',
                  i === index
                    ? 'bg-white/20 text-white'
                    : 'bg-white/10 text-white/60 hover:bg-white/15 hover:text-white/80',
                )}
              >
                {s.audience}
              </button>
            ))}
          </div>

          <div
            id="hero-panel"
            role="tabpanel"
            aria-labelledby={`hero-tab-${index}`}
            aria-live="polite"
            className="mt-6 grid"
          >
            {heroSlides.map((s, i) => (
              <div
                key={s.audience}
                aria-hidden={i !== index}
                className={cn(
                  'col-start-1 row-start-1 space-y-5',
                  i === index
                    ? 'animate-in duration-500 fade-in slide-in-from-bottom-3'
                    : 'invisible',
                )}
              >
                {i === index ? (
                  <h1 className="h1-b max-w-xl tracking-tight text-white">{s.title}</h1>
                ) : (
                  <p className="h1-b max-w-xl tracking-tight text-white">{s.title}</p>
                )}
                <p className="b1-r max-w-md text-white/75 sm:text-[17px] sm:leading-7">{s.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <AppButton
              variant="gold"
              size="lg"
              href={slide.cta.href}
              endIcon={<ArrowRight />}
              className="h-14 px-7 text-[17px]"
            >
              {slide.cta.label}
            </AppButton>
            <AppButton
              variant="inverse"
              size="lg"
              href="/how-it-works"
              className="h-14 border-white/30 px-7 text-[17px]"
            >
              How It Works
            </AppButton>
          </div>

          <div className="mt-8 flex items-center gap-1.5" aria-hidden>
            {heroSlides.map((s, i) => (
              <button
                key={s.audience}
                type="button"
                tabIndex={-1}
                onClick={() => setIndex(i)}
                className={cn(
                  'h-1.5 rounded-full transition-all duration-300',
                  i === index ? 'w-7 bg-white' : 'w-1.5 bg-white/40 hover:bg-white/60',
                )}
              />
            ))}
          </div>

          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
            {heroStats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="num h4-b text-white">{s.value}</dd>
                <dd className="f1-r text-white/60">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-app-radius bg-primary-dark sm:aspect-[5/4] lg:aspect-auto lg:min-h-[640px]">
          {heroSlides.map((s, i) => (
            <Image
              key={s.audience}
              src={s.photo.src}
              alt={s.photo.alt}
              fill
              preload={i === 0}
              loading="eager"
              quality={90}
              sizes="(min-width: 1280px) 600px, (min-width: 1024px) 46vw, 100vw"
              style={{ objectPosition: s.photo.position }}
              aria-hidden={i !== index}
              className={cn(
                'object-cover transition-opacity duration-700 ease-out',
                i === index ? 'opacity-100' : 'opacity-0',
              )}
            />
          ))}

          <span className="f1-b absolute top-4 right-4 inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 tracking-wide text-primary uppercase shadow-xs backdrop-blur">
            <ShieldCheck className="size-3.5" aria-hidden />
            {siteConfig.verifiedLabel}
          </span>

          <div
            key={`farmer-${index}`}
            className="absolute bottom-4 left-4 inline-flex max-w-[calc(100%-2rem)] animate-in items-center gap-2.5 rounded-full bg-white/95 py-1.5 pr-4 pl-1.5 shadow-sm backdrop-blur duration-500 fade-in slide-in-from-bottom-2"
          >
            <Image
              src={slide.farmer.avatar}
              alt=""
              width={36}
              height={36}
              className="size-9 shrink-0 rounded-full object-cover"
            />
            <div className="min-w-0">
              <p className="b2-b truncate text-text">{slide.farmer.name}</p>
              <p className="f1-r truncate text-ts">{slide.farmer.location}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-soil">
        <ul className="container-site mx-auto flex w-fit flex-col gap-2.5 py-4 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-10 sm:gap-y-3">
          {trustPoints.map((label, i) => {
            const Icon = TRUST_ICONS[i];
            return (
              <li key={label} className="b2-m flex items-center gap-2.5 text-white/75">
                <Icon className="size-4 shrink-0 text-secondary" aria-hidden />
                {label}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
