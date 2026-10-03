"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { heroSlides } from "../data";
import { cn } from "@/lib/utils";

const INTERVAL_MS = 4500;

export function HeroRotator() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % heroSlides.length), INTERVAL_MS);
    return () => clearInterval(t);
  }, [paused]);

  const slide = heroSlides[index];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      className="space-y-6"
    >
      {/* Audience tabs — also act as manual controls */}
      <div
        role="tablist"
        aria-label="Choose your audience"
        className="-mx-1 flex scrollbar-none gap-2 overflow-x-auto px-1"
      >
        {heroSlides.map((s, i) => (
          <button
            key={s.audience}
            role="tab"
            aria-selected={i === index}
            onClick={() => setIndex(i)}
            className={cn(
              "f1-b shrink-0 rounded-full px-3.5 py-1.5 transition-colors",
              i === index ? "bg-white text-primary" : "bg-white/10 text-white/80 hover:bg-white/20",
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
        <Button variant="gold" size="lg" asChild>
          <Link href={slide.cta.href}>
            {slide.cta.label}
            <ArrowRight />
          </Link>
        </Button>
        <Button variant="inverse" size="lg" asChild>
          <Link href="/how-it-works">How It Works</Link>
        </Button>
      </div>
    </div>
  );
}
