import Image from 'next/image';
import Link from 'next/link';
import type { BreadcrumbItem } from '@/types/content';

interface PageHeroProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  imageAlt: string;
}

export function PageHero({
  breadcrumbs,
  eyebrow,
  title,
  subtitle,
  imageUrl,
  imageAlt,
}: PageHeroProps) {
  return (
    <section className="relative min-h-[38vh] lg:min-h-[44vh] w-full overflow-hidden bg-[#23262D] flex items-end">
      <Image
        src={imageUrl}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0e1013]/80 via-[#0e1013]/55 to-[#23262D]/90"
      />

      <div className="relative z-10 w-full max-w-[1290px] mx-auto px-5 sm:px-8 pt-28 pb-12 lg:pb-16">
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex flex-wrap items-center gap-2 text-xs tracking-wide text-[#D1D5DB]">
            {breadcrumbs.map((crumb, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return (
                <li key={crumb.label} className="inline-flex items-center gap-2">
                  {index > 0 && (
                    <span className="text-white/40" aria-hidden="true">
                      /
                    </span>
                  )}
                  {crumb.href && !isLast ? (
                    <Link
                      href={crumb.href}
                      className="hover:text-[#DAA14C] transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span
                      aria-current={isLast ? 'page' : undefined}
                      className="text-white font-semibold"
                    >
                      {crumb.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <p className="text-[12px] uppercase tracking-[0.2em] text-[#DAA14C] font-bold mb-3">
          {eyebrow}
        </p>
        <h1 className="text-3xl sm:text-4xl lg:text-[48px] font-bold text-white leading-[1.12] tracking-[-0.025em] max-w-4xl mb-3">
          {title}
        </h1>
        <p className="text-[15px] sm:text-lg text-[#E5E7EB] leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
