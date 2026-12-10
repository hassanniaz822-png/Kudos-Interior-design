'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { homeData } from '@/data/homeData';
import { Button } from '@/components/ui/Button';

const AUTO_ADVANCE_MS = 6000;

export function HeroSection() {
  const slides = homeData.heroSlides;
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

      {/* Dark Scrim for High Legibility matching RevSlider overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-20 bg-gradient-to-r from-[#0e1013]/85 via-[#0e1013]/55 to-[#0e1013]/35 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-20 bg-gradient-to-t from-[#23262D]/85 via-transparent to-black/35 pointer-events-none"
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

      {/* Foreground Slide Content */}
      <div className="relative z-30 w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-16 pt-32 pb-24 lg:pt-40 lg:pb-28">
        <div
          key={currentSlide.id}
          onMouseEnter={() => setIsControlPaused(true)}
          onMouseLeave={() => setIsControlPaused(false)}
          className="max-w-3xl animate-hero-fade"
          aria-live="polite"
        >
          {currentSlide.kicker && (
            <p className="text-[12px] sm:text-[13px] uppercase tracking-[0.2em] text-[#DAA14C] font-bold mb-4">
              {currentSlide.kicker}
            </p>
          )}
          <h1 className="text-[34px] sm:text-[48px] lg:text-[60px] font-bold text-white leading-[1.1] tracking-[-0.025em] mb-5">
            {currentSlide.headline}
          </h1>
          <p className="text-[15px] sm:text-lg text-[#E5E7EB] leading-relaxed max-w-2xl mb-8">
            {currentSlide.subheadline}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Button
              href={currentSlide.primaryCtaHref}
              variant="primary"
              size="lg"
            >
              <span>{currentSlide.primaryCtaLabel}</span>
            </Button>

            {currentSlide.secondaryCtaLabel && currentSlide.secondaryCtaHref && (
              <Button
                href={currentSlide.secondaryCtaHref}
                variant="outline"
                tone="dark"
                size="lg"
              >
                {currentSlide.secondaryCtaLabel}
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Slide Bullets */}
      {slides.length > 1 && (
        <div
          onMouseEnter={() => setIsControlPaused(true)}
          onMouseLeave={() => setIsControlPaused(false)}
          className="absolute inset-x-0 bottom-7 z-40"
        >
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-16 flex items-center justify-between gap-6">
            <div
              className="flex items-center gap-2.5"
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
                      className={`block h-2.5 transition-all duration-300 ${
                        isActive
                          ? 'w-8 bg-[#DAA14C]'
                          : 'w-2.5 bg-white/40 group-hover:bg-white/80'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex md:hidden items-center gap-2">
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
