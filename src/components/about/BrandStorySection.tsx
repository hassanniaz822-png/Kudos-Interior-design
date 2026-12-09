import Image from 'next/image';
import { aboutData } from '@/data/aboutData';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function BrandStorySection() {
  const { heritage } = aboutData;

  return (
    <section className="bg-bg-primary py-20 lg:py-28 border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 xl:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Editorial Heritage Narrative & Studio Metrics */}
          <div className="lg:col-span-6 space-y-7">
            <SectionHeading
              eyebrow={heritage.kicker}
              title={heritage.title}
              align="left"
              theme="light"
            />

            <div className="space-y-4 text-base text-text-muted leading-relaxed">
              {heritage.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-border-subtle">
              {heritage.metrics.map((metric) => (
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
          </div>

          {/* Right: Architectural Offset Frame & Dual-Image Composition */}
          <div className="lg:col-span-6">
            <div className="relative pt-4 pr-4 sm:pt-6 sm:pr-6 pb-10 sm:pb-14">
              <div
                aria-hidden="true"
                className="absolute top-0 right-0 left-8 bottom-16 sm:left-12 sm:bottom-20 border border-[#B89768]/45 pointer-events-none"
              />

              <div className="relative aspect-[4/3] w-full overflow-hidden bg-bg-secondary border border-border-subtle">
                <Image
                  src={heritage.imageUrl}
                  alt={heritage.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="relative sm:absolute sm:bottom-0 sm:left-0 mt-4 sm:mt-0 w-full sm:w-56 md:w-64 aspect-[4/3] overflow-hidden bg-surface border border-border-subtle shadow-[0_18px_40px_rgba(28,27,26,0.1)]">
                <Image
                  src={heritage.secondaryImageUrl}
                  alt={heritage.secondaryImageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, 256px"
                  className="object-cover"
                />
              </div>

              <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-3 sm:right-6 bg-surface border border-border-subtle px-5 py-3.5 shadow-[0_12px_30px_rgba(28,27,26,0.06)]">
                <p className="font-serif text-lg text-text-primary">
                  {heritage.establishedYear}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
