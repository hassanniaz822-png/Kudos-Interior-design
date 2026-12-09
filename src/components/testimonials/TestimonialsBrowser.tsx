'use client';

import { useMemo, useState } from 'react';
import { Star } from 'lucide-react';
import type {
  ProjectCategory,
  TestimonialItem,
  TestimonialsPageCopy,
} from '@/types/content';
import { TestimonialCard } from '@/components/cards/TestimonialCard';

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

  const filteredTestimonials = useMemo(() => {
    if (activeCategory === 'ALL') return testimonials;
    return testimonials.filter((item) => item.category === activeCategory);
  }, [testimonials, activeCategory]);

  const averageRating = useMemo(() => {
    if (testimonials.length === 0) return '0.0';
    const total = testimonials.reduce((sum, item) => sum + item.rating, 0);
    return (total / testimonials.length).toFixed(1);
  }, [testimonials]);

  return (
    <div className="space-y-12">
      {/* Client Satisfaction Summary Strip */}
      <div className="bg-surface border border-border-subtle p-7 sm:p-9 grid grid-cols-1 sm:grid-cols-3 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-border-subtle">
        <div className="sm:pr-6">
          <p className="text-[11px] uppercase tracking-[0.2em] text-text-muted font-medium mb-2">
            {copy.summaryLabels.averageRatingLabel}
          </p>
          <div className="flex items-center gap-3">
            <span className="font-serif text-3xl sm:text-4xl text-text-primary tabular-nums">
              {averageRating} / 5.0
            </span>
            <div className="flex items-center gap-0.5" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  className="w-4 h-4 fill-[#B89768] text-[#B89768]"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="pt-5 sm:pt-0 sm:px-6">
          <p className="text-[11px] uppercase tracking-[0.2em] text-text-muted font-medium mb-2">
            {copy.summaryLabels.totalReviewsLabel}
          </p>
          <p className="font-serif text-3xl sm:text-4xl text-text-primary tabular-nums">
            {testimonials.length}
          </p>
        </div>

        <div className="pt-5 sm:pt-0 sm:pl-6">
          <p className="text-[11px] uppercase tracking-[0.2em] text-text-muted font-medium mb-2">
            {copy.summaryLabels.recommendationLabel}
          </p>
          <p className="font-serif text-3xl sm:text-4xl text-accent-gold-hover tabular-nums">
            {copy.summaryLabels.recommendationValue}
          </p>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter client reviews by project discipline"
        className="flex flex-wrap items-center gap-2.5 pb-8 border-b border-border-subtle"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeCategory === 'ALL'}
          onClick={() => setActiveCategory('ALL')}
          className={`px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer tabular-nums ${
            activeCategory === 'ALL'
              ? 'bg-text-primary text-surface border border-text-primary'
              : 'bg-surface text-text-muted border border-border-subtle hover:border-text-primary hover:text-text-primary'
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
              className={`px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer tabular-nums ${
                isActive
                  ? 'bg-text-primary text-surface border border-text-primary'
                  : 'bg-surface text-text-muted border border-border-subtle hover:border-text-primary hover:text-text-primary'
              }`}
            >
              {category} ({count})
            </button>
          );
        })}
      </div>

      {/* Testimonials Grid */}
      {filteredTestimonials.length === 0 ? (
        <div className="bg-surface border border-border-subtle p-12 text-center text-text-muted">
          {copy.emptyStateMessage}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredTestimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      )}
    </div>
  );
}
