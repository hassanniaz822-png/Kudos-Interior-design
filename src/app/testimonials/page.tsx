import type { Metadata } from 'next';
import {
  testimonialsData,
  testimonialsPageCopy,
} from '@/data/testimonialsData';
import { PageHero } from '@/components/shared/PageHero';
import { TestimonialsBrowser } from '@/components/testimonials/TestimonialsBrowser';
import { ConsultationBanner } from '@/components/shared/ConsultationBanner';

export const metadata: Metadata = {
  title: testimonialsPageCopy.title,
  description: testimonialsPageCopy.subtitle,
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={testimonialsPageCopy.breadcrumbs}
        eyebrow={testimonialsPageCopy.kicker}
        title={testimonialsPageCopy.title}
        subtitle={testimonialsPageCopy.subtitle}
        imageUrl={testimonialsPageCopy.heroImageUrl}
        imageAlt={testimonialsPageCopy.heroImageAlt}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-[1290px] mx-auto px-5 sm:px-8">
          <TestimonialsBrowser
            testimonials={testimonialsData}
            copy={testimonialsPageCopy}
          />
        </div>
      </section>

      <ConsultationBanner />
    </>
  );
}
