import Image from 'next/image';
import { ArrowRight, Check } from 'lucide-react';
import { homeData } from '@/data/homeData';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';

export function MeticulousDetailsSection() {
  const { meticulousDetails } = homeData;

  return (
    <section className="bg-bg-primary py-20 lg:py-28 border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 xl:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Architectural Detail Imagery Composition */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative pt-4 pl-4 sm:pt-6 sm:pl-6 pb-10 sm:pb-14">
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 right-10 bottom-16 sm:right-14 sm:bottom-20 border border-[#C69749]/45 pointer-events-none"
              />

              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#191C20] border border-border-subtle">
                <Image
                  src={meticulousDetails.primaryImageUrl}
                  alt={meticulousDetails.primaryImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="relative sm:absolute sm:bottom-0 sm:right-0 mt-4 sm:mt-0 w-full sm:w-60 md:w-72 aspect-[4/3] overflow-hidden bg-surface border border-border-subtle shadow-[0_18px_40px_rgba(28,27,26,0.12)]">
                <Image
                  src={meticulousDetails.secondaryImageUrl}
                  alt={meticulousDetails.secondaryImageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, 288px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Craftsmanship Copy & Gallery Link */}
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <SectionHeading
              eyebrow={meticulousDetails.kicker}
              title={meticulousDetails.title}
              align="left"
              theme="light"
            />

            <p className="text-base text-text-muted leading-relaxed">
              {meticulousDetails.description}
            </p>

            <ul className="space-y-3 pt-1">
              {meticulousDetails.detailPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm font-medium text-text-primary"
                >
                  <Check
                    className="w-4 h-4 text-[#C69749] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="pt-3">
              <Button href={meticulousDetails.ctaHref} variant="outline" size="md">
                <span>{meticulousDetails.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
