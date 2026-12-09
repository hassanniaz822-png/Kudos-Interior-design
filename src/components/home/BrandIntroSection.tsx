import Image from 'next/image';
import { ArrowRight, Check } from 'lucide-react';
import { homeData } from '@/data/homeData';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';

export function BrandIntroSection() {
  const { brandStory } = homeData;

  return (
    <section className="bg-bg-primary py-20 lg:py-28 border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 xl:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Editorial Story, Highlights & Metrics */}
          <div className="lg:col-span-6 space-y-7">
            <SectionHeading
              eyebrow={brandStory.kicker}
              title={brandStory.title}
              align="left"
              theme="light"
            />

            <div className="space-y-4 text-base text-text-muted leading-relaxed">
              {brandStory.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Craftsmanship Highlights */}
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {brandStory.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2 text-xs font-medium tracking-wide text-text-primary"
                >
                  <Check
                    className="w-4 h-4 text-accent-gold shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            {/* Metrics Strip */}
            <div className="grid grid-cols-3 gap-6 py-6 border-y border-border-subtle">
              {brandStory.metrics.map((metric) => (
                <div key={metric.label}>
                  <p className="font-serif text-2xl sm:text-3xl font-medium text-text-primary tabular-nums">
                    {metric.value}
                  </p>
                  <p className="text-xs text-text-muted mt-1 leading-snug">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-1">
              <Button href={brandStory.ctaHref} variant="outline" size="md">
                <span>{brandStory.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          {/* Right Column: Dual-Image Architectural Composition */}
          <div className="lg:col-span-6">
            <div className="relative pt-4 pr-4 sm:pt-6 sm:pr-6 pb-10 sm:pb-14">
              {/* Architectural Offset Brass Border */}
              <div
                aria-hidden="true"
                className="absolute top-0 right-0 left-8 bottom-16 sm:left-12 sm:bottom-20 border border-[#B89768]/45 pointer-events-none"
              />

              {/* Primary Feature Image */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-bg-secondary border border-border-subtle">
                <Image
                  src={brandStory.imageUrl}
                  alt={brandStory.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              {/* Overlapping Secondary Inset Image */}
              <div className="relative sm:absolute sm:bottom-0 sm:left-0 mt-4 sm:mt-0 w-full sm:w-56 md:w-64 aspect-[4/3] overflow-hidden bg-surface border border-border-subtle shadow-[0_18px_40px_rgba(28,27,26,0.1)]">
                <Image
                  src={brandStory.secondaryImageUrl}
                  alt={brandStory.secondaryImageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, 256px"
                  className="object-cover"
                />
              </div>

              {/* Architectural Experience Placard */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-3 sm:right-6 bg-surface border border-border-subtle px-5 py-4 shadow-[0_12px_30px_rgba(28,27,26,0.06)]">
                <p className="text-[10px] uppercase tracking-[0.22em] text-accent-gold font-medium">
                  {brandStory.badgeEyebrow}
                </p>
                <p className="font-serif text-lg text-text-primary mt-0.5">
                  {brandStory.badgeTitle}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
