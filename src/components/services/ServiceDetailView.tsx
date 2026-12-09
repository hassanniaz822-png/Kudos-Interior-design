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

      {/* Editorial Overview & Craftsmanship */}
      <section className="bg-bg-primary py-20 lg:py-28 border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left: Philosophy, Features & Lead Time */}
            <div className="lg:col-span-6 space-y-7">
              <SectionHeading
                eyebrow={pageCopy.overviewKicker}
                title={pageCopy.overviewTitle}
                align="left"
                theme="light"
              />

              <p className="text-base text-text-muted leading-relaxed">
                {service.description}
              </p>

              <div className="pt-2">
                <p className="text-xs uppercase tracking-[0.2em] text-text-primary font-medium mb-4">
                  {pageCopy.highlightsLabel}
                </p>
                <ul className="space-y-3">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm sm:text-base text-text-primary"
                    >
                      <Check
                        className="w-4 h-4 text-accent-gold shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-y border-border-subtle">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-text-muted mb-1">
                    {pageCopy.leadTimeLabel}
                  </p>
                  <p className="font-serif text-xl text-text-primary tabular-nums">
                    {service.leadTime}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-text-muted mb-1">
                    {pageCopy.warrantyLabel}
                  </p>
                  <p className="font-serif text-xl text-text-primary">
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

            {/* Right: Architectural Framed Feature Image */}
            <div className="lg:col-span-6">
              <div className="relative p-4 sm:p-6">
                <div
                  aria-hidden="true"
                  className="absolute top-0 right-0 left-8 bottom-8 border border-[#B89768]/45 pointer-events-none"
                />
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-bg-secondary border border-border-subtle">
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

      {/* Materials, Technical Specifications & Tactile Finish Swatches */}
      <section className="bg-bg-secondary py-20 lg:py-28 border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 xl:px-10">
          <SectionHeading
            eyebrow={pageCopy.specsKicker}
            title={pageCopy.specsTitle}
            subtitle={pageCopy.specsSubtitle}
            align="center"
            theme="light"
            className="mb-14 lg:mb-16"
          />

          <div
            className={`grid grid-cols-1 ${
              service.specifications.length >= 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
            } gap-7 mb-14`}
          >
            {service.specifications.map((spec) => (
              <article
                key={spec.id}
                className="bg-surface border border-border-subtle p-8 lg:p-9 flex flex-col"
              >
                <p className="font-serif text-2xl text-accent-gold mb-2 tabular-nums">
                  {spec.indexNumber}
                </p>
                <h3 className="font-serif text-2xl font-normal text-text-primary mb-2">
                  {spec.title}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed mb-6 pb-6 border-b border-border-subtle">
                  {spec.subtitle}
                </p>
                <ul className="space-y-3 text-sm text-text-primary">
                  {spec.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-accent-gold shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* Signature Palette & Finish Swatches */}
          <div className="bg-surface border border-border-subtle p-8 lg:p-10">
            <h3 className="font-serif text-2xl font-normal text-text-primary mb-6">
              {pageCopy.finishesTitle}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.finishes.map((finish) => (
                <div
                  key={finish.name}
                  className="flex items-center gap-4 border border-border-subtle bg-bg-primary p-4"
                >
                  <span
                    className="w-12 h-12 border border-border-subtle shrink-0"
                    style={{ backgroundColor: finish.hexPreview }}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-medium text-text-primary">
                      {finish.name}
                    </p>
                    <p className="text-xs text-text-muted mt-0.5">{finish.tone}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects Grid */}
      {relatedProjects.length > 0 && (
        <section className="bg-bg-primary py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 xl:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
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
