import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { homeData } from '@/data/homeData';
import { kitchenRangesData } from '@/data/servicesData';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';

export function CollectionsPreviewSection() {
  const { collectionsPreviewIntro } = homeData;
  const featuredRanges = kitchenRangesData.slice(0, 3);
  const [leadRange, ...secondaryRanges] = featuredRanges;

  if (!leadRange) return null;

  return (
    <section className="bg-bg-primary py-20 lg:py-28 border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 xl:px-10">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14 lg:mb-16">
          <SectionHeading
            eyebrow={collectionsPreviewIntro.kicker}
            title={collectionsPreviewIntro.title}
            subtitle={collectionsPreviewIntro.subtitle}
            align="left"
            theme="light"
          />
          {collectionsPreviewIntro.ctaLabel && collectionsPreviewIntro.ctaHref && (
            <div className="shrink-0">
              <Button
                href={collectionsPreviewIntro.ctaHref}
                variant="outline"
                size="md"
              >
                {collectionsPreviewIntro.ctaLabel}
              </Button>
            </div>
          )}
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Primary Feature Range */}
          <Link
            href={`/kitchen-collections#${leadRange.slug}`}
            className="group lg:col-span-6 flex flex-col bg-surface border border-border-subtle transition-colors duration-300 hover:border-[#B89768]/75"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-text-primary">
              <Image
                src={leadRange.imageUrl}
                alt={leadRange.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="absolute top-4 left-4 bg-bg-primary/95 border border-border-subtle px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-medium text-text-primary">
                {leadRange.style}
              </span>
            </div>

            <div className="flex-1 flex flex-col justify-between p-7 lg:p-9">
              <div>
                <div className="flex items-baseline justify-between gap-4 mb-2">
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal text-text-primary group-hover:text-accent-gold-hover transition-colors">
                    {leadRange.name}
                  </h3>
                  <span className="text-xs text-text-muted tabular-nums whitespace-nowrap">
                    {leadRange.startingGuidePrice}
                  </span>
                </div>
                <p className="text-sm text-accent-gold-hover mb-3">
                  {leadRange.tagline}
                </p>
                <p className="text-sm text-text-muted leading-relaxed">
                  {leadRange.description}
                </p>
              </div>

              <div className="mt-7 pt-6 border-t border-border-subtle flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-4">
                  {leadRange.availableFinishes.map((finish) => (
                    <span
                      key={finish.name}
                      className="inline-flex items-center gap-2 text-xs text-text-muted"
                    >
                      <span
                        className="w-3.5 h-3.5 border border-border-subtle shrink-0"
                        style={{ backgroundColor: finish.hexPreview }}
                        aria-hidden="true"
                      />
                      <span>{finish.name}</span>
                    </span>
                  ))}
                </div>
                <ArrowRight
                  className="w-4 h-4 text-text-primary group-hover:text-accent-gold-hover group-hover:translate-x-1 transition-all"
                  aria-hidden="true"
                />
              </div>
            </div>
          </Link>

          {/* Secondary Stacked Editorial Cards */}
          <div className="lg:col-span-6 flex flex-col gap-7">
            {secondaryRanges.map((range) => (
              <Link
                key={range.id}
                href={`/kitchen-collections#${range.slug}`}
                className="group flex-1 grid grid-cols-1 sm:grid-cols-12 bg-surface border border-border-subtle transition-colors duration-300 hover:border-[#B89768]/75"
              >
                <div className="relative sm:col-span-5 aspect-[4/3] sm:aspect-auto min-h-[220px] overflow-hidden bg-text-primary">
                  <Image
                    src={range.imageUrl}
                    alt={range.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 40vw, 22vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute top-3.5 left-3.5 bg-bg-primary/95 border border-border-subtle px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] font-medium text-text-primary">
                    {range.style}
                  </span>
                </div>

                <div className="sm:col-span-7 flex flex-col justify-between p-6 lg:p-7">
                  <div>
                    <h3 className="font-serif text-2xl font-normal text-text-primary group-hover:text-accent-gold-hover transition-colors">
                      {range.name}
                    </h3>
                    <p className="text-xs text-text-muted mt-1 tabular-nums">
                      {range.startingGuidePrice}
                    </p>
                    <p className="mt-3 text-sm text-text-muted leading-relaxed line-clamp-3">
                      {range.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-border-subtle flex items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-3">
                      {range.availableFinishes.slice(0, 2).map((finish) => (
                        <span
                          key={finish.name}
                          className="inline-flex items-center gap-1.5 text-xs text-text-muted"
                        >
                          <span
                            className="w-3 h-3 border border-border-subtle shrink-0"
                            style={{ backgroundColor: finish.hexPreview }}
                            aria-hidden="true"
                          />
                          <span>{finish.name}</span>
                        </span>
                      ))}
                    </div>
                    <ArrowRight
                      className="w-4 h-4 text-text-primary group-hover:text-accent-gold-hover group-hover:translate-x-1 transition-all shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
