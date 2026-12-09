import Link from 'next/link';
import { siteSettings } from '@/data/siteSettings';

interface KudosLogoProps {
  onClick?: () => void;
  size?: 'md' | 'lg';
}

export function KudosLogo({ onClick, size = 'lg' }: KudosLogoProps) {
  const { logoWordmark, logoSubtitle, brandLogo } = siteSettings;
  const wordmarkClasses =
    size === 'lg'
      ? 'font-serif text-[32px] sm:text-[36px] font-normal lowercase tracking-[0.04em] text-[#FAF9F6] leading-[0.88]'
      : 'font-serif text-[28px] sm:text-[32px] font-normal lowercase tracking-[0.04em] text-[#FAF9F6] leading-[0.88]';

  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={brandLogo.ariaLabel}
      className="group inline-flex flex-col shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C69749]"
    >
      <span className="relative inline-flex items-end pr-6 pt-2">
        <span className={wordmarkClasses}>{logoWordmark}</span>

        {brandLogo.showBirdMotif && (
          <svg
            viewBox="0 0 32 24"
            fill="none"
            className="w-6 h-5 absolute -top-0.5 right-0 text-[#C69749] group-hover:text-[#FAF9F6] transition-colors duration-200 pointer-events-none"
            aria-hidden="true"
          >
            {/* Delicate stylized perched/swooping bird silhouette above the end of kudos */}
            <path
              d="M4 18.5C9.5 16.5 13.5 13 17.2 8.2C18.6 6.4 20.6 5.2 22.8 5.4C24.2 5.5 25.4 6.2 26.2 7.2L29.5 6.4L26.8 9C26.5 12.2 24.4 15.1 20.7 16.8C17.4 18.3 13.5 18.6 9.8 18.2L4 18.5Z"
              fill="currentColor"
              fillOpacity="0.92"
            />
            <path
              d="M16.2 10.6C13.6 7.4 10.4 5 6.2 3.8C9.8 6.4 12.1 9.1 13.8 12.1"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
          </svg>
        )}
      </span>

      <span className="mt-1.5 pt-1 border-t border-white/15 text-[8.5px] font-sans font-medium uppercase tracking-[0.4em] text-[#C69749] group-hover:text-[#FAF9F6] transition-colors">
        {logoSubtitle}
      </span>
    </Link>
  );
}
