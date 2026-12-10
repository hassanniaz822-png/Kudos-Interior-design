'use client';

import { useMemo, useState } from 'react';
import type {
  ProjectCategory,
  TestimonialItem,
  TestimonialsPageCopy,
} from '@/types/content';
import { TestimonialCard } from '@/components/cards/TestimonialCard';
import { Button } from '@/components/ui/Button';

interface TestimonialsBrowserProps {
  testimonials: TestimonialItem[];
  copy: TestimonialsPageCopy;
}

type CategoryFilter = 'ALL' | ProjectCategory;

export function TestimonialsBrowser({
  testimonials,
  copy,
}: TestimonialsBrowserProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('ALL');

  const categories = useMemo(() => {
    const seen = new Set<ProjectCategory>();
    for (const item of testimonials) {
      seen.add(item.category);
    }
    return Array.from(seen);
  }, [testimonials]);

  const kitchenReviews = useMemo(
    () => testimonials.filter((item) => item.category === 'Kitchens'),
    [testimonials]
  );

  const wardrobeReviews = useMemo(
    () => testimonials.filter((item) => item.category === 'Fitted Wardrobes'),
    [testimonials]
  );

  const filteredTestimonials = useMemo(() => {
    if (activeCategory === 'ALL') return testimonials;
    return testimonials.filter((item) => item.category === activeCategory);
  }, [testimonials, activeCategory]);

  return (
    <div className="space-y-12">
      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter client reviews by category"
        className="flex flex-wrap items-center gap-2.5 pb-7 border-b border-[#E8E8E8]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeCategory === 'ALL'}
          onClick={() => setActiveCategory('ALL')}
          className={`px-5 py-2.5 text-xs uppercase tracking-[0.14em] font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            activeCategory === 'ALL'
              ? 'bg-[#DAA14C] text-white border border-[#DAA14C]'
              : 'bg-white text-[#535353] border border-[#E8E8E8] hover:border-[#DAA14C] hover:text-[#202020]'
          }`}
        >
          {copy.allFilterLabel} ({testimonials.length})
        </button>

        {categories.map((category) => {
          const isActive = activeCategory === category;
          const count = testimonials.filter(
            (item) => item.category === category
          ).length;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 text-xs uppercase tracking-[0.14em] font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#DAA14C] text-white border border-[#DAA14C]'
                  : 'bg-white text-[#535353] border border-[#E8E8E8] hover:border-[#DAA14C] hover:text-[#202020]'
              }`}
            >
              {category} ({count})
            </button>
          );
        })}
      </div>

      {/* Grouped View for All Reviews matching original Kudos Testimonials page */}
      {activeCategory === 'ALL' ? (
        <div className="space-y-16">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#202020] mb-7 pb-3 border-b border-[#E8E8E8]">
              {copy.kitchensHeading}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {kitchenReviews.map((testimonial) => (
                <TestimonialCard key={testimonial.id} testimonial={testimonial} />
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#202020] mb-7 pb-3 border-b border-[#E8E8E8]">
              {copy.wardrobesHeading}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {wardrobeReviews.map((testimonial) => (
                <TestimonialCard key={testimonial.id} testimonial={testimonial} />
              ))}
            </div>
          </div>
        </div>
      ) : filteredTestimonials.length === 0 ? (
        <div className="bg-[#F8F8F8] border border-[#E8E8E8] p-12 text-center text-[#535353]">
          {copy.emptyStateMessage}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredTestimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      )}

      {/* Bottom Craftsmanship Note from Reference Testimonials Page */}
      <div className="bg-[#F8F8F8] border border-[#E8E8E8] p-8 sm:p-10 lg:p-12 mt-8">
        <p className="text-[12px] uppercase tracking-[0.2em] text-[#DAA14C] font-bold mb-2">
          {copy.bottomCtaKicker}
        </p>
        <h3 className="text-2xl sm:text-3xl font-bold text-[#202020] mb-4">
          {copy.bottomCtaTitle}
        </h3>
        <p className="text-[15px] text-[#535353] leading-relaxed max-w-3xl mb-6">
          {copy.bottomCtaBody}
        </p>
        <Button href={copy.bottomCtaHref} variant="primary" size="md">
          {copy.bottomCtaLabel}
        </Button>
      </div>
    </div>
  );
}
