'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { homeData } from '@/data/homeData';
import { Button } from '@/components/ui/Button';

const AUTO_ADVANCE_MS = 5500;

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
  const currentNumber = String(activeIndex + 1).padStart(2, '0');
  const totalNumber = String(slides.length).padStart(2, '0');

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured Commissions"
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') goToPrev();
        if (event.key === 'ArrowRight') goToNext();
      }}
      className="relative min-h-[76vh] lg:min-h-[84vh] w-full overflow-hidden bg-[#191C20] flex items-center isolate"
    >
      {/* Background Slides (all eager-loaded for instant crossfade) */}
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

      {/* Editorial Multi-Stop Gradient Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-20 bg-gradient-to-r from-black/75 via-black/48 to-black/28 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-20 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none"
      />

      {/* Side Prev / Next Arrows (Desktop & Tablet) */}
      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={goToPrev}
            onMouseEnter={() => setIsControlPaused(true)}
            onMouseLeave={() => setIsControlPaused(false)}
            aria-label="Previous hero slide"
            className="hidden md:inline-flex items-center justify-center w-12 h-12 absolute left-4 xl:left-8 top-1/2 -translate-y-1/2 z-40 border border-white/30 bg-[#191C20]/65 backdrop-blur-sm text-[#FAF9F6] hover:border-[#C69749] hover:bg-[#C69749] hover:text-[#1C1B1A] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={goToNext}
            onMouseEnter={() => setIsControlPaused(true)}
            onMouseLeave={() => setIsControlPaused(false)}
            aria-label="Next hero slide"
            className="hidden md:inline-flex items-center justify-center w-12 h-12 absolute right-4 xl:right-8 top-1/2 -translate-y-1/2 z-40 border border-white/30 bg-[#191C20]/65 backdrop-blur-sm text-[#FAF9F6] hover:border-[#C69749] hover:bg-[#C69749] hover:text-[#1C1B1A] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </>
      )}

      {/* Foreground Slide Content */}
      <div className="relative z-30 w-full max-w-7xl mx-auto px-5 sm:px-6 md:px-16 xl:px-20 pt-20 pb-28 lg:py-28">
        <div
          key={currentSlide.id}
          onMouseEnter={() => setIsControlPaused(true)}
          onMouseLeave={() => setIsControlPaused(false)}
          className="max-w-3xl animate-hero-fade"
          aria-live="polite"
        >
          <p className="text-xs uppercase tracking-[0.26em] text-[#C69749] font-medium mb-4">
            {currentSlide.kicker}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-[64px] font-normal text-[#FAF9F6] leading-[1.08] mb-6">
            {currentSlide.headline}
          </h1>
          <p className="text-base sm:text-lg text-[#EAE5DD] leading-relaxed max-w-2xl mb-9">
            {currentSlide.subheadline}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Button
              href={currentSlide.primaryCtaHref}
              variant="primary"
              size="lg"
              className="bg-[#C69749] border-[#C69749] text-[#1C1B1A] hover:bg-[#B89768] hover:border-[#B89768] font-semibold"
            >
              <span>{currentSlide.primaryCtaLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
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

      {/* Bottom Controls: Dot Indicators, Slide Counter & Mobile Prev/Next */}
      {slides.length > 1 && (
        <div
          onMouseEnter={() => setIsControlPaused(true)}
          onMouseLeave={() => setIsControlPaused(false)}
          className="absolute inset-x-0 bottom-6 sm:bottom-8 z-40"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-16 xl:px-20 flex items-center justify-between gap-6">
            {/* Dot Indicators + Numeric Progress */}
            <div className="flex items-center gap-5">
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
                        className={`block h-2.5 rounded-full transition-all duration-300 ${
                          isActive
                            ? 'w-8 bg-[#C69749]'
                            : 'w-2.5 bg-white/45 group-hover:bg-white/80'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <span className="text-xs tracking-[0.2em] text-[#FAF9F6]/80 tabular-nums">
                {currentNumber} / {totalNumber}
              </span>
            </div>

            {/* Mobile Prev / Next Arrows */}
            <div className="flex md:hidden items-center gap-2">
              <button
                type="button"
                onClick={goToPrev}
                aria-label="Previous slide"
                className="inline-flex items-center justify-center w-10 h-10 border border-white/30 bg-black/40 text-[#FAF9F6] hover:border-[#C69749] hover:text-[#C69749] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goToNext}
                aria-label="Next slide"
                className="inline-flex items-center justify-center w-10 h-10 border border-white/30 bg-black/40 text-[#FAF9F6] hover:border-[#C69749] hover:text-[#C69749] transition-colors cursor-pointer"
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
