import Link from 'next/link';
import { siteSettings } from '@/data/siteSettings';

export type KudosLogoSize = 'sm' | 'md' | 'lg';

interface KudosLogoProps {
  onClick?: () => void;
  size?: KudosLogoSize;
  className?: string;
}

const SIZE_STYLES: Record<
  KudosLogoSize,
  {
    wrapperPadding: string;
    wordmark: string;
    subtitle: string;
    bird: string;
  }
> = {
  sm: {
    wrapperPadding: 'pt-2.5',
    wordmark: 'text-[28px] tracking-[-0.045em]',
    subtitle: 'text-[6.5px] mt-1',
    bird: 'w-[28px] h-[23px] -top-[12px] -right-[6px]',
  },
  md: {
    wrapperPadding: 'pt-3',
    wordmark: 'text-[32px] tracking-[-0.045em]',
    subtitle: 'text-[7px] mt-1.5',
    bird: 'w-[32px] h-[26px] -top-[13px] -right-[7px]',
  },
  lg: {
    wrapperPadding: 'pt-3.5',
    wordmark: 'text-[36px] sm:text-[40px] tracking-[-0.045em]',
    subtitle: 'text-[7.5px] sm:text-[8px] mt-1.5',
    bird: 'w-[35px] h-[29px] sm:w-[39px] sm:h-[32px] -top-[14px] sm:-top-[16px] -right-[7px] sm:-right-[8px]',
  },
};

export function KudosLogo({
  onClick,
  size = 'lg',
  className = '',
}: KudosLogoProps) {
  const { logoWordmark, logoSubtitle, brandLogo } = siteSettings;
  const styles = SIZE_STYLES[size];
  const subtitleChars = Array.from(logoSubtitle);

  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={brandLogo.ariaLabel}
      className={`group inline-flex flex-col items-stretch w-fit shrink-0 whitespace-nowrap select-none text-white transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C69749] ${styles.wrapperPadding} ${className}`.trim()}
    >
      {/* Top Row: Geometric "kudos" Wordmark + Delicate Single-Line Bird Motif */}
      <span className="relative inline-block" aria-hidden="true">
        <span
          className={`block font-logo font-medium lowercase leading-[0.82] text-white ${styles.wordmark}`}
        >
          {logoWordmark}
        </span>

        {brandLogo.showBirdMotif && (
          <svg
            viewBox="0 0 44 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={`absolute pointer-events-none text-white ${styles.bird}`}
            aria-hidden="true"
          >
            {/* Delicate single-line outline bird: beak up-left, upper wing sweeping up-right, clean lower/tail contour */}
            <path
              d="M7.5 11.2 L3.2 8.8 L7.4 13.6 C7.6 19.6 11.8 24.4 18.6 25.8 C23.4 26.8 28.4 26.2 35.8 28.8 C30.4 24.4 27.6 21.8 26.6 19.6 C29.8 14.2 34.4 8.8 40.6 4.4 C33.4 6.2 26.8 10.2 21.6 15.8 C19.2 14.4 16.4 13.2 14.2 11.2 C12.4 9.6 9.8 9.6 7.5 11.2 Z"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Subtle single feather sweep along the upper wing */}
            <path
              d="M21.6 15.8 C25.6 12.2 30.8 9.2 36.2 7.2"
              stroke="currentColor"
              strokeWidth="1.15"
              strokeLinecap="round"
            />
          </svg>
        )}
      </span>

      {/* Bottom Row: "INTERIOR DESIGNS" aligned edge-to-edge across wordmark width */}
      <span
        aria-hidden="true"
        className={`w-full flex items-center justify-between font-subtitle font-normal uppercase leading-none text-white/95 ${styles.subtitle}`}
      >
        {subtitleChars.map((char, index) => (
          <span key={index} className={char === ' ' ? 'w-[0.35em]' : ''}>
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </span>
    </Link>
  );
}
