import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, Play } from 'lucide-react';
import { homeData } from '@/data/homeData';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';

export function KitchenFeaturesReelsSection() {
  const { kitchenFeaturesReels } = homeData;
  const { reelPreview } = kitchenFeaturesReels;

  return (
    <section className="bg-bg-primary py-20 lg:py-28 border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 xl:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Editorial Copy & Watch Reels CTA */}
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow={kitchenFeaturesReels.kicker}
              title={kitchenFeaturesReels.title}
              align="left"
              theme="light"
            />

            <p className="text-base text-text-muted leading-relaxed">
              {kitchenFeaturesReels.description}
            </p>

            <ul className="space-y-3 pt-1">
              {kitchenFeaturesReels.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm font-medium text-text-primary"
                >
                  <Check
                    className="w-4 h-4 text-[#C69749] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-3">
              <Button href={kitchenFeaturesReels.ctaHref} variant="primary" size="lg">
                <span>{kitchenFeaturesReels.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          {/* Right Column: Interactive Reel Showcase Preview Card */}
          <div className="lg:col-span-6">
            <Link
              href={reelPreview.href}
              className="group relative block aspect-[4/3] w-full overflow-hidden bg-[#191C20] border border-border-subtle shadow-[0_20px_50px_rgba(28,27,26,0.12)]"
            >
              <Image
                src={reelPreview.imageUrl}
                alt={reelPreview.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/25"
              />

              {/* Centered Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#C69749] text-[#1C1B1A] shadow-[0_12px_30px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:scale-110">
                  <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
                </span>
              </div>

              {/* Bottom Caption Strip */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#C69749] font-medium mb-1.5 tabular-nums">
                  {reelPreview.badge}
                </p>
                <p className="font-serif text-2xl text-[#FAF9F6] leading-snug">
                  {reelPreview.title}
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
