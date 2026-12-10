import { Suspense } from 'react';
import type { Metadata } from 'next';
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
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

      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-[1290px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left 7 Columns: Consultation Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="bg-[#F8F8F8] border border-[#E8E8E8] p-10 min-h-[520px]" />
                }
              >
                <ContactForm formCopy={contactPageCopy.formSection} />
              </Suspense>
            </div>

            {/* Right 5 Columns: North Harrow Showroom Details */}
            <aside className="lg:col-span-5 space-y-7">
              <div className="bg-[#F8F8F8] border border-[#E8E8E8] p-8 sm:p-10 space-y-7">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#DAA14C] font-bold mb-2">
                    {sidebar.kicker}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#202020] mb-3">
                    {sidebar.title}
                  </h2>
                  <p className="text-sm text-[#535353] leading-relaxed">
                    {sidebar.description}
                  </p>
                </div>

                <div className="space-y-5 pt-6 border-t border-[#E8E8E8] text-sm">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#DAA14C] font-bold mb-1.5">
                      {sidebar.addressLabel}
                    </p>
                    <p className="flex items-start gap-2.5 text-[#202020]">
                      <MapPin
                        className="w-4 h-4 text-[#DAA14C] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{siteSettings.showroomAddress.fullAddress}</span>
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#DAA14C] font-bold mb-1.5">
                      {sidebar.phoneLabel}
                    </p>
                    <p className="flex items-center gap-2.5 text-[#202020]">
                      <Phone
                        className="w-4 h-4 text-[#DAA14C] shrink-0"
                        aria-hidden="true"
                      />
                      <a
                        href={phoneHref}
                        className="hover:text-[#DAA14C] transition-colors tabular-nums"
                      >
                        {siteSettings.phone}
                      </a>
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#DAA14C] font-bold mb-1.5">
                      {sidebar.whatsappLabel}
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
                        className="hover:text-[#DAA14C] transition-colors tabular-nums"
                      >
                        {siteSettings.whatsapp}
                      </a>
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#DAA14C] font-bold mb-1.5">
                      {sidebar.emailLabel}
                    </p>
                    <p className="flex items-center gap-2.5 text-[#202020]">
                      <Mail
                        className="w-4 h-4 text-[#DAA14C] shrink-0"
                        aria-hidden="true"
                      />
                      <a
                        href={emailHref}
                        className="hover:text-[#DAA14C] transition-colors break-all"
                      >
                        {siteSettings.email}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-[#E8E8E8]">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#DAA14C] font-bold mb-3 flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{sidebar.hoursLabel}</span>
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
              </div>

              <div className="bg-white border border-[#E8E8E8] p-7 space-y-5 text-xs text-[#535353] leading-relaxed">
                <div id="privacy" className="scroll-mt-28">
                  <h3 className="text-xs uppercase tracking-[0.16em] text-[#202020] font-bold mb-1.5">
                    {sidebar.privacyTitle}
                  </h3>
                  <p>{sidebar.privacyText}</p>
                </div>
                <div
                  id="terms"
                  className="scroll-mt-28 pt-4 border-t border-[#E8E8E8]"
                >
                  <h3 className="text-xs uppercase tracking-[0.16em] text-[#202020] font-bold mb-1.5">
                    {sidebar.termsTitle}
                  </h3>
                  <p>{sidebar.termsText}</p>
                </div>
              </div>
            </aside>
          </div>

          {/* North Harrow Showroom Google Map Embed */}
          <div className="border border-[#E8E8E8] overflow-hidden">
            <iframe
              src={siteSettings.googleMapsEmbedUrl}
              title="Kudos Interior Designs North Harrow Showroom Map"
              loading="lazy"
              className="w-full h-[380px] border-0"
            />
          </div>
        </div>
      </section>

      <ConsultationBanner />
    </>
  );
}
