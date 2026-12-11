'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { homeData } from '@/data/homeData';
import type { HeroSlide } from '@/types/content';
import { Button } from '@/components/ui/Button';

const AUTO_ADVANCE_MS = 6000;

export function HeroSection({
  slides: propSlides,
}: {
  slides?: HeroSlide[];
} = {}) {
  const slides =
    propSlides && propSlides.length > 0 ? propSlides : homeData.heroSlides;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isControlPaused, setIsControlPaused] = useState(false);

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (isControlPaused || slides.length <= 1) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setTimeout(goToNext, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, isControlPaused, slides.length, goToNext]);

  const currentSlide = slides[activeIndex];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Kudos Interior Designs Showcase"
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') goToPrev();
        if (event.key === 'ArrowRight') goToNext();
      }}
      className="relative min-h-[650px] lg:min-h-[840px] w-full overflow-hidden bg-[#23262D] flex items-center isolate"
    >
      {/* Background Slides */}
      {slides.map((slide, index) => {
        const isActive = index === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-all duration-1000 ease-out will-change-[opacity,transform] ${
              isActive
                ? 'opacity-100 scale-100 z-10'
                : 'opacity-0 scale-[1.03] z-0 pointer-events-none'
            }`}
          >
            <Image
              src={slide.imageUrl}
              alt={slide.imageAlt}
              fill
              priority={index === 0}
              loading="eager"
              sizes="100vw"
              className="object-cover"
            />
          </div>
        );
      })}

      {/* Balanced Dark Gradient / Scrim for Centered Typography Legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-20 bg-[#0e1013]/45 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-20 bg-gradient-to-b from-[#0e1013]/60 via-[#0e1013]/25 to-[#23262D]/85 pointer-events-none"
      />

      {/* Side Prev / Next Arrows */}
      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={goToPrev}
            onMouseEnter={() => setIsControlPaused(true)}
            onMouseLeave={() => setIsControlPaused(false)}
            aria-label="Previous hero slide"
            className="hidden md:inline-flex items-center justify-center w-11 h-11 absolute left-4 xl:left-8 top-1/2 -translate-y-1/2 z-40 border border-white/25 bg-[#23262D]/70 text-white hover:border-[#DAA14C] hover:bg-[#DAA14C] hover:text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={goToNext}
            onMouseEnter={() => setIsControlPaused(true)}
            onMouseLeave={() => setIsControlPaused(false)}
            aria-label="Next hero slide"
            className="hidden md:inline-flex items-center justify-center w-11 h-11 absolute right-4 xl:right-8 top-1/2 -translate-y-1/2 z-40 border border-white/25 bg-[#23262D]/70 text-white hover:border-[#DAA14C] hover:bg-[#DAA14C] hover:text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </>
      )}

      {/* Centered Foreground Slide Content */}
      <div className="relative z-30 w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-16 pt-32 pb-28 lg:pt-40 lg:pb-32">
        <div
          key={currentSlide.id}
          onMouseEnter={() => setIsControlPaused(true)}
          onMouseLeave={() => setIsControlPaused(false)}
          className="max-w-4xl mx-auto text-center animate-hero-fade"
          aria-live="polite"
        >
          {currentSlide.kicker && (
            <p className="text-[12px] sm:text-[13px] uppercase tracking-[0.2em] text-[#DAA14C] font-bold mb-4">
              {currentSlide.kicker}
            </p>
          )}
          <h1 className="text-[32px] sm:text-[46px] lg:text-[58px] font-bold text-white leading-[1.12] tracking-[-0.025em] mb-5 drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]">
            {currentSlide.headline}
          </h1>
          <p className="text-[15px] sm:text-[18px] text-white/90 leading-relaxed max-w-2xl mx-auto mb-9 drop-shadow-[0_1px_8px_rgba(0,0,0,0.35)]">
            {currentSlide.subheadline}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              href={currentSlide.primaryCtaHref}
              variant="outline"
              tone="dark"
              size="lg"
              className="group/cta border-white/85 bg-black/20 backdrop-blur-[2px] text-white hover:bg-[#DAA14C] hover:border-[#DAA14C] hover:text-white px-5 py-3.5 sm:px-8 sm:py-4 text-[11px] sm:text-[12px] max-w-full whitespace-normal sm:whitespace-nowrap text-center"
            >
              <span>{currentSlide.primaryCtaLabel}</span>
              <ChevronRight
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/cta:translate-x-0.5"
                aria-hidden="true"
              />
            </Button>

            {currentSlide.secondaryCtaLabel && currentSlide.secondaryCtaHref && (
              <Button
                href={currentSlide.secondaryCtaHref}
                variant="outline"
                tone="dark"
                size="lg"
                className="px-5 py-3.5 sm:px-8 sm:py-4 text-[11px] sm:text-[12px] max-w-full whitespace-normal sm:whitespace-nowrap text-center"
              >
                <span>{currentSlide.secondaryCtaLabel}</span>
                <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Bottom-Center Pagination Indicators (Elongated Pill Active, Smaller Dots Inactive) */}
      {slides.length > 1 && (
        <div
          onMouseEnter={() => setIsControlPaused(true)}
          onMouseLeave={() => setIsControlPaused(false)}
          className="absolute inset-x-0 bottom-7 sm:bottom-8 z-40"
        >
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-16 flex flex-col items-center justify-center gap-4">
            <div
              className="flex items-center justify-center gap-2.5"
              role="tablist"
              aria-label="Hero slide selector"
            >
              {slides.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View slide ${index + 1}: ${slide.headline}`}
                    onClick={() => setActiveIndex(index)}
                    className="p-1.5 -m-1.5 cursor-pointer group"
                  >
                    <span
                      className={`block h-2 rounded-full transition-all duration-300 ${
                        isActive
                          ? 'w-8 bg-[#DAA14C]'
                          : 'w-2 bg-white/45 group-hover:bg-white/85'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex md:hidden items-center justify-center gap-3">
              <button
                type="button"
                onClick={goToPrev}
                aria-label="Previous slide"
                className="inline-flex items-center justify-center w-9 h-9 border border-white/25 bg-[#23262D]/80 text-white hover:border-[#DAA14C] hover:text-[#DAA14C] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goToNext}
                aria-label="Next slide"
                className="inline-flex items-center justify-center w-9 h-9 border border-white/25 bg-[#23262D]/80 text-white hover:border-[#DAA14C] hover:text-[#DAA14C] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
