'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from 'lucide-react';
import { siteSettings } from '@/data/siteSettings';
import { KudosLogo } from '@/components/shared/KudosLogo';
import type { SocialLink } from '@/types/content';

function SocialIcon({ platform }: { platform: SocialLink['platform'] }) {
  if (platform === 'Instagram') {
    return <Instagram className="w-4 h-4" aria-hidden="true" />;
  }
  if (platform === 'YouTube') {
    return <Youtube className="w-4 h-4" aria-hidden="true" />;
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
  if (platform === 'Houzz') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-4 h-4"
        aria-hidden="true"
      >
        <path d="M12.5 3L5 7.4V21h5.2v-5.8h3.6V21H19V11.2L12.5 7.5V3z" />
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
  const phoneHref = `tel:${siteSettings.phone.replace(/[^+\d]/g, '')}`;
  const emailHref = `mailto:${siteSettings.email}`;

  const [emailInput, setEmailInput] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsletterSubmit = async (event: FormEvent<HTMLFormElement>) => {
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
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed, source: 'footer' }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setErrorMessage(
          data.error ?? 'Unable to subscribe right now. Please try again.'
        );
        return;
      }

      setIsSubscribed(true);
      setEmailInput('');
    } catch {
      setErrorMessage('Network error while subscribing. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="bg-[#23262D] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 xl:px-10 pt-16 lg:pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14">
          {/* Column 1: Brand Block, Contact Info & Socials */}
          <div className="lg:col-span-3 space-y-5">
            <KudosLogo size="lg" />

            <p className="text-sm text-[#9B9B9B] leading-relaxed">
              {footer.brandSummary}
            </p>

            <ul className="space-y-3 text-sm text-[#EDEDED]">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-accent-gold shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{siteSettings.showroomAddress.fullAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-accent-gold shrink-0" aria-hidden="true" />
                <a
                  href={phoneHref}
                  className="hover:text-accent-gold transition-colors tabular-nums"
                >
                  {siteSettings.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-accent-gold shrink-0" aria-hidden="true" />
                <a
                  href={emailHref}
                  className="hover:text-accent-gold transition-colors break-all"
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
                  className="inline-flex items-center justify-center w-9 h-9 bg-[#30373E] border border-white/10 text-white/85 hover:border-accent-gold hover:text-accent-gold transition-colors"
                >
                  <SocialIcon platform={social.platform} />
                </a>
              ))}
            </div>
          </div>

          {/* Columns 2-4: German Kitchens, Fitted Wardrobes, Quick Links */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-6">
            {footer.linkColumns.map((column) => (
              <div key={column.id}>
                <h3 className="text-xs uppercase tracking-[0.16em] text-white font-bold mb-5 pb-2.5 border-b border-white/10">
                  {column.title}
                </h3>
                <ul className="space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-[#9B9B9B] hover:text-accent-gold transition-colors inline-flex items-center gap-1.5"
                      >
                        <span>{link.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Column 5: Planning Home Renovation? Newsletter Box */}
          <div className="md:col-span-2 lg:col-span-3">
            <div className="bg-[#30373E] border border-white/10 p-6 sm:p-7 h-full flex flex-col justify-between">
              <div>
                <h3 className="text-xs uppercase tracking-[0.14em] text-accent-gold font-bold mb-3">
                  {newsletter.heading}
                </h3>
                <p className="text-sm text-[#EDEDED] leading-relaxed mb-5">
                  {newsletter.description}
                </p>

                {isSubscribed ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="bg-[#23262D] border border-accent-gold/50 p-4 space-y-2.5"
                  >
                    <div className="flex items-center gap-2 text-accent-gold">
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <p className="text-xs uppercase tracking-[0.12em] font-bold">
                        {newsletter.confirmationTitle}
                      </p>
                    </div>
                    <p className="text-xs text-[#EDEDED] leading-relaxed">
                      {newsletter.confirmationMessage}
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsSubscribed(false)}
                      className="text-[11px] uppercase tracking-[0.14em] text-accent-gold hover:text-white transition-colors underline underline-offset-4 cursor-pointer"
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
                        className="w-full bg-[#23262D] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-[#9B9B9B] focus:border-accent-gold focus:outline-none transition-colors"
                      />
                      {errorMessage && (
                        <p className="text-xs text-[#E5989B] mt-2" role="alert">
                          {errorMessage}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-2 bg-accent-gold hover:bg-accent-gold-hover disabled:opacity-60 text-white px-5 py-3 text-xs font-extrabold uppercase tracking-[0.11em] transition-colors cursor-pointer"
                    >
                      <span>
                        {isSubmitting ? 'Subscribing...' : newsletter.submitLabel}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </form>
                )}
              </div>

              <p className="text-[11px] text-[#9B9B9B] mt-5 pt-4 border-t border-white/10">
                {newsletter.privacyNote}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Policy Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9B9B9B]">
          <p className="text-center sm:text-left">{siteSettings.copyright}</p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            {footer.legalLinks.map((legal) => (
              <Link
                key={legal.href}
                href={legal.href}
                className="hover:text-accent-gold transition-colors"
              >
                {legal.label}
              </Link>
            ))}

            <Link
              href="/admin"
              className="hover:text-accent-gold transition-colors text-[#9B9B9B]"
            >
              Admin Preview
            </Link>

            <button
              type="button"
              onClick={handleBackToTop}
              className="inline-flex items-center gap-1.5 text-white hover:text-accent-gold transition-colors uppercase tracking-[0.14em] text-[11px] font-bold cursor-pointer"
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
