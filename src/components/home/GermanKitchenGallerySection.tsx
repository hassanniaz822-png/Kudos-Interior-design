import Image from 'next/image';
import Link from 'next/link';
import { homeData } from '@/data/homeData';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function GermanKitchenGallerySection() {
  const { germanKitchenGallery } = homeData;

  return (
    <section className="bg-[#23262D] py-16 lg:py-24 border-b border-white/10">
      <div className="max-w-[1290px] mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow={germanKitchenGallery.kicker}
          title={germanKitchenGallery.title}
          subtitle={germanKitchenGallery.subtitle}
          align="center"
          theme="dark"
          className="mb-12 lg:mb-14"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {germanKitchenGallery.images.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group flex flex-col bg-[#30373E] border border-white/10 hover:border-[#DAA14C] transition-colors duration-300"
            >
              <div className="relative aspect-[850/520] w-full overflow-hidden bg-[#1e2127]">
                <Image
                  src={item.imageUrl}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <h3 className="text-lg font-bold text-white leading-snug group-hover:text-[#DAA14C] transition-colors mb-2.5">
                  {item.title}
                </h3>
                <p className="text-xs uppercase tracking-[0.14em] text-[#DAA14C] font-bold">
                  {item.categories.join(', ')}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
