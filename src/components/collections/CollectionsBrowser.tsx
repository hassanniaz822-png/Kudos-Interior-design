'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type {
  CollectionsPageCopy,
  KitchenRange,
  KitchenStyleFilter,
} from '@/types/content';
import { Button } from '@/components/ui/Button';

interface CollectionsBrowserProps {
  ranges: KitchenRange[];
  copy: CollectionsPageCopy;
}

type ActiveFilter = 'ALL' | KitchenStyleFilter;

const STYLE_ORDER: KitchenStyleFilter[] = [
  'Handle less',
  'Modern',
  'Shaker Style',
  'Traditional',
  'Spice Kitchen',
];

export function CollectionsBrowser({ ranges, copy }: CollectionsBrowserProps) {
  const [activeFilter, setActiveFilter] = useState<ActiveFilter>('ALL');

  const availableStyles = useMemo(() => {
    const present = new Set<KitchenStyleFilter>();
    for (const range of ranges) {
      for (const cat of range.categories) {
        present.add(cat);
      }
    }
    return STYLE_ORDER.filter((style) => present.has(style));
  }, [ranges]);

  const filteredRanges = useMemo(() => {
    if (activeFilter === 'ALL') return ranges;
    return ranges.filter((range) => range.categories.includes(activeFilter));
  }, [ranges, activeFilter]);

  return (
    <div>
      {/* Interactive Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter kitchens by style"
        className="flex flex-wrap items-center gap-2.5 pb-8 mb-10 border-b border-[#E8E8E8]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeFilter === 'ALL'}
          onClick={() => setActiveFilter('ALL')}
          className={`px-5 py-2.5 text-xs uppercase tracking-[0.14em] font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            activeFilter === 'ALL'
              ? 'bg-[#DAA14C] text-white border border-[#DAA14C]'
              : 'bg-white text-[#535353] border border-[#E8E8E8] hover:border-[#DAA14C] hover:text-[#202020]'
          }`}
        >
          {copy.allFilterLabel} ({ranges.length})
        </button>

        {availableStyles.map((style) => {
          const isActive = activeFilter === style;
          const count = ranges.filter((r) => r.categories.includes(style)).length;
          return (
            <button
              key={style}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(style)}
              className={`px-5 py-2.5 text-xs uppercase tracking-[0.14em] font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#DAA14C] text-white border border-[#DAA14C]'
                  : 'bg-white text-[#535353] border border-[#E8E8E8] hover:border-[#DAA14C] hover:text-[#202020]'
              }`}
            >
              {copy.styleLabels[style]} ({count})
            </button>
          );
        })}
      </div>

      {/* Kitchen Ranges Grid */}
      {filteredRanges.length === 0 ? (
        <div className="bg-[#F8F8F8] border border-[#E8E8E8] p-12 text-center text-[#535353]">
          {copy.emptyStateMessage}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredRanges.map((range) => (
            <article
              key={range.id}
              id={range.slug}
              className="scroll-mt-28 group flex flex-col bg-white border border-[#E8E8E8] hover:border-[#DAA14C] transition-colors"
            >
              <div className="relative aspect-[850/520] w-full overflow-hidden bg-[#23262D]">
                <Image
                  src={range.imageUrl}
                  alt={range.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {range.location && (
                  <span className="absolute top-3.5 left-3.5 bg-[#23262D]/90 text-white px-3 py-1 text-[10px] uppercase tracking-[0.16em] font-bold">
                    {range.location}
                  </span>
                )}
              </div>

              <div className="flex-1 flex flex-col justify-between p-6 lg:p-7">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#DAA14C] font-bold mb-2">
                    {range.categories.join(' · ')}
                  </p>
                  <h2 className="text-xl font-bold text-[#202020] leading-snug mb-3">
                    {range.name}
                  </h2>
                  <p className="text-sm text-[#535353] leading-relaxed mb-6">
                    {range.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E8E8E8] flex items-center justify-between gap-3">
                  <Button
                    href={`${copy.enquireCtaHref}?range=${encodeURIComponent(range.name)}`}
                    variant="primary"
                    size="sm"
                  >
                    {copy.enquireCtaLabel}
                  </Button>
                  <Link
                    href={copy.pricingHref}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#202020] hover:text-[#DAA14C] transition-colors"
                  >
                    <span>{copy.pricingLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
