'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';

export interface QuartzSampleItem {
  name: string;
  priceGroup: string;
  imageUrl: string;
}

interface QuartzSamplesBrowserProps {
  samples: QuartzSampleItem[];
  allLabel: string;
}

export function QuartzSamplesBrowser({
  samples,
  allLabel,
}: QuartzSamplesBrowserProps) {
  const [activeGroup, setActiveGroup] = useState<string>('ALL');

  const groups = useMemo(() => {
    const seen = new Set<string>();
    for (const sample of samples) {
      seen.add(sample.priceGroup);
    }
    return Array.from(seen);
  }, [samples]);

  const filteredSamples = useMemo(() => {
    if (activeGroup === 'ALL') return samples;
    return samples.filter((stone) => stone.priceGroup === activeGroup);
  }, [samples, activeGroup]);

  return (
    <div>
      {/* Interactive PG 1 – PG 5 Price Group Filter */}
      <div
        role="tablist"
        aria-label="Filter quartz worktop swatches by price group"
        className="flex flex-wrap items-center justify-center gap-2.5 pb-8 mb-10 border-b border-[#E8E8E8]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeGroup === 'ALL'}
          onClick={() => setActiveGroup('ALL')}
          className={`px-4 py-2 text-xs uppercase tracking-[0.14em] font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer tabular-nums ${
            activeGroup === 'ALL'
              ? 'bg-[#DAA14C] text-white border border-[#DAA14C]'
              : 'bg-white text-[#535353] border border-[#E8E8E8] hover:border-[#DAA14C] hover:text-[#202020]'
          }`}
        >
          {allLabel} ({samples.length})
        </button>

        {groups.map((group) => {
          const isActive = activeGroup === group;
          const count = samples.filter((s) => s.priceGroup === group).length;
          return (
            <button
              key={group}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveGroup(group)}
              className={`px-4 py-2 text-xs uppercase tracking-[0.14em] font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer tabular-nums ${
                isActive
                  ? 'bg-[#DAA14C] text-white border border-[#DAA14C]'
                  : 'bg-white text-[#535353] border border-[#E8E8E8] hover:border-[#DAA14C] hover:text-[#202020]'
              }`}
            >
              {group} ({count})
            </button>
          );
        })}
      </div>

      {/* Quartz Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
        {filteredSamples.map((stone) => (
          <article
            key={`${stone.priceGroup}-${stone.name}`}
            className="bg-white border border-[#E8E8E8] hover:border-[#DAA14C] transition-colors flex flex-col"
          >
            <div className="relative aspect-square w-full overflow-hidden bg-[#23262D]">
              <Image
                src={stone.imageUrl}
                alt={`${stone.name} Quartz Worktop`}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 20vw"
                className="object-cover"
              />
              <span className="absolute top-2.5 left-2.5 bg-[#23262D]/90 text-[#DAA14C] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em]">
                {stone.priceGroup}
              </span>
            </div>
            <div className="p-3.5">
              <h3 className="text-sm font-bold text-[#202020]">{stone.name}</h3>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
