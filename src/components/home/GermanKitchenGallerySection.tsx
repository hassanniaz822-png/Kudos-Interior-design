import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { homeData } from '@/data/homeData';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';

export function GermanKitchenGallerySection() {
  const { germanKitchenGallery } = homeData;

  return (
    <section className="bg-bg-secondary py-20 lg:py-28 border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 xl:px-10">
        <SectionHeading
          eyebrow={germanKitchenGallery.kicker}
          title={germanKitchenGallery.title}
          subtitle={germanKitchenGallery.subtitle}
          align="center"
          theme="light"
          className="mb-14 lg:mb-16"
        />

        {/* 6-Photo Curated Architectural Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {germanKitchenGallery.images.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group relative aspect-[4/3] w-full overflow-hidden bg-[#191C20] border border-border-subtle"
            >
              <Image
                src={item.imageUrl}
                alt={item.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-300"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#FAF9F6] leading-snug group-hover:text-[#C69749] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-[#D8D3CB] mt-1.5 leading-relaxed">
                  {item.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 lg:mt-14 text-center">
          <Button href={germanKitchenGallery.ctaHref} variant="outline" size="md">
            <span>{germanKitchenGallery.ctaLabel}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
