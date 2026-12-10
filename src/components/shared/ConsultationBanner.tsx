import Image from 'next/image';
import { Calendar } from 'lucide-react';
import { homeData } from '@/data/homeData';
import { Button } from '@/components/ui/Button';

interface ConsultationBannerProps {
  content?: typeof homeData.ctaBanner;
}

export function ConsultationBanner({ content }: ConsultationBannerProps) {
  const banner = content ?? homeData.ctaBanner;

  return (
    <section className="relative overflow-hidden bg-[#30373E] py-20 lg:py-28">
      <Image
        src={banner.imageUrl}
        alt={banner.imageAlt}
        fill
        sizes="100vw"
        className="object-cover opacity-35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#30373E]/95 via-[#30373E]/90 to-[#30373E]/85"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 xl:px-10">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.22em] text-accent-gold font-bold mb-4">
            {banner.kicker}
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-bold text-white leading-[1.12] mb-8">
            {banner.title}
          </h2>
          {banner.description && (
            <p className="text-base text-[#EDEDED] leading-relaxed max-w-2xl mx-auto mb-8">
              {banner.description}
            </p>
          )}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              href={banner.primaryCtaHref}
              variant="primary"
              size="lg"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>{banner.primaryCtaLabel}</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
