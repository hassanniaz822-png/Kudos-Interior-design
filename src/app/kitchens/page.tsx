import type { Metadata } from 'next';
import Link from 'next/link';
import {
  kitchenCollectionsPageCopy,
  kitchenRangesData,
  kitchensPageCopy,
  servicesData,
} from '@/data/servicesData';
import { PageHero } from '@/components/shared/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { CollectionsBrowser } from '@/components/collections/CollectionsBrowser';
import { ConsultationBanner } from '@/components/shared/ConsultationBanner';

const kitchenService = servicesData.find(
  (service) => service.slug === 'kitchens'
)!;

export const metadata: Metadata = {
  title: 'German Kitchens & Quality Fitted Wardrobes Harrow, Ealing, Hillingdon',
  description: kitchenService.summary,
};

export default function KitchensPage() {
  return (
    <>
      <PageHero
        breadcrumbs={kitchensPageCopy.breadcrumbs}
        eyebrow={kitchenService.kicker}
        title={kitchenService.title}
        subtitle={kitchenService.summary}
        imageUrl={kitchenService.heroImageUrl}
        imageAlt={kitchenService.heroImageAlt}
      />

      {/* Quick Kitchen Subpage Strip */}
      <section className="bg-[#F8F8F8] border-b border-[#E8E8E8]">
        <div className="max-w-[1290px] mx-auto px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {kitchensPageCopy.subpagesStrip.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-4 py-2 bg-white border border-[#E8E8E8] text-xs font-bold uppercase tracking-[0.12em] text-[#202020] hover:border-[#DAA14C] hover:text-[#DAA14C] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <Button
            href={kitchensPageCopy.stripCtaHref}
            variant="primary"
            size="sm"
          >
            {kitchensPageCopy.stripCtaLabel}
          </Button>
        </div>
      </section>

      {/* Main Kitchens Filterable Portfolio */}
      <section className="bg-white py-16 lg:py-24 border-b border-[#E8E8E8]">
        <div className="max-w-[1290px] mx-auto px-5 sm:px-8">
          <SectionHeading
            eyebrow={kitchensPageCopy.portfolioKicker}
            title={kitchensPageCopy.portfolioTitle}
            subtitle={kitchenService.description}
            align="left"
            theme="light"
            className="mb-10"
          />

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
