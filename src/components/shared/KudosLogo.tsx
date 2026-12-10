import Link from 'next/link';
import { siteSettings } from '@/data/siteSettings';

export type KudosLogoSize = 'sm' | 'md' | 'lg';

interface KudosLogoProps {
  onClick?: () => void;
  size?: KudosLogoSize;
  className?: string;
}

const SIZE_CLASSES: Record<KudosLogoSize, string> = {
  sm: 'h-9 w-auto',
  md: 'h-11 w-auto',
  lg: 'h-12 sm:h-[52px] w-auto',
};

export function KudosLogo({
  onClick,
  size = 'lg',
  className = '',
}: KudosLogoProps) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={siteSettings.brandLogo.ariaLabel}
      className={`inline-flex items-center shrink-0 select-none transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-gold ${className}`.trim()}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={siteSettings.logoImageUrl}
        alt={siteSettings.brandLogo.alt}
        className={`${SIZE_CLASSES[size]} object-contain`}
      />
    </Link>
  );
}
