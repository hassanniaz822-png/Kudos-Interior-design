import { Quote, Star } from 'lucide-react';
import type { TestimonialItem } from '@/types/content';

interface TestimonialCardProps {
  testimonial: TestimonialItem;
  theme?: 'light' | 'dark';
}

export function TestimonialCard({
  testimonial,
  theme = 'light',
}: TestimonialCardProps) {
  const isDark = theme === 'dark';

  return (
    <article
      className={`h-full flex flex-col justify-between border p-7 lg:p-9 ${
        isDark
          ? 'bg-[#30373E] border-white/10'
          : 'bg-white border-[#E8E8E8] shadow-sm'
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-4 mb-5">
          <div
            className="flex items-center gap-1"
            aria-label={`Rated ${testimonial.rating} out of 5 stars`}
          >
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index}
                className={`w-4 h-4 ${
                  index < testimonial.rating
                    ? 'fill-[#DAA14C] text-[#DAA14C]'
                    : isDark
                      ? 'text-white/20'
                      : 'text-[#E8E8E8]'
                }`}
                aria-hidden="true"
              />
            ))}
          </div>

          <Quote
            className="w-6 h-6 text-[#DAA14C]/80 shrink-0"
            aria-hidden="true"
          />
        </div>

        <blockquote
          className={`text-[15px] sm:text-base leading-relaxed ${
            isDark ? 'text-[#E5E7EB]' : 'text-[#535353]'
          }`}
        >
          &ldquo;{testimonial.quote}&rdquo;
        </blockquote>
      </div>

      <footer
        className={`mt-7 pt-5 border-t ${
          isDark ? 'border-white/10' : 'border-[#E8E8E8]'
        }`}
      >
        <p
          className={`text-base font-bold ${
            isDark ? 'text-white' : 'text-[#202020]'
          }`}
        >
          {testimonial.clientName}
        </p>
        <p
          className={`text-xs mt-1 ${
            isDark ? 'text-[#9B9B9B]' : 'text-[#535353]'
          }`}
        >
          {testimonial.location}
        </p>
        <p className="text-[11px] uppercase tracking-[0.16em] text-[#DAA14C] font-bold mt-2">
          {testimonial.projectType}
        </p>
      </footer>
    </article>
  );
}
