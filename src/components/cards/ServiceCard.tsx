import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { FeaturedHomeServiceCard } from '@/types/content';

interface ServiceCardProps {
  card: FeaturedHomeServiceCard;
}

export function ServiceCard({ card }: ServiceCardProps) {
  return (
    <Link
      href={card.href}
      className="group relative block aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-[#30373E] border border-white/10 transition-colors duration-300 hover:border-[#DAA14C]"
    >
      <Image
        src={card.imageUrl}
        alt={card.imageAlt}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#14171c]/90 via-[#14171c]/45 to-[#14171c]/20"
      />

      <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8 lg:p-10">
        {card.kicker && (
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#DAA14C] font-bold mb-1.5">
            {card.kicker}
          </p>
        )}
        <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight mb-2.5">
          {card.title}
        </h3>
        <p className="text-sm sm:text-[15px] text-[#E5E7EB] leading-relaxed max-w-md mb-5">
          {card.summary}
        </p>
        <div>
          <span className="inline-flex items-center gap-2 bg-[#DAA14C] group-hover:bg-[#E7B161] text-white px-5 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.12em] transition-colors">
            <span>{card.ctaLabel}</span>
            <ArrowRight
              className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}
