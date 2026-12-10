'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play, X } from 'lucide-react';
import { homeData } from '@/data/homeData';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';

export function KitchenFeaturesReelsSection() {
  const { kitchenFeaturesReels } = homeData;
  const { reelPreview } = kitchenFeaturesReels;
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <section className="bg-[#23262D] py-16 lg:py-24 border-b border-white/10">
      <div className="max-w-[1290px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow={kitchenFeaturesReels.kicker}
              title={kitchenFeaturesReels.title}
              align="left"
              theme="dark"
            />

            <p className="text-[15px] sm:text-base text-[#C4C8CF] leading-relaxed">
              {kitchenFeaturesReels.description}
            </p>

            <div className="pt-2">
              <Button href={kitchenFeaturesReels.ctaHref} variant="primary" size="lg">
                {kitchenFeaturesReels.ctaLabel}
              </Button>
            </div>
          </div>

          {/* Right Column: Interactive Video Lightbox Trigger */}
          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={() => setIsVideoOpen(true)}
              aria-label={`Play video: ${reelPreview.title}`}
              className="group relative block w-full aspect-[16/10] overflow-hidden bg-[#30373E] border border-white/10 hover:border-[#DAA14C] transition-colors cursor-pointer text-left"
            >
              <Image
                src={reelPreview.imageUrl}
                alt={reelPreview.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20"
              />

              <div className="absolute inset-0 flex items-center justify-center">
                <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#DAA14C] text-white shadow-[0_12px_30px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-110">
                  <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#DAA14C] font-bold mb-1">
                  {reelPreview.badge}
                </p>
                <p className="text-xl font-bold text-white">
                  {reelPreview.title}
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Embedded YouTube Modal */}
      {isVideoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={reelPreview.title}
          className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setIsVideoOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl bg-[#23262D] border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <p className="text-sm font-bold text-white">{reelPreview.title}</p>
              <button
                type="button"
                onClick={() => setIsVideoOpen(false)}
                aria-label="Close video"
                className="p-1.5 text-[#9B9B9B] hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative aspect-video w-full bg-black">
              <iframe
                src="https://www.youtube.com/embed/bMKEkDTpl7M?autoplay=1&rel=0"
                title={reelPreview.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
