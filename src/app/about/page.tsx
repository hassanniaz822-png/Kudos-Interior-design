import type { Metadata } from 'next';
import { aboutData } from '@/data/aboutData';
import { PageHero } from '@/components/shared/PageHero';
import { BrandStorySection } from '@/components/about/BrandStorySection';
import { CraftsmanshipValues } from '@/components/about/CraftsmanshipValues';
import { DesignProcessSection } from '@/components/about/DesignProcessSection';
import { ShowroomShowcase } from '@/components/about/ShowroomShowcase';
import { ConsultationBanner } from '@/components/shared/ConsultationBanner';

export const metadata: Metadata = {
  title: aboutData.kicker,
  description: aboutData.introParagraph,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumbs={aboutData.breadcrumbs}
        eyebrow={aboutData.kicker}
        title={aboutData.headline}
        subtitle={aboutData.introParagraph}
        imageUrl={aboutData.heroImageUrl}
        imageAlt={aboutData.heroImageAlt}
      />
      <BrandStorySection />
      <CraftsmanshipValues />
      <DesignProcessSection />
      <ShowroomShowcase />
      <ConsultationBanner />
    </>
  );
}
