'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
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

export function CollectionsBrowser({ ranges, copy }: CollectionsBrowserProps) {
  const [activeFilter, setActiveFilter] = useState<ActiveFilter>('ALL');

  const availableStyles = useMemo(() => {
    const seen = new Set<KitchenStyleFilter>();
    for (const range of ranges) {
      seen.add(range.style);
    }
    return Array.from(seen);
  }, [ranges]);

  const filteredRanges = useMemo(() => {
    if (activeFilter === 'ALL') return ranges;
    return ranges.filter((range) => range.style === activeFilter);
  }, [ranges, activeFilter]);

  return (
    <div>
      {/* Interactive Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter kitchen collections by architectural style"
        className="flex flex-wrap items-center gap-2.5 pb-10 mb-12 border-b border-border-subtle"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeFilter === 'ALL'}
          onClick={() => setActiveFilter('ALL')}
          className={`px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            activeFilter === 'ALL'
              ? 'bg-text-primary text-surface border border-text-primary'
              : 'bg-surface text-text-muted border border-border-subtle hover:border-text-primary hover:text-text-primary'
          }`}
        >
          {copy.allFilterLabel} ({ranges.length})
        </button>

        {availableStyles.map((style) => {
          const isActive = activeFilter === style;
          const count = ranges.filter((r) => r.style === style).length;
          return (
            <button
              key={style}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(style)}
              className={`px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isActive
                  ? 'bg-text-primary text-surface border border-text-primary'
                  : 'bg-surface text-text-muted border border-border-subtle hover:border-text-primary hover:text-text-primary'
              }`}
            >
              {copy.styleLabels[style]} ({count})
            </button>
          );
        })}
      </div>

      {/* Filtered Collections Showcase Grid */}
      {filteredRanges.length === 0 ? (
        <div className="bg-surface border border-border-subtle p-12 text-center text-text-muted">
          {copy.emptyStateMessage}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {filteredRanges.map((range) => (
            <article
              key={range.id}
              id={range.slug}
              className="scroll-mt-28 flex flex-col bg-surface border border-border-subtle"
            >
              {/* Range Photography */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-text-primary">
                <Image
                  src={range.imageUrl}
                  alt={range.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <span className="absolute top-4 left-4 bg-bg-primary/95 border border-border-subtle px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] font-medium text-text-primary">
                  {copy.styleLabels[range.style]}
                </span>
              </div>

              {/* Range Details & Specifications */}
              <div className="flex-1 flex flex-col justify-between p-7 sm:p-9">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-3 mb-2">
                    <h2 className="font-serif text-3xl font-normal text-text-primary">
                      {range.name}
                    </h2>
                    <span className="text-xs font-medium tracking-wide text-text-muted tabular-nums">
                      {range.startingGuidePrice}
                    </span>
                  </div>

                  <p className="text-sm text-accent-gold-hover font-medium mb-4">
                    {range.tagline}
                  </p>

                  <p className="text-sm sm:text-base text-text-muted leading-relaxed mb-7">
                    {range.description}
                  </p>

                  {/* Specifications Matrix */}
                  <div className="space-y-5 pt-6 border-t border-border-subtle text-sm">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-text-muted font-medium mb-1">
                        {copy.doorProfileLabel}
                      </p>
                      <p className="text-text-primary">{range.doorProfile}</p>
                    </div>

                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-text-muted font-medium mb-2.5">
                        {copy.finishesLabel}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {range.availableFinishes.map((finish) => (
                          <div
                            key={finish.name}
                            className="flex items-center gap-2.5 bg-bg-primary border border-border-subtle px-3 py-2"
                          >
                            <span
                              className="w-4 h-4 border border-border-subtle shrink-0"
                              style={{ backgroundColor: finish.hexPreview }}
                              aria-hidden="true"
                            />
                            <div className="min-w-0">
                              <p className="text-xs font-medium text-text-primary truncate">
                                {finish.name}
                              </p>
                              <p className="text-[10px] text-text-muted truncate">
                                {finish.tone}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.18em] text-text-muted font-medium mb-1">
                          {copy.hardwareLabel}
                        </p>
                        <ul className="space-y-1 text-xs text-text-primary">
                          {range.hardwareOptions.map((option) => (
                            <li key={option}>{option}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="text-[11px] uppercase tracking-[0.18em] text-text-muted font-medium mb-1">
                          {copy.worktopsLabel}
                        </p>
                        <ul className="space-y-1 text-xs text-text-primary">
                          {range.worktopPairings.map((worktop) => (
                            <li key={worktop}>{worktop}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Enquire Action */}
                <div className="mt-8 pt-6 border-t border-border-subtle">
                  <Button
                    href={`${copy.enquireCtaHref}?range=${encodeURIComponent(range.name)}`}
                    variant="primary"
                    size="md"
                    className="w-full sm:w-auto"
                  >
                    {copy.enquireCtaLabel}
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
