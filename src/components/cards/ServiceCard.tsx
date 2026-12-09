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
      className="group flex flex-col bg-surface border border-border-subtle transition-colors duration-300 hover:border-[#C69749]/80"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#191C20]">
        <Image
          src={card.imageUrl}
          alt={card.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
        />
        <div className="absolute inset-x-0 bottom-0 p-6">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#C69749] font-medium mb-1.5">
            {card.kicker}
          </p>
          <h3 className="font-serif text-2xl sm:text-[26px] font-normal text-[#FAF9F6] leading-snug">
            {card.title}
          </h3>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-between p-6">
        <p className="text-sm text-text-muted leading-relaxed mb-6">
          {card.summary}
        </p>
        <span className="inline-flex items-center justify-between gap-2 pt-4 border-t border-border-subtle text-[11px] uppercase tracking-[0.16em] font-semibold text-text-primary group-hover:text-accent-gold-hover transition-colors">
          <span>{card.ctaLabel}</span>
          <ArrowRight
            className="w-3.5 h-3.5 shrink-0 text-[#C69749] transition-transform duration-300 group-hover:translate-x-1.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
