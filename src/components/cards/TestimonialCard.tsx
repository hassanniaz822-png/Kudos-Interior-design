import { Quote, Star } from 'lucide-react';
import type { TestimonialItem } from '@/types/content';

interface TestimonialCardProps {
  testimonial: TestimonialItem;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <article className="h-full flex flex-col justify-between bg-surface border border-border-subtle p-8 lg:p-10">
      <div>
        {/* Rating & Gold Quote Accent */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <div
            className="flex items-center gap-1"
            aria-label={`Rated ${testimonial.rating} out of 5 stars`}
          >
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index}
                className={`w-4 h-4 ${
                  index < testimonial.rating
                    ? 'fill-[#C69749] text-[#C69749]'
                    : 'text-border-subtle'
                }`}
                aria-hidden="true"
              />
            ))}
          </div>

          <Quote
            className="w-6 h-6 text-[#C69749]/75 shrink-0"
            aria-hidden="true"
          />
        </div>

        {/* Editorial Serif Quote */}
        <blockquote className="font-serif italic text-xl lg:text-[22px] text-text-primary leading-relaxed">
          &ldquo;{testimonial.quote}&rdquo;
        </blockquote>
      </div>

      {/* Attribution & Project Type */}
      <footer className="mt-8 pt-6 border-t border-border-subtle">
        <p className="text-sm font-medium text-text-primary">
          {testimonial.clientName}
        </p>
        <p className="text-xs text-text-muted mt-1">
          {testimonial.location}
          <span aria-hidden="true"> · </span>
          <span className="tabular-nums">{testimonial.completedDate}</span>
        </p>
        <p className="text-[11px] uppercase tracking-[0.18em] text-accent-gold-hover font-medium mt-3">
          {testimonial.projectType}
        </p>
      </footer>
    </article>
  );
}
