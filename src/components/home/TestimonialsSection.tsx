import { ArrowRight } from 'lucide-react';
import { homeData } from '@/data/homeData';
import { testimonialsData } from '@/data/testimonialsData';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TestimonialCard } from '@/components/cards/TestimonialCard';
import { Button } from '@/components/ui/Button';

export function TestimonialsSection() {
  const { testimonialsIntro } = homeData;
  const featuredTestimonials = testimonialsData.slice(0, 3);

  return (
    <section className="bg-bg-secondary py-20 lg:py-28 border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 xl:px-10">
        <SectionHeading
          eyebrow={testimonialsIntro.kicker}
          title={testimonialsIntro.title}
          subtitle={testimonialsIntro.subtitle}
          align="center"
          theme="light"
          className="mb-14 lg:mb-16"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {featuredTestimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>

        {testimonialsIntro.ctaLabel && testimonialsIntro.ctaHref && (
          <div className="mt-12 lg:mt-14 text-center">
            <Button
              href={testimonialsIntro.ctaHref}
              variant="outline"
              size="md"
            >
              <span>{testimonialsIntro.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
