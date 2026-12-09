import type { Metadata } from 'next';
import {
  kitchenCollectionsPageCopy,
  kitchenRangesData,
} from '@/data/servicesData';
import { PageHero } from '@/components/shared/PageHero';
import { CollectionsBrowser } from '@/components/collections/CollectionsBrowser';
import { ConsultationBanner } from '@/components/shared/ConsultationBanner';

export const metadata: Metadata = {
  title: kitchenCollectionsPageCopy.title,
  description: kitchenCollectionsPageCopy.subtitle,
};

export default function KitchenCollectionsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={kitchenCollectionsPageCopy.breadcrumbs}
        eyebrow={kitchenCollectionsPageCopy.kicker}
        title={kitchenCollectionsPageCopy.title}
        subtitle={kitchenCollectionsPageCopy.subtitle}
        imageUrl={kitchenCollectionsPageCopy.heroImageUrl}
        imageAlt={kitchenCollectionsPageCopy.heroImageAlt}
      />

      <section className="bg-bg-primary py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 xl:px-10">
          <CollectionsBrowser
            ranges={kitchenRangesData}
            copy={kitchenCollectionsPageCopy}
          />
        </div>
      </section>

      <ConsultationBanner />
    </>
  );
}
