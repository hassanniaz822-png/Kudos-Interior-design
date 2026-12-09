import Image from 'next/image';
import { Check, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { aboutData } from '@/data/aboutData';
import { siteSettings } from '@/data/siteSettings';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';

export function ShowroomShowcase() {
  const { showroom } = aboutData;
  const phoneHref = `tel:${siteSettings.phone.replace(/[^+\d]/g, '')}`;
  const emailHref = `mailto:${siteSettings.email}`;

  return (
    <section className="bg-bg-secondary py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 xl:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Showroom Photography */}
          <div className="lg:col-span-6">
            <div className="relative p-4 sm:p-6">
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 right-8 bottom-8 border border-[#B89768]/45 pointer-events-none"
              />
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface border border-border-subtle">
                <Image
                  src={showroom.imageUrl}
                  alt={showroom.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right: Showroom Details, Address & Hours from siteSettings */}
          <div className="lg:col-span-6 space-y-7">
            <SectionHeading
              eyebrow={showroom.kicker}
              title={showroom.title}
              align="left"
              theme="light"
            />

            <p className="text-base text-text-muted leading-relaxed">
              {showroom.description}
            </p>

            <ul className="space-y-2.5">
              {showroom.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 text-sm text-text-primary"
                >
                  <Check
                    className="w-4 h-4 text-accent-gold shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            {/* Address, Contact & Hours Card */}
            <div className="bg-surface border border-border-subtle p-6 sm:p-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-accent-gold-hover font-medium mb-1.5">
                    {showroom.addressLabel}
                  </p>
                  <p className="flex items-start gap-2 text-sm text-text-primary">
                    <MapPin
                      className="w-4 h-4 text-accent-gold shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{siteSettings.showroomAddress.fullAddress}</span>
                  </p>
                </div>

                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-accent-gold-hover font-medium mb-1.5">
                    {showroom.contactLabel}
                  </p>
                  <div className="space-y-1.5 text-sm text-text-primary">
                    <p className="flex items-center gap-2">
                      <Phone
                        className="w-3.5 h-3.5 text-accent-gold shrink-0"
                        aria-hidden="true"
                      />
                      <a href={phoneHref} className="hover:text-accent-gold-hover tabular-nums">
                        {siteSettings.phone}
                      </a>
                    </p>
                    <p className="flex items-center gap-2">
                      <Mail
                        className="w-3.5 h-3.5 text-accent-gold shrink-0"
                        aria-hidden="true"
                      />
                      <a
                        href={emailHref}
                        className="hover:text-accent-gold-hover truncate"
                      >
                        {siteSettings.email}
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-accent-gold-hover font-medium mb-2 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{showroom.hoursLabel}</span>
                </p>
                <ul className="space-y-2 text-xs text-text-muted">
                  {siteSettings.openingHours.map((slot) => (
                    <li
                      key={slot.days}
                      className="flex items-center justify-between gap-3 py-1.5 border-b border-border-subtle last:border-b-0 tabular-nums"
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

            <div>
              <Button href={showroom.appointmentCtaHref} variant="primary" size="md">
                {showroom.appointmentCtaLabel}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
