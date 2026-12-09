import { Suspense } from 'react';
import type { Metadata } from 'next';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { contactPageCopy, siteSettings } from '@/data/siteSettings';
import { PageHero } from '@/components/shared/PageHero';
import { ContactForm } from '@/components/contact/ContactForm';
import { ConsultationBanner } from '@/components/shared/ConsultationBanner';

export const metadata: Metadata = {
  title: contactPageCopy.title,
  description: contactPageCopy.subtitle,
};

export default function ContactPage() {
  const { sidebar } = contactPageCopy;
  const phoneHref = `tel:${siteSettings.phone.replace(/[^+\d]/g, '')}`;
  const emailHref = `mailto:${siteSettings.email}`;

  return (
    <>
      <PageHero
        breadcrumbs={contactPageCopy.breadcrumbs}
        eyebrow={contactPageCopy.kicker}
        title={contactPageCopy.title}
        subtitle={contactPageCopy.subtitle}
        imageUrl={contactPageCopy.heroImageUrl}
        imageAlt={contactPageCopy.heroImageAlt}
      />

      <section className="bg-bg-primary py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left 7 Columns: Consultation Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="bg-surface border border-border-subtle p-10 min-h-[520px]" />
                }
              >
                <ContactForm formCopy={contactPageCopy.formSection} />
              </Suspense>
            </div>

            {/* Right 5 Columns: Showroom & Direct Contact Sidebar */}
            <aside className="lg:col-span-5 space-y-7">
              <div className="bg-bg-secondary border border-border-subtle p-8 sm:p-10 space-y-7">
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-[#B89768] font-medium mb-3">
                    {sidebar.kicker}
                  </p>
                  <h2 className="font-serif text-3xl font-normal text-text-primary mb-3">
                    {sidebar.title}
                  </h2>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {sidebar.description}
                  </p>
                </div>

                <div className="space-y-5 pt-6 border-t border-border-subtle text-sm">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-accent-gold-hover font-medium mb-1.5">
                      {sidebar.addressLabel}
                    </p>
                    <p className="flex items-start gap-2.5 text-text-primary">
                      <MapPin
                        className="w-4 h-4 text-accent-gold shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{siteSettings.showroomAddress.fullAddress}</span>
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-accent-gold-hover font-medium mb-1.5">
                      {sidebar.phoneLabel}
                    </p>
                    <p className="flex items-center gap-2.5 text-text-primary">
                      <Phone
                        className="w-4 h-4 text-accent-gold shrink-0"
                        aria-hidden="true"
                      />
                      <a
                        href={phoneHref}
                        className="hover:text-accent-gold-hover transition-colors tabular-nums"
                      >
                        {siteSettings.phone}
                      </a>
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-accent-gold-hover font-medium mb-1.5">
                      {sidebar.emailLabel}
                    </p>
                    <p className="flex items-center gap-2.5 text-text-primary">
                      <Mail
                        className="w-4 h-4 text-accent-gold shrink-0"
                        aria-hidden="true"
                      />
                      <a
                        href={emailHref}
                        className="hover:text-accent-gold-hover transition-colors break-all"
                      >
                        {siteSettings.email}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-border-subtle">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-accent-gold-hover font-medium mb-3 flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{sidebar.hoursLabel}</span>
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
              </div>

              {/* Privacy & Engagement Notices */}
              <div className="bg-surface border border-border-subtle p-7 space-y-5 text-xs text-text-muted leading-relaxed">
                <div id="privacy" className="scroll-mt-28">
                  <h3 className="font-sans text-xs uppercase tracking-[0.18em] text-text-primary font-medium mb-1.5">
                    {sidebar.privacyTitle}
                  </h3>
                  <p>{sidebar.privacyText}</p>
                </div>
                <div
                  id="terms"
                  className="scroll-mt-28 pt-4 border-t border-border-subtle"
                >
                  <h3 className="font-sans text-xs uppercase tracking-[0.18em] text-text-primary font-medium mb-1.5">
                    {sidebar.termsTitle}
                  </h3>
                  <p>{sidebar.termsText}</p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <ConsultationBanner />
    </>
  );
}
