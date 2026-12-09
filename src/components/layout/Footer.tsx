'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { siteSettings } from '@/data/siteSettings';
import { KudosLogo } from '@/components/shared/KudosLogo';
import type { SocialLink } from '@/types/content';

function SocialIcon({ platform }: { platform: SocialLink['platform'] }) {
  if (platform === 'Instagram') {
    return <Instagram className="w-4 h-4" aria-hidden="true" />;
  }
  if (platform === 'LinkedIn') {
    return <Linkedin className="w-4 h-4" aria-hidden="true" />;
  }
  if (platform === 'Pinterest') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-4 h-4"
        aria-hidden="true"
      >
        <path d="M8 20l4-9" />
        <path d="M10.7 14c.437 1.263 1.43 2 2.55 2c2.071 0 3.75-1.554 3.75-4a5 5 0 1 0-9.7 1.7" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4"
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Footer() {
  const { footer } = siteSettings;
  const { newsletter } = footer;
  const currentYear = new Date().getFullYear();
  const phoneHref = `tel:${siteSettings.phone.replace(/[^+\d]/g, '')}`;
  const emailHref = `mailto:${siteSettings.email}`;

  const [emailInput, setEmailInput] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsletterSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = emailInput.trim();

    if (!trimmed) {
      setErrorMessage(newsletter.validationEmptyMessage);
      return;
    }

    if (!EMAIL_PATTERN.test(trimmed)) {
      setErrorMessage(newsletter.validationInvalidMessage);
      return;
    }

    setErrorMessage(null);
    setIsSubscribed(true);
    setEmailInput('');
  };

  return (
    <footer className="bg-[#181A1C] text-[#FAF9F6] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 xl:px-10 pt-16 lg:pt-20 pb-10">
        {/* Main Multi-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14">
          {/* Column 1: Brand Block, Contact Info & Socials */}
          <div className="lg:col-span-3 space-y-6">
            <KudosLogo size="lg" />

            <p className="text-sm text-[#B5B0A8] leading-relaxed">
              {footer.brandSummary}
            </p>

            <ul className="space-y-3 text-sm text-[#D8D3CB]">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-[#C69749] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{siteSettings.showroomAddress.fullAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C69749] shrink-0" aria-hidden="true" />
                <a
                  href={phoneHref}
                  className="hover:text-[#C69749] transition-colors tabular-nums"
                >
                  {siteSettings.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C69749] shrink-0" aria-hidden="true" />
                <a
                  href={emailHref}
                  className="hover:text-[#C69749] transition-colors break-all"
                >
                  {siteSettings.email}
                </a>
              </li>
            </ul>

            <div className="flex items-center gap-2.5 pt-1">
              {siteSettings.socialLinks.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex items-center justify-center w-9 h-9 border border-white/15 text-[#D8D3CB] hover:border-[#C69749] hover:text-[#C69749] transition-colors"
                >
                  <SocialIcon platform={social.platform} />
                </a>
              ))}
            </div>
          </div>

          {/* Columns 2-4: GERMAN KITCHENS, FITTED WARDROBES, QUICK LINKS */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-6">
            {footer.linkColumns.map((column) => (
              <div key={column.id}>
                <h3 className="font-sans text-xs uppercase tracking-[0.2em] text-[#C69749] font-semibold mb-5 pb-2.5 border-b border-white/10">
                  {column.title}
                </h3>
                <ul className="space-y-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-[#D8D3CB] hover:text-[#C69749] transition-colors inline-flex items-center gap-1.5"
                      >
                        <span>{link.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Column 5: PLANNING HOME RENOVATION? Newsletter Subscription Box */}
          <div className="md:col-span-2 lg:col-span-3">
            <div className="bg-[#1F2327] border border-white/10 p-6 sm:p-7 h-full flex flex-col justify-between">
              <div>
                <h3 className="font-sans text-xs uppercase tracking-[0.2em] text-[#C69749] font-semibold mb-3">
                  {newsletter.heading}
                </h3>
                <p className="text-sm text-[#D8D3CB] leading-relaxed mb-5">
                  {newsletter.description}
                </p>

                {isSubscribed ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="bg-[#181A1C] border border-[#C69749]/45 p-4 space-y-2.5"
                  >
                    <div className="flex items-center gap-2 text-[#C69749]">
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <p className="text-xs uppercase tracking-[0.16em] font-semibold">
                        {newsletter.confirmationTitle}
                      </p>
                    </div>
                    <p className="text-xs text-[#D8D3CB] leading-relaxed">
                      {newsletter.confirmationMessage}
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsSubscribed(false)}
                      className="text-[11px] uppercase tracking-[0.16em] text-[#C69749] hover:text-[#FAF9F6] transition-colors underline underline-offset-4 cursor-pointer"
                    >
                      {newsletter.resetLabel}
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleNewsletterSubmit}
                    noValidate
                    className="space-y-3"
                  >
                    <div>
                      <input
                        type="email"
                        value={emailInput}
                        onChange={(event) => {
                          setEmailInput(event.target.value);
                          if (errorMessage) setErrorMessage(null);
                        }}
                        placeholder={newsletter.emailPlaceholder}
                        aria-label={newsletter.emailAriaLabel}
                        aria-invalid={Boolean(errorMessage)}
                        className="w-full bg-[#181A1C] border border-white/15 px-4 py-3 text-sm text-[#FAF9F6] placeholder:text-[#9E9990] focus:border-[#C69749] focus:outline-none transition-colors"
                      />
                      {errorMessage && (
                        <p className="text-xs text-[#E5989B] mt-2" role="alert">
                          {errorMessage}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#C69749] hover:bg-[#B89768] text-[#1C1B1A] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer"
                    >
                      <span>{newsletter.submitLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </form>
                )}
              </div>

              <p className="text-[11px] text-[#9E9990] mt-5 pt-4 border-t border-white/10">
                {newsletter.privacyNote}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Policy Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A8A49E]">
          <p className="tabular-nums text-center sm:text-left">
            &copy; {currentYear} {footer.copyrightEntity}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            {footer.legalLinks.map((legal) => (
              <Link
                key={legal.href}
                href={legal.href}
                className="hover:text-[#C69749] transition-colors"
              >
                {legal.label}
              </Link>
            ))}

            <button
              type="button"
              onClick={handleBackToTop}
              className="inline-flex items-center gap-1.5 text-[#FAF9F6] hover:text-[#C69749] transition-colors uppercase tracking-[0.16em] text-[11px] cursor-pointer"
            >
              <span>{footer.backToTopLabel}</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
