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
    <section className="relative min-h-[44vh] lg:min-h-[52vh] w-full overflow-hidden bg-text-primary flex items-end">
      {/* Background Architectural Image */}
      <Image
        src={imageUrl}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* Dark Gradient Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-black/60"
      />

      {/* Foreground Copy & Breadcrumbs */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-6 xl:px-10 pt-24 pb-14 lg:pb-16">
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex flex-wrap items-center gap-2 text-xs tracking-wide text-[#D8D3CB]">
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
                      className="hover:text-[#B89768] transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span
                      aria-current={isLast ? 'page' : undefined}
                      className="text-[#FAF9F6] font-medium"
                    >
                      {crumb.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <p className="text-xs uppercase tracking-[0.25em] text-[#B89768] font-medium mb-3.5">
          {eyebrow}
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-normal text-[#FAF9F6] leading-[1.08] max-w-4xl mb-4">
          {title}
        </h1>
        <p className="text-base sm:text-lg text-[#EAE5DD] leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
