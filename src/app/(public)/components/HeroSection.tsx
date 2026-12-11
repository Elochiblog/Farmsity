'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppPhotoSlot from '@/components/AppPhotoSlot';
import { siteConfig } from '@/lib/config/site.config';
import { cn } from '@/lib/utils';
import { heroSlides } from '../data/landing.data';

const INTERVAL_MS = 7000;
const COUNT = heroSlides.length;
/** Horizontal finger travel (px) that counts as a swipe */
const SWIPE_PX = 50;

/** Rotating hero — one slide per audience (food businesses, households, farmers). */
export default function HeroSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || reduceMotion) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % COUNT), INTERVAL_MS);
    return () => clearInterval(t);
    // Restart the timer after a manual change so the new slide gets its full time
  }, [paused, index]);

  const go = (step: number) => setIndex((i) => (i + step + COUNT) % COUNT);

  // Swipe between slides on touch screens (the arrow buttons are hidden on phones)
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    // Ignore mostly-vertical moves so page scrolling never changes the slide
    if (Math.abs(dx) < SWIPE_PX || Math.abs(dx) < Math.abs(t.clientY - start.y)) return;
    go(dx < 0 ? 1 : -1);
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Farmsity for each audience"
      className="overflow-hidden bg-primary-dark text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="container-site py-8 sm:py-12 lg:py-14">
        <div
          role="tablist"
          aria-label="Choose your audience"
          className="-mx-4 flex scrollbar-none gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:gap-3 sm:px-0"
        >
          {heroSlides.map((s, i) => (
            <button
              key={s.audience}
              type="button"
              role="tab"
              id={`hero-tab-${i}`}
              aria-selected={i === index}
              aria-controls={`hero-panel-${i}`}
              onClick={() => setIndex(i)}
              className={cn(
                'b2-m shrink-0 cursor-pointer rounded-full border px-4 py-2 whitespace-nowrap transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-white/40 sm:px-5 sm:py-2.5 sm:text-base',
                i === index
                  ? 'border-white bg-white text-primary-dark'
                  : 'border-secondary/50 text-white hover:border-secondary hover:bg-white/5',
              )}
            >
              {s.audience}
            </button>
          ))}
        </div>

        {/* All slides share one grid cell, so the hero keeps the height of the tallest slide */}
        <div
          className="mt-6 grid sm:mt-8 lg:mt-10"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {heroSlides.map((s, i) => {
            const active = i === index;
            const Heading = active ? 'h1' : 'p';
            return (
              <div
                key={s.audience}
                id={`hero-panel-${i}`}
                role="tabpanel"
                aria-labelledby={`hero-tab-${i}`}
                aria-hidden={!active}
                inert={!active}
                className={cn(
                  'col-start-1 row-start-1 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-12',
                  // opacity-0 too: buttons transition `visibility`, which would flash them on exit
                  active ? 'animate-in duration-500 fade-in' : 'invisible opacity-0',
                )}
              >
                <div className={cn(active && 'animate-in duration-500 slide-in-from-bottom-3')}>
                  <p className="b2-m tracking-wide text-secondary uppercase">{s.eyebrow}</p>
                  <Heading className="h1-b mt-4 max-w-2xl tracking-tight text-balance sm:mt-5 lg:text-[3.5rem]">
                    {s.title}
                  </Heading>
                  <p className="b1-r mt-5 max-w-xl text-white/85 sm:text-lg sm:leading-8">
                    {s.body}
                  </p>
                  <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
                    <AppButton
                      variant="gold"
                      size="lg"
                      href={s.cta.href}
                      endIcon={<ArrowRight />}
                      className="sm:h-14 sm:px-7 sm:text-lg"
                    >
                      {s.cta.label}
                    </AppButton>
                    {s.secondaryCta && (
                      <AppButton
                        variant="outline"
                        size="lg"
                        href={s.secondaryCta.href}
                        className="hidden border-white text-primary-dark hover:bg-cream sm:inline-flex sm:h-14 sm:px-7 sm:text-lg"
                      >
                        {s.secondaryCta.label}
                      </AppButton>
                    )}
                  </div>
                </div>

                <AppPhotoSlot
                  src={s.photo.src}
                  label={s.photo.label}
                  position={s.photo.position}
                  preload={i === 0}
                  eager
                  quality={90}
                  sizes="(min-width: 1280px) 600px, (min-width: 1024px) 46vw, 100vw"
                  className="order-first aspect-[5/3] w-full rounded-sm sm:aspect-[16/9] lg:order-last lg:aspect-[7/5]"
                />
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex items-center justify-between gap-4 lg:mt-10">
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="flex items-center gap-1.5" aria-hidden>
              {heroSlides.map((s, i) => (
                <button
                  key={s.audience}
                  type="button"
                  tabIndex={-1}
                  onClick={() => setIndex(i)}
                  className={cn(
                    'h-2 cursor-pointer rounded-full bg-secondary transition-all duration-300',
                    i === index ? 'w-6 sm:w-7' : 'w-2 opacity-60 hover:opacity-90',
                  )}
                />
              ))}
            </div>
            <div className="hidden items-center gap-3 sm:flex">
              <AppButton
                variant="ghost"
                size="icon"
                aria-label="Previous slide"
                onClick={() => go(-1)}
                className="rounded-full border border-secondary/50 text-white hover:bg-white/10 sm:size-12 [&_svg]:size-5"
              >
                <ChevronLeft />
              </AppButton>
              <AppButton
                variant="ghost"
                size="icon"
                aria-label="Next slide"
                onClick={() => go(1)}
                className="rounded-full border border-secondary/50 text-white hover:bg-white/10 sm:size-12 [&_svg]:size-5"
              >
                <ChevronRight />
              </AppButton>
            </div>
          </div>
          <p className="b2-m text-right sm:text-base">{siteConfig.slogan}</p>
        </div>
      </div>
    </section>
  );
}
