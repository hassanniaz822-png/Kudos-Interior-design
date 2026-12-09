import { Suspense } from 'react';
import Image from 'next/image';
import { Check, Clock, Mail, MapPin, Phone } from 'lucide-react';
import type { ProjectItem, SubPageEntry } from '@/types/content';
import { contactPageCopy, siteSettings } from '@/data/siteSettings';
import { PageHero } from '@/components/shared/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { ContactForm } from '@/components/contact/ContactForm';
import { ConsultationBanner } from '@/components/shared/ConsultationBanner';

interface SubPageDetailViewProps {
  page: SubPageEntry;
  relatedProjects?: ProjectItem[];
}

export function SubPageDetailView({
  page,
  relatedProjects = [],
}: SubPageDetailViewProps) {
  const phoneHref = `tel:${siteSettings.phone.replace(/[^+\d]/g, '')}`;
  const emailHref = `mailto:${siteSettings.email}`;

  return (
    <>
      <PageHero
        breadcrumbs={page.breadcrumbs}
        eyebrow={page.eyebrow}
        title={page.title}
        subtitle={page.subtitle}
        imageUrl={page.heroImageUrl}
        imageAlt={page.heroImageAlt}
      />

      {/* Editorial Overview & Architectural Highlights */}
      <section className="bg-bg-primary py-20 lg:py-28 border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-7">
              <SectionHeading
                eyebrow={page.overviewKicker}
                title={page.overviewTitle}
                align="left"
                theme="light"
              />

              <div className="space-y-4 text-base text-text-muted leading-relaxed">
                {page.overviewParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-2">
                <p className="text-xs uppercase tracking-[0.2em] text-text-primary font-medium mb-4">
                  {page.highlightsTitle}
                </p>
                <ul className="space-y-3">
                  {page.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 text-sm sm:text-base text-text-primary"
                    >
                      <Check
                        className="w-4 h-4 text-accent-gold shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button href={page.ctaHref} variant="primary" size="md">
                  {page.ctaLabel}
                </Button>
                {page.secondaryCtaLabel && page.secondaryCtaHref && (
                  <Button
                    href={page.secondaryCtaHref}
                    variant="outline"
                    size="md"
                  >
                    {page.secondaryCtaLabel}
                  </Button>
                )}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative p-4 sm:p-6">
                <div
                  aria-hidden="true"
                  className="absolute top-0 right-0 left-8 bottom-8 border border-[#B89768]/45 pointer-events-none"
                />
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-bg-secondary border border-border-subtle">
                  <Image
                    src={page.galleryImageUrl}
                    alt={page.galleryImageAlt}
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

      {/* Optional Embedded Contact Form for Contact Sub-Pages */}
      {page.includeContactForm && (
        <section className="bg-bg-secondary py-16 lg:py-24 border-b border-border-subtle">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 xl:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-7">
                <Suspense
                  fallback={
                    <div className="bg-surface border border-border-subtle p-10 min-h-[520px]" />
                  }
                >
                  <ContactForm formCopy={contactPageCopy.formSection} />
                </Suspense>
              </div>

              <aside className="lg:col-span-5 bg-surface border border-border-subtle p-8 sm:p-10 space-y-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-[#B89768] font-medium mb-3">
                    {contactPageCopy.sidebar.kicker}
                  </p>
                  <h2 className="font-serif text-3xl font-normal text-text-primary mb-3">
                    {contactPageCopy.sidebar.title}
                  </h2>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {contactPageCopy.sidebar.description}
                  </p>
                </div>

                <div className="space-y-4 pt-5 border-t border-border-subtle text-sm">
                  <p className="flex items-start gap-2.5 text-text-primary">
                    <MapPin
                      className="w-4 h-4 text-accent-gold shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{siteSettings.showroomAddress.fullAddress}</span>
                  </p>
                  <p className="flex items-center gap-2.5 text-text-primary">
                    <Phone
                      className="w-4 h-4 text-accent-gold shrink-0"
                      aria-hidden="true"
                    />
                    <a
                      href={phoneHref}
                      className="hover:text-accent-gold-hover tabular-nums"
                    >
                      {siteSettings.phone}
                    </a>
                  </p>
                  <p className="flex items-center gap-2.5 text-text-primary">
                    <Mail
                      className="w-4 h-4 text-accent-gold shrink-0"
                      aria-hidden="true"
                    />
                    <a
                      href={emailHref}
                      className="hover:text-accent-gold-hover break-all"
                    >
                      {siteSettings.email}
                    </a>
                  </p>
                </div>

                <div className="pt-5 border-t border-border-subtle">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-accent-gold-hover font-medium mb-3 flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{contactPageCopy.sidebar.hoursLabel}</span>
                  </p>
                  <ul className="space-y-2 text-xs text-text-muted">
                    {siteSettings.openingHours.map((slot) => (
                      <li
                        key={slot.days}
                        className="flex items-center justify-between gap-4 py-1.5 border-b border-border-subtle last:border-b-0 tabular-nums"
                      >
                        <span>{slot.days}</span>
                        <span className="font-medium text-text-primary">
                          {slot.hours}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </section>
      )}

      {/* Optional Related Projects Strip */}
      {relatedProjects.length > 0 &&
        page.relatedSectionKicker &&
        page.relatedSectionTitle && (
          <section className="bg-bg-secondary py-20 lg:py-24 border-b border-border-subtle">
            <div className="max-w-7xl mx-auto px-5 sm:px-6 xl:px-10">
              <SectionHeading
                eyebrow={page.relatedSectionKicker}
                title={page.relatedSectionTitle}
                align="left"
                theme="light"
                className="mb-12"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {relatedProjects.slice(0, 3).map((project) => (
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
