import type { Metadata } from 'next';
import { testimonialsPageCopy } from '@/data/testimonialsData';
import { getWorkspaceState } from '@/lib/cms/store';
import { PageHero } from '@/components/shared/PageHero';
import { TestimonialsBrowser } from '@/components/testimonials/TestimonialsBrowser';
import { ConsultationBanner } from '@/components/shared/ConsultationBanner';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: testimonialsPageCopy.title,
  description: testimonialsPageCopy.subtitle,
};

export default async function TestimonialsPage() {
  const { workspace } = await getWorkspaceState();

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
            testimonials={workspace.testimonials}
            copy={testimonialsPageCopy}
          />
        </div>
      </section>

      <ConsultationBanner />
    </>
  );
}
