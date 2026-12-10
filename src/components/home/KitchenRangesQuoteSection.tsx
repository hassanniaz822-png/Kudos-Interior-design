import Image from 'next/image';
import { homeData } from '@/data/homeData';
import { MEDIA_ASSETS } from '@/data/media';
import { Button } from '@/components/ui/Button';

export function KitchenRangesQuoteSection() {
  const { kitchenRangesQuote } = homeData;

  return (
    <section
      className="relative bg-[#30373E] py-16 lg:py-24 border-b border-white/10"
      style={{
        backgroundImage: `url(${MEDIA_ASSETS.brand.bgPattern4})`,
        backgroundPosition: 'right center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="max-w-[1290px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Kitchen Ranges Photo */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#23262D] border border-white/10">
              <Image
                src={kitchenRangesQuote.imageUrl}
                alt={kitchenRangesQuote.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Column: Copy + Get a quick quote CTA */}
          <div className="lg:col-span-6 space-y-6">
            {kitchenRangesQuote.kicker && (
              <p className="text-[12px] uppercase tracking-[0.2em] text-[#DAA14C] font-bold">
                {kitchenRangesQuote.kicker}
              </p>
            )}
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-[1.15] tracking-[-0.025em]">
              {kitchenRangesQuote.title}
            </h2>
            <p className="text-[15px] sm:text-base text-[#D1D5DB] leading-relaxed">
              {kitchenRangesQuote.description}
            </p>
            <div className="pt-2">
              <Button href={kitchenRangesQuote.ctaHref} variant="primary" size="lg">
                {kitchenRangesQuote.ctaLabel}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
