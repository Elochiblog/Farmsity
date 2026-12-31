'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { ArrowRight, Pause, Play } from 'lucide-react';
import AppButton from '@/components/AppButton';
import { cn } from '@/lib/utils';
import { heroSlides } from '../data/landing.data';

const INTERVAL_MS = 6000;
const COUNT = heroSlides.length;
/** Horizontal finger travel (px) that counts as a swipe */
const SWIPE_PX = 50;

const MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const subscribeMotion = (onChange: () => void) => {
  const mq = window.matchMedia(MOTION_QUERY);
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
};
const prefersReducedMotion = () => window.matchMedia(MOTION_QUERY).matches;

/**
 * The homepage slider: one full-width photo per audience (restaurants, farmers, homes), each with a
 * headline, one line and one button. Moves every 6 seconds, pauses on hover or focus (and has a
 * pause button), swipes on phones, and stays still for people who ask for reduced motion.
 */
export default function HeroSection() {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [stopped, setStopped] = useState(false);
  const reduceMotion = useSyncExternalStore(subscribeMotion, prefersReducedMotion, () => false);

  const playing = !hovered && !stopped && !reduceMotion;
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % COUNT), INTERVAL_MS);
    return () => clearInterval(t);
    // Restart the timer after a manual change so the new slide gets its full time
  }, [playing, index]);

  const go = (step: number) => setIndex((i) => (i + step + COUNT) % COUNT);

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
      aria-label="Farmsity for restaurants, farmers and homes"
      className="relative isolate overflow-hidden bg-primary text-white"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={() => setHovered(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* All slides share one grid cell, so the hero keeps the height of the tallest slide */}
      <div className="grid">
        {heroSlides.map((s, i) => {
          const active = i === index;
          const Heading = i === 0 ? 'h1' : 'h2';
          return (
            <div
              key={s.audience}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${COUNT}`}
              aria-hidden={!active}
              inert={!active}
              className={cn(
                'relative col-start-1 row-start-1 transition-opacity duration-700',
                active ? 'opacity-100' : 'invisible opacity-0',
              )}
            >
              <Image
                src={s.photo.src!}
                alt={s.photo.label}
                fill
                preload={i === 0}
                quality={85}
                sizes="100vw"
                style={{ objectPosition: s.photo.position }}
                className="-z-10 object-cover"
              />
              {/* Farm-green gradient from the left keeps the white text readable on any photo */}
              <div
                aria-hidden
                className="absolute inset-0 -z-10 bg-gradient-to-t from-primary via-primary/85 to-primary/30 sm:bg-gradient-to-r sm:from-primary sm:via-primary/80 sm:to-transparent"
              />
              <div className="container-site flex min-h-[34rem] flex-col justify-end pt-40 pb-24 sm:min-h-[36rem] sm:justify-center sm:py-24 lg:min-h-[40rem]">
                <div className="max-w-xl">
                  <Heading className="h1-b tracking-tight text-balance lg:text-[3.5rem]">
                    {s.title}
                  </Heading>
                  <p className="b1-r mt-5 max-w-lg text-white/90 sm:text-lg sm:leading-8">
                    {s.body}
                  </p>
                  <AppButton
                    variant="gold"
                    size="lg"
                    href={s.cta.href}
                    endIcon={<ArrowRight />}
                    className="mt-7 w-full sm:mt-8 sm:h-14 sm:w-auto sm:px-7 sm:text-lg"
                  >
                    {s.cta.label}
                  </AppButton>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="absolute inset-x-0 bottom-0">
        <div className="container-site flex items-center gap-3 pb-7 sm:pb-9">
          <div className="flex items-center gap-1" role="group" aria-label="Choose a slide">
            {heroSlides.map((s, i) => (
              <button
                key={s.audience}
                type="button"
                aria-label={`Slide ${i + 1}: ${s.cta.label}`}
                aria-current={i === index ? 'true' : undefined}
                onClick={() => setIndex(i)}
                className="group flex size-6 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              >
                <span
                  className={cn(
                    'h-2 rounded-full bg-white transition-all duration-300',
                    i === index ? 'w-6' : 'w-2 opacity-55 group-hover:opacity-90',
                  )}
                />
              </button>
            ))}
          </div>
          {!reduceMotion && (
            <button
              type="button"
              aria-label={stopped ? 'Play the slides' : 'Pause the slides'}
              onClick={() => setStopped((v) => !v)}
              className="flex size-7 cursor-pointer items-center justify-center rounded-full text-white/75 outline-none hover:text-white focus-visible:ring-2 focus-visible:ring-white/70 [&_svg]:size-3.5"
            >
              {stopped ? <Play aria-hidden /> : <Pause aria-hidden />}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
