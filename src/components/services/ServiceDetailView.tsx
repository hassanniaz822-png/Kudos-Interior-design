import Image from 'next/image';
import { Check } from 'lucide-react';
import type {
  ProjectItem,
  ServiceItem,
  ServicePageCopy,
} from '@/types/content';
import { PageHero } from '@/components/shared/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { ConsultationBanner } from '@/components/shared/ConsultationBanner';

interface ServiceDetailViewProps {
  service: ServiceItem;
  pageCopy: ServicePageCopy;
  relatedProjects: ProjectItem[];
}

export function ServiceDetailView({
  service,
  pageCopy,
  relatedProjects,
}: ServiceDetailViewProps) {
  const overviewImage = service.galleryImages[1] ?? service.galleryImages[0];

  return (
    <>
      <PageHero
        breadcrumbs={pageCopy.breadcrumbs}
        eyebrow={service.kicker}
        title={service.title}
        subtitle={service.summary}
        imageUrl={service.heroImageUrl}
        imageAlt={service.heroImageAlt}
      />

      {/* Overview & Craftsmanship */}
      <section className="bg-white py-16 lg:py-24 border-b border-[#E8E8E8]">
        <div className="max-w-[1290px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                eyebrow={pageCopy.overviewKicker}
                title={pageCopy.overviewTitle}
                align="left"
                theme="light"
              />

              <p className="text-[15px] sm:text-base text-[#535353] leading-relaxed">
                {service.description}
              </p>

              <div className="pt-2">
                <p className="text-xs uppercase tracking-[0.18em] text-[#202020] font-bold mb-4">
                  {pageCopy.highlightsLabel}
                </p>
                <ul className="space-y-3">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm sm:text-[15px] text-[#202020]"
                    >
                      <Check
                        className="w-4 h-4 text-[#DAA14C] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-5 border-y border-[#E8E8E8]">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#535353] font-bold mb-1">
                    {pageCopy.leadTimeLabel}
                  </p>
                  <p className="text-lg font-bold text-[#202020]">
                    {service.leadTime}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#535353] font-bold mb-1">
                    {pageCopy.warrantyLabel}
                  </p>
                  <p className="text-lg font-bold text-[#202020]">
                    {service.warranty}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Button href={service.ctaHref} variant="primary" size="md">
                  {service.ctaLabel}
                </Button>
                <Button href={pageCopy.secondaryCtaHref} variant="outline" size="md">
                  {pageCopy.secondaryCtaLabel}
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative p-3 sm:p-5">
                <div
                  aria-hidden="true"
                  className="absolute top-0 right-0 left-8 bottom-8 border border-[#DAA14C]/45 pointer-events-none"
                />
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F8F8F8] border border-[#E8E8E8]">
                  <Image
                    src={overviewImage.url}
                    alt={overviewImage.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Materials, Specifications & Finishes */}
      <section className="bg-[#F8F8F8] py-16 lg:py-24 border-b border-[#E8E8E8]">
        <div className="max-w-[1290px] mx-auto px-5 sm:px-8">
          <SectionHeading
            eyebrow={pageCopy.specsKicker}
            title={pageCopy.specsTitle}
            subtitle={pageCopy.specsSubtitle}
            align="center"
            theme="light"
            className="mb-12 lg:mb-14"
          />

          <div
            className={`grid grid-cols-1 ${
              service.specifications.length >= 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
            } gap-7 mb-12`}
          >
            {service.specifications.map((spec) => (
              <article
                key={spec.id}
                className="bg-white border border-[#E8E8E8] p-7 lg:p-8 flex flex-col"
              >
                <p className="text-2xl font-bold text-[#DAA14C] mb-2 tabular-nums">
                  {spec.indexNumber}
                </p>
                <h3 className="text-xl font-bold text-[#202020] mb-2">
                  {spec.title}
                </h3>
                <p className="text-sm text-[#535353] leading-relaxed mb-5 pb-5 border-b border-[#E8E8E8]">
                  {spec.subtitle}
                </p>
                <ul className="space-y-3 text-sm text-[#202020]">
                  {spec.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-[#DAA14C] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="bg-white border border-[#E8E8E8] p-7 lg:p-9">
            <h3 className="text-xl font-bold text-[#202020] mb-6">
              {pageCopy.finishesTitle}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.finishes.map((finish) => (
                <div
                  key={finish.name}
                  className="flex items-center gap-4 border border-[#E8E8E8] bg-[#F8F8F8] p-4"
                >
                  <span
                    className="w-11 h-11 border border-[#E8E8E8] shrink-0"
                    style={{ backgroundColor: finish.hexPreview }}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#202020]">
                      {finish.name}
                    </p>
                    <p className="text-xs text-[#535353] mt-0.5">{finish.tone}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects Grid */}
      {relatedProjects.length > 0 && (
        <section className="bg-white py-16 lg:py-24">
          <div className="max-w-[1290px] mx-auto px-5 sm:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
              <SectionHeading
                eyebrow={pageCopy.relatedProjectsKicker}
                title={pageCopy.relatedProjectsTitle}
                subtitle={pageCopy.relatedProjectsSubtitle}
                align="left"
                theme="light"
              />
              <div className="shrink-0">
                <Button href={pageCopy.secondaryCtaHref} variant="outline" size="md">
                  {pageCopy.secondaryCtaLabel}
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {relatedProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>
      )}

      <ConsultationBanner />
    </>
  );
}
