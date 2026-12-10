'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Box,
  Check,
  ChevronLeft,
  ChevronRight,
  Layers,
  Maximize2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import type { WardrobePillarIconName } from '@/types/content';
import { wardrobesData } from '@/data/wardrobesData';
import { testimonialsData } from '@/data/testimonialsData';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TestimonialCard } from '@/components/cards/TestimonialCard';
import { ConsultationBanner } from '@/components/shared/ConsultationBanner';

function renderPillarIcon(iconName: WardrobePillarIconName) {
  switch (iconName) {
    case 'shield':
      return <ShieldCheck className="w-5 h-5 text-[#DAA14C]" aria-hidden="true" />;
    case 'maximize':
      return <Maximize2 className="w-5 h-5 text-[#DAA14C]" aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className="w-5 h-5 text-[#DAA14C]" aria-hidden="true" />;
    case 'sliders':
      return (
        <SlidersHorizontal className="w-5 h-5 text-[#DAA14C]" aria-hidden="true" />
      );
    case 'layers':
      return <Layers className="w-5 h-5 text-[#DAA14C]" aria-hidden="true" />;
    case 'box':
      return <Box className="w-5 h-5 text-[#DAA14C]" aria-hidden="true" />;
  }
}

export function WardrobesLandingView() {
  const {
    slides,
    intro,
    categoriesSection,
    whyChooseSection,
    featuredSection,
    bespokeSection,
    reviewsSection,
  } = wardrobesData;

  const [slideIdx, setSlideIdx] = useState(0);
  const current = slides[slideIdx];
  const wardrobeReviews = testimonialsData.filter(
    (t) => t.category === 'Fitted Wardrobes'
  );

  return (
    <div className="bg-[#23262D]">
      {/* 1. Wardrobe Hero Carousel */}
      <section className="relative min-h-[620px] lg:min-h-[780px] w-full overflow-hidden flex items-center">
        <Image
          src={current.imageUrl}
          alt={current.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0e1013]/85 via-[#0e1013]/55 to-[#0e1013]/30"
        />

        <button
          type="button"
          onClick={() =>
            setSlideIdx((prev) => (prev - 1 + slides.length) % slides.length)
          }
          aria-label="Previous slide"
          className="hidden md:inline-flex items-center justify-center w-11 h-11 absolute left-6 top-1/2 -translate-y-1/2 z-20 border border-white/25 bg-[#23262D]/70 text-white hover:bg-[#DAA14C] hover:border-[#DAA14C] transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => setSlideIdx((prev) => (prev + 1) % slides.length)}
          aria-label="Next slide"
          className="hidden md:inline-flex items-center justify-center w-11 h-11 absolute right-6 top-1/2 -translate-y-1/2 z-20 border border-white/25 bg-[#23262D]/70 text-white hover:bg-[#DAA14C] hover:border-[#DAA14C] transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div className="relative z-10 max-w-[1290px] w-full mx-auto px-5 sm:px-8 pt-32 pb-20 lg:pt-40 lg:pb-24">
          {current.kicker && (
            <p className="text-[12px] uppercase tracking-[0.2em] text-[#DAA14C] font-bold mb-3">
              {current.kicker}
            </p>
          )}
          <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-bold text-white leading-[1.1] tracking-[-0.025em] max-w-3xl mb-5">
            {current.headline}
          </h1>
          <p className="text-base sm:text-lg text-[#E5E7EB] max-w-xl mb-8">
            {current.subheadline}
          </p>
          <Button href={current.primaryCtaHref} variant="primary" size="lg">
            {current.primaryCtaLabel}
          </Button>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSlideIdx(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-2.5 transition-all cursor-pointer ${
                idx === slideIdx ? 'w-8 bg-[#DAA14C]' : 'w-2.5 bg-white/40'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. 41 Years Intro */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className="max-w-[1290px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-4 lg:border-r lg:border-white/10 lg:pr-10">
              <span className="text-[76px] sm:text-[96px] font-extrabold leading-none text-[#DAA14C] tabular-nums">
                {intro.yearsNumber}
              </span>
              <p className="mt-3 text-lg sm:text-xl font-bold text-white leading-snug max-w-[230px]">
                {intro.yearsLabel}
              </p>
            </div>
            <div className="lg:col-span-8 space-y-5">
              <p className="text-[12px] uppercase tracking-[0.2em] text-[#DAA14C] font-bold">
                {intro.kicker}
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-[1.15]">
                {intro.title}
              </h2>
              <p className="text-[15px] sm:text-base text-[#C4C8CF] leading-relaxed max-w-3xl">
                {intro.description}
              </p>
              <div className="pt-2">
                <Button href={intro.ctaHref} variant="primary" size="md">
                  {intro.ctaLabel}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Four Wardrobe Category Cards */}
      <section
        className="py-16 lg:py-24 border-b border-white/10"
        style={{
          backgroundImage: `url(${categoriesSection.backgroundPatternUrl})`,
          backgroundPosition: 'top center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="max-w-[1290px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {categoriesSection.items.map((cat) => (
              <Link
                key={cat.title}
                href={cat.href}
                className="group relative aspect-[16/10] w-full overflow-hidden bg-[#30373E] border border-white/10 hover:border-[#DAA14C] transition-colors"
              >
                <Image
                  src={cat.imageUrl}
                  alt={cat.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#14171c]/90 via-[#14171c]/45 to-[#14171c]/20"
                />
                <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-[#E5E7EB] max-w-md mb-4">
                    {cat.description}
                  </p>
                  <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#DAA14C]">
                    <span>{categoriesSection.exploreLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Kudos — 6 Pillars */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className="max-w-[1290px] mx-auto px-5 sm:px-8">
          <SectionHeading
            eyebrow={whyChooseSection.eyebrow}
            title={whyChooseSection.title}
            align="center"
            theme="dark"
            className="mb-12 lg:mb-14"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseSection.pillars.map((item) => (
              <div
                key={item.title}
                className="bg-[#30373E] border border-white/10 p-7 hover:border-[#DAA14C] transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-[#32343B] border border-white/10 flex items-center justify-center mb-5">
                  {renderPillarIcon(item.iconName)}
                </div>
                <h3 className="text-lg font-bold text-white mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-[#C4C8CF] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Exquisite Wardrobe Designs */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className="max-w-[1290px] mx-auto px-5 sm:px-8">
          <SectionHeading
            eyebrow={featuredSection.eyebrow}
            title={featuredSection.title}
            align="center"
            theme="dark"
            className="mb-12 lg:mb-14"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {featuredSection.designs.map((design) => (
              <Link
                key={design.title}
                href={design.href}
                className="group bg-[#30373E] border border-white/10 hover:border-[#DAA14C] transition-colors flex flex-col"
              >
                <div className="relative aspect-[850/520] w-full overflow-hidden">
                  <Image
                    src={design.imageUrl}
                    alt={design.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#DAA14C] font-bold mb-2">
                    {design.tag}
                  </p>
                  <h3 className="text-lg font-bold text-white leading-snug group-hover:text-[#DAA14C] transition-colors">
                    {design.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Bespoke Wardrobes CTA Block */}
      <section className="bg-[#30373E] py-16 lg:py-24 border-b border-white/10">
        <div className="max-w-[1290px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 relative aspect-[16/11] w-full overflow-hidden border border-white/10">
              <Image
                src={bespokeSection.imageUrl}
                alt={bespokeSection.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-6 space-y-5">
              <p className="text-[12px] uppercase tracking-[0.2em] text-[#DAA14C] font-bold">
                {bespokeSection.eyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white leading-[1.15]">
                {bespokeSection.title}
              </h2>
              <ul className="space-y-2.5 text-sm text-[#D1D5DB]">
                {bespokeSection.bulletPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#DAA14C] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2 flex flex-wrap gap-4">
                <Button
                  href={bespokeSection.primaryCtaHref}
                  variant="primary"
                  size="lg"
                >
                  {bespokeSection.primaryCtaLabel}
                </Button>
                <Button
                  href={bespokeSection.secondaryCtaHref}
                  variant="outline"
                  tone="dark"
                  size="lg"
                >
                  {bespokeSection.secondaryCtaLabel}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Wardrobe Client Testimonials */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className="max-w-[1290px] mx-auto px-5 sm:px-8">
          <SectionHeading
            eyebrow={reviewsSection.eyebrow}
            title={reviewsSection.title}
            align="center"
            theme="dark"
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {wardrobeReviews.slice(0, 3).map((review) => (
              <TestimonialCard key={review.id} testimonial={review} theme="dark" />
            ))}
          </div>
        </div>
      </section>

      <ConsultationBanner />
    </div>
  );
}
