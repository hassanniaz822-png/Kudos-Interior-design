import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { flooringPageCopy, servicesData } from '@/data/servicesData';
import { PageHero } from '@/components/shared/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { ConsultationBanner } from '@/components/shared/ConsultationBanner';

const flooringService = servicesData.find(
  (service) => service.slug === 'flooring'
)!;

export const metadata: Metadata = {
  title: 'Carpets Laminate Vinyl LVT Wood Flooring in Harrow Pinner',
  description: flooringService.summary,
};

export default function FlooringPage() {
  return (
    <>
      <PageHero
        breadcrumbs={flooringPageCopy.breadcrumbs}
        eyebrow={flooringService.kicker}
        title={flooringService.title}
        subtitle={flooringService.summary}
        imageUrl={flooringService.heroImageUrl}
        imageAlt={flooringService.heroImageAlt}
      />

      {/* Five Core Flooring Categories */}
      <section className="bg-white py-16 lg:py-24 border-b border-[#E8E8E8]">
        <div className="max-w-[1290px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow={flooringPageCopy.overviewKicker}
              title={flooringPageCopy.overviewTitle}
              subtitle={flooringService.description}
              align="left"
              theme="light"
            />
            <div className="shrink-0">
              <Button href={flooringPageCopy.shopCtaHref} variant="primary" size="md">
                {flooringPageCopy.shopCtaLabel}
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {flooringPageCopy.disciplines.map((item) => (
              <article
                key={item.title}
                className="group bg-white border border-[#E8E8E8] hover:border-[#DAA14C] transition-colors flex flex-col"
              >
                <div className="relative aspect-[850/520] w-full overflow-hidden bg-[#23262D]">
                  <Image
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-6 lg:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-[#202020] mb-2.5 group-hover:text-[#DAA14C] transition-colors">
                      {item.title}
                    </h2>
                    <p className="text-sm text-[#535353] leading-relaxed mb-5">
                      {item.description}
                    </p>
                  </div>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#DAA14C] hover:text-[#E7B161]"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ConsultationBanner />
    </>
  );
}
