import { homeData } from '@/data/homeData';
import type { AdminSiteContent } from '@/types/admin';
import { Button } from '@/components/ui/Button';

export function BrandIntroSection({
  storyOverride,
}: {
  storyOverride?: AdminSiteContent['brandStory'];
} = {}) {
  const baseStory = homeData.brandStory;
  const brandStory = storyOverride
    ? {
        ...baseStory,
        yearsNumber: storyOverride.yearsNumber,
        yearsLabel: storyOverride.yearsLabel,
        kicker: storyOverride.kicker,
        title: storyOverride.title,
        paragraphs: [
          storyOverride.paragraph,
          ...baseStory.paragraphs.slice(1),
        ],
        ctaLabel: storyOverride.ctaLabel,
        ctaHref: storyOverride.ctaHref,
      }
    : baseStory;

  return (
    <section className="bg-[#23262D] py-16 lg:py-24 border-b border-white/10">
      <div className="max-w-[1290px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Oversized 41 Years Stat Block */}
          <div className="lg:col-span-4 flex flex-col items-start lg:border-r lg:border-white/10 lg:pr-10">
            <span className="text-[76px] sm:text-[96px] font-extrabold leading-none text-[#DAA14C] tracking-[-0.03em] tabular-nums">
              {brandStory.yearsNumber}
            </span>
            <p className="mt-3 text-lg sm:text-xl font-bold text-white leading-snug max-w-[230px]">
              {brandStory.yearsLabel}
            </p>
          </div>

          {/* Right Column: Luxury German Kitchens Intro & Continue Reading CTA */}
          <div className="lg:col-span-8 space-y-5">
            <p className="text-[12px] uppercase tracking-[0.2em] text-[#DAA14C] font-bold">
              {brandStory.kicker}
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-[1.15] tracking-[-0.025em]">
              {brandStory.title}
            </h2>
            <div className="space-y-4 text-[15px] sm:text-base text-[#C4C8CF] leading-relaxed max-w-3xl">
              {brandStory.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            <div className="pt-2">
              <Button href={brandStory.ctaHref} variant="primary" size="md">
                {brandStory.ctaLabel}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
