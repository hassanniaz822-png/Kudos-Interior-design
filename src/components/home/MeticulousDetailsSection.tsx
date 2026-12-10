import Image from 'next/image';
import { homeData } from '@/data/homeData';
import { MEDIA_ASSETS } from '@/data/media';
import { Button } from '@/components/ui/Button';

export function MeticulousDetailsSection() {
  const { meticulousDetails } = homeData;

  return (
    <section
      className="relative bg-[#30373E] py-16 lg:py-24 border-b border-white/10"
      style={{
        backgroundImage: `url(${MEDIA_ASSETS.brand.bgPattern3})`,
        backgroundPosition: 'bottom right',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="max-w-[1290px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Narrative + View Our Gallery */}
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[12px] uppercase tracking-[0.2em] text-[#DAA14C] font-bold">
              {meticulousDetails.kicker}
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-[1.15] tracking-[-0.025em]">
              {meticulousDetails.title}
            </h2>
            <p className="text-[15px] text-[#D1D5DB] leading-relaxed">
              {meticulousDetails.description}
            </p>
            <div className="pt-3">
              <Button href={meticulousDetails.ctaHref} variant="primary" size="lg">
                {meticulousDetails.ctaLabel}
              </Button>
            </div>
          </div>

          {/* Right Column: Dual Authentic Showcase Images */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#23262D] border border-white/10">
              <Image
                src={meticulousDetails.primaryImageUrl}
                alt={meticulousDetails.primaryImageAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#23262D] border border-white/10 sm:mt-8">
              <Image
                src={meticulousDetails.secondaryImageUrl}
                alt={meticulousDetails.secondaryImageAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
