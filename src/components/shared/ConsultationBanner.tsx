import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { homeData } from '@/data/homeData';
import type { CtaBannerContent } from '@/types/content';
import { Button } from '@/components/ui/Button';

interface ConsultationBannerProps {
  content?: CtaBannerContent;
}

export function ConsultationBanner({ content }: ConsultationBannerProps) {
  const banner = content ?? homeData.ctaBanner;

  return (
    <section className="relative overflow-hidden bg-[#191C20] py-24 lg:py-32">
      {/* Subtle Architectural Backdrop */}
      <Image
        src={banner.imageUrl}
        alt={banner.imageAlt}
        fill
        sizes="100vw"
        className="object-cover opacity-35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#191C20]/95 via-[#191C20]/82 to-[#191C20]/75"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 xl:px-10">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-[#C69749] font-medium mb-4">
            {banner.kicker}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#FAF9F6] leading-tight mb-5">
            {banner.title}
          </h2>
          <p className="text-base sm:text-lg text-[#D8D3CB] leading-relaxed max-w-2xl mx-auto mb-10">
            {banner.description}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              href={banner.primaryCtaHref}
              variant="primary"
              size="lg"
              className="bg-[#C69749] border-[#C69749] text-[#1C1B1A] hover:bg-[#B89768] hover:border-[#B89768] font-semibold"
            >
              <span>{banner.primaryCtaLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
            <Button
              href={banner.secondaryCtaHref}
              variant="outline"
              tone="dark"
              size="lg"
            >
              {banner.secondaryCtaLabel}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
