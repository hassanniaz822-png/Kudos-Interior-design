import { Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Check,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import type { ProjectItem, SubPageEntry } from '@/types/content';
import { contactPageCopy, siteSettings } from '@/data/siteSettings';
import { PageHero } from '@/components/shared/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { ContactForm } from '@/components/contact/ContactForm';
import { QuartzSamplesBrowser } from '@/components/kitchens/QuartzSamplesBrowser';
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

      {/* Editorial Overview & Highlights */}
      <section className="bg-white py-16 lg:py-24 border-b border-[#E8E8E8]">
        <div className="max-w-[1290px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                eyebrow={page.overviewKicker}
                title={page.overviewTitle}
                align="left"
                theme="light"
              />

              <div className="space-y-4 text-[15px] sm:text-base text-[#535353] leading-relaxed">
                {page.overviewParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-2">
                <p className="text-xs uppercase tracking-[0.18em] text-[#202020] font-bold mb-4">
                  {page.highlightsTitle}
                </p>
                <ul className="space-y-3">
                  {page.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 text-sm sm:text-[15px] text-[#202020]"
                    >
                      <Check
                        className="w-4 h-4 text-[#DAA14C] shrink-0 mt-1"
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
              <div className="relative p-3 sm:p-5">
                <div
                  aria-hidden="true"
                  className="absolute top-0 right-0 left-8 bottom-8 border border-[#DAA14C]/45 pointer-events-none"
                />
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F8F8F8] border border-[#E8E8E8]">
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

      {/* Optional Kitchen Pricing Tiers */}
      {page.pricingTiers && page.pricingTiers.length > 0 && (
        <section className="bg-[#F8F8F8] py-16 lg:py-24 border-b border-[#E8E8E8]">
          <div className="max-w-[1290px] mx-auto px-5 sm:px-8">
            <SectionHeading
              eyebrow={page.pricingSectionKicker}
              title={page.pricingSectionTitle ?? ''}
              align="center"
              theme="light"
              className="mb-12"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {page.pricingTiers.map((tier, idx) => (
                <article
                  key={tier.name}
                  className={`flex flex-col justify-between p-8 border ${
                    idx === 1
                      ? 'bg-[#23262D] text-white border-[#DAA14C]'
                      : 'bg-white text-[#202020] border-[#E8E8E8]'
                  }`}
                >
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-[#DAA14C] font-bold mb-2">
                      {tier.name}
                    </p>
                    <p
                      className={`text-4xl font-extrabold mb-6 ${
                        idx === 1 ? 'text-white' : 'text-[#202020]'
                      }`}
                    >
                      {tier.price}
                    </p>
                    <ul className="space-y-3 mb-8">
                      {tier.features.map((feat) => (
                        <li
                          key={feat}
                          className={`flex items-start gap-2.5 text-sm ${
                            idx === 1 ? 'text-[#E5E7EB]' : 'text-[#535353]'
                          }`}
                        >
                          <Check className="w-4 h-4 text-[#DAA14C] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Button
                    href={tier.ctaHref}
                    variant="primary"
                    size="md"
                    className="w-full"
                  >
                    {tier.ctaLabel}
                  </Button>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Optional Quartz Worktop Swatches (PG 1 – PG 5) */}
      {page.quartzSamples && page.quartzSamples.length > 0 && (
        <section className="bg-[#F8F8F8] py-16 lg:py-24 border-b border-[#E8E8E8]">
          <div className="max-w-[1290px] mx-auto px-5 sm:px-8">
            <SectionHeading
              eyebrow={page.quartzSectionKicker}
              title={page.quartzSectionTitle ?? ''}
              subtitle={page.quartzSectionSubtitle}
              align="center"
              theme="light"
              className="mb-10"
            />
            <QuartzSamplesBrowser
              samples={page.quartzSamples}
              allLabel={page.quartzAllLabel ?? 'All'}
            />
          </div>
        </section>
      )}

      {/* Optional Customer Stories Showcase */}
      {page.customerStoriesList && page.customerStoriesList.length > 0 && (
        <section className="bg-[#F8F8F8] py-16 lg:py-24 border-b border-[#E8E8E8]">
          <div className="max-w-[1290px] mx-auto px-5 sm:px-8">
            <SectionHeading
              eyebrow={page.customerStoriesKicker}
              title={page.customerStoriesTitle ?? ''}
              align="left"
              theme="light"
              className="mb-12"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {page.customerStoriesList.map((story) => (
                <article
                  key={story.title}
                  className="bg-white border border-[#E8E8E8] hover:border-[#DAA14C] transition-colors flex flex-col"
                >
                  <div className="relative aspect-[850/520] w-full overflow-hidden bg-[#23262D]">
                    <Image
                      src={story.imageUrl}
                      alt={story.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-[#23262D]/90 text-[#DAA14C] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em]">
                      {story.tag}
                    </span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <h3 className="text-lg font-bold text-[#202020] leading-snug mb-4">
                      {story.title}
                    </h3>
                    <Link
                      href="/contact/book-appointment"
                      className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#DAA14C] hover:text-[#E7B161]"
                    >
                      {page.customerStoriesCtaLabel}
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Optional Video Walkthrough Embeds */}
      {page.videoItems && page.videoItems.length > 0 && (
        <section className="bg-[#23262D] py-16 lg:py-24 border-b border-white/10">
          <div className="max-w-[1290px] mx-auto px-5 sm:px-8">
            <SectionHeading
              eyebrow={page.videoSectionKicker}
              title={page.videoSectionTitle ?? ''}
              align="center"
              theme="dark"
              className="mb-12"
            />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {page.videoItems.map((vid) => (
                <div
                  key={vid.youtubeId}
                  className="bg-[#30373E] border border-white/10 overflow-hidden"
                >
                  <div className="relative aspect-video w-full bg-black">
                    <iframe
                      src={`https://www.youtube.com/embed/${vid.youtubeId}?rel=0`}
                      title={vid.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 w-full h-full border-0"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-white">{vid.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Optional Floorings Shop Categories */}
      {page.flooringShopCategories && page.flooringShopCategories.length > 0 && (
        <section className="bg-[#F8F8F8] py-16 lg:py-24 border-b border-[#E8E8E8]">
          <div className="max-w-[1290px] mx-auto px-5 sm:px-8">
            <SectionHeading
              eyebrow={page.flooringShopSectionKicker}
              title={page.flooringShopSectionTitle ?? ''}
              align="center"
              theme="light"
              className="mb-12"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {page.flooringShopCategories.map((cat) => (
                <article
                  key={cat.name}
                  className="bg-white border border-[#E8E8E8] hover:border-[#DAA14C] transition-colors flex flex-col"
                >
                  <div className="relative aspect-square w-full overflow-hidden bg-[#23262D]">
                    <Image
                      src={cat.imageUrl}
                      alt={cat.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <h3 className="text-xl font-bold text-[#202020] mb-1">
                      {cat.name} ({cat.count})
                    </h3>
                    {page.flooringShopCardNote && (
                      <p className="text-xs text-[#535353] mb-5">
                        {page.flooringShopCardNote}
                      </p>
                    )}
                    <Button
                      href={`/contact/visit-showroom?range=${encodeURIComponent(cat.name)}`}
                      variant="primary"
                      size="sm"
                    >
                      {page.flooringShopCtaLabel ?? 'Request Samples'}
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Optional Embedded Contact Form + Map for Contact Sub-Pages */}
      {page.includeContactForm && (
        <section className="bg-[#F8F8F8] py-16 lg:py-24 border-b border-[#E8E8E8]">
          <div className="max-w-[1290px] mx-auto px-5 sm:px-8 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-7">
                <Suspense
                  fallback={
                    <div className="bg-white border border-[#E8E8E8] p-10 min-h-[520px]" />
                  }
                >
                  <ContactForm formCopy={contactPageCopy.formSection} />
                </Suspense>
              </div>

              <aside className="lg:col-span-5 bg-white border border-[#E8E8E8] p-8 sm:p-10 space-y-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#DAA14C] font-bold mb-2">
                    {contactPageCopy.sidebar.kicker}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#202020] mb-3">
                    {contactPageCopy.sidebar.title}
                  </h2>
                  <p className="text-sm text-[#535353] leading-relaxed">
                    {contactPageCopy.sidebar.description}
                  </p>
                </div>

                <div className="space-y-4 pt-5 border-t border-[#E8E8E8] text-sm">
                  <p className="flex items-start gap-2.5 text-[#202020]">
                    <MapPin
                      className="w-4 h-4 text-[#DAA14C] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{siteSettings.showroomAddress.fullAddress}</span>
                  </p>
                  <p className="flex items-center gap-2.5 text-[#202020]">
                    <Phone
                      className="w-4 h-4 text-[#DAA14C] shrink-0"
                      aria-hidden="true"
                    />
                    <a
                      href={phoneHref}
                      className="hover:text-[#DAA14C] tabular-nums"
                    >
                      {siteSettings.phone}
                    </a>
                  </p>
                  <p className="flex items-center gap-2.5 text-[#202020]">
                    <MessageCircle
                      className="w-4 h-4 text-[#DAA14C] shrink-0"
                      aria-hidden="true"
                    />
                    <a
                      href={siteSettings.floatingChat.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#DAA14C] tabular-nums"
                    >
                      WhatsApp: {siteSettings.whatsapp}
                    </a>
                  </p>
                  <p className="flex items-center gap-2.5 text-[#202020]">
                    <Mail
                      className="w-4 h-4 text-[#DAA14C] shrink-0"
                      aria-hidden="true"
                    />
                    <a
                      href={emailHref}
                      className="hover:text-[#DAA14C] break-all"
                    >
                      {siteSettings.email}
                    </a>
                  </p>
                </div>

                <div className="pt-5 border-t border-[#E8E8E8]">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#DAA14C] font-bold mb-3 flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{contactPageCopy.sidebar.hoursLabel}</span>
                  </p>
                  <ul className="space-y-2 text-xs text-[#535353]">
                    {siteSettings.openingHours.map((slot) => (
                      <li
                        key={slot.days}
                        className="flex items-center justify-between gap-4 py-1.5 border-b border-[#E8E8E8] last:border-b-0 tabular-nums"
                      >
                        <span>{slot.days}</span>
                        <span className="font-semibold text-[#202020]">
                          {slot.hours}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>

            {/* Embedded North Harrow Google Map */}
            <div className="bg-white border border-[#E8E8E8] overflow-hidden">
              <iframe
                src={siteSettings.googleMapsEmbedUrl}
                title="Kudos Interior Designs North Harrow Showroom Map"
                loading="lazy"
                className="w-full h-[360px] border-0"
              />
            </div>
          </div>
        </section>
      )}

      {/* Optional Related Projects Strip */}
      {relatedProjects.length > 0 &&
        page.relatedSectionKicker &&
        page.relatedSectionTitle && (
          <section className="bg-white py-16 lg:py-24 border-b border-[#E8E8E8]">
            <div className="max-w-[1290px] mx-auto px-5 sm:px-8">
              <SectionHeading
                eyebrow={page.relatedSectionKicker}
                title={page.relatedSectionTitle}
                align="left"
                theme="light"
                className="mb-10"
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
