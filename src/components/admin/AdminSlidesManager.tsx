'use client';

import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ChevronRight,
  Eye,
  EyeOff,
  Images,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { useAdmin } from '@/components/admin/AdminContext';
import { AdminImage } from '@/components/admin/AdminImage';

const SUGGESTED_ROUTES = [
  '/contact/book-appointment',
  '/contact/book-a-wardrobe-home-measure',
  '/contact/visit-showroom',
  '/kitchen-collections',
  '/kitchens',
  '/fitted-wardrobes',
  '/flooring',
  '/projects',
];

export function AdminSlidesManager() {
  const {
    state,
    updateSlide,
    addSlide,
    deleteSlide,
    moveSlide,
    resetSlides,
  } = useAdmin();

  const [selectedSlideId, setSelectedSlideId] = useState<string>(
    () => state.slides[0]?.id ?? ''
  );
  const [showMediaPicker, setShowMediaPicker] = useState(false);

  const selectedSlide =
    state.slides.find((s) => s.id === selectedSlideId) ?? state.slides[0] ?? null;

  const handleAddSlide = async () => {
    const defaultMedia = state.mediaAssets[0];
    const newId = await addSlide({
      headline: 'New Bespoke Design Showcase',
      subheadline:
        'Explore tailored German kitchens and fitted storage crafted for your North London home.',
      primaryCtaLabel: 'BOOK APPOINTMENT',
      primaryCtaHref: '/contact/book-appointment',
      imageUrl: defaultMedia?.url ?? '',
      imageAlt: defaultMedia?.alt ?? 'Kudos Interior Designs Showcase',
      isActive: true,
    });
    if (newId) {
      setSelectedSlideId(newId);
    }
  };

  const handleDelete = (id: string) => {
    const remaining = state.slides.filter((s) => s.id !== id);
    void deleteSlide(id);
    if (selectedSlideId === id) {
      setSelectedSlideId(remaining[0]?.id ?? '');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#DAA14C] font-bold mb-1">
            Homepage Carousel
          </p>
          <h1 className="text-2xl font-bold text-[#202020] tracking-tight">
            Hero Slider Manager
          </h1>
          <p className="text-sm text-[#535353] mt-1">
            Reorder, toggle visibility, add slides, and edit headlines, CTAs, and
            images with live preview.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={resetSlides}
            className="inline-flex items-center gap-1.5 border border-[#E8E8E8] bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[#535353] hover:border-[#23262D] hover:text-[#202020] transition-colors whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Restore Default 6</span>
          </button>

          <button
            type="button"
            onClick={handleAddSlide}
            className="inline-flex items-center gap-1.5 bg-[#DAA14C] hover:bg-[#E7B161] text-white px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.08em] transition-colors whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Add Slide</span>
          </button>
        </div>
      </div>

      {state.slides.length === 0 ? (
        <div className="bg-white border border-[#E8E8E8] p-12 text-center space-y-4">
          <p className="text-base font-semibold text-[#202020]">
            No hero slides configured
          </p>
          <p className="text-sm text-[#535353]">
            Add a new slide or restore the default 6 Kudos hero slides.
          </p>
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleAddSlide}
              className="bg-[#DAA14C] text-white px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] cursor-pointer"
            >
              Add First Slide
            </button>
            <button
              type="button"
              onClick={resetSlides}
              className="border border-[#E8E8E8] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[#202020] cursor-pointer"
            >
              Restore Defaults
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Ordered Slide List */}
          <div className="lg:col-span-5 bg-white border border-[#E8E8E8]">
            <div className="px-5 py-3.5 border-b border-[#E8E8E8] flex items-center justify-between">
              <h2 className="text-xs uppercase tracking-[0.12em] font-bold text-[#535353]">
                Slides ({state.slides.length})
              </h2>
              <span className="text-xs text-[#535353] tabular-nums">
                {state.slides.filter((s) => s.isActive).length} active
              </span>
            </div>

            <div className="divide-y divide-[#F0F0F0]">
              {state.slides.map((slide, index) => {
                const isSelected = selectedSlide?.id === slide.id;
                return (
                  <div
                    key={slide.id}
                    className={`p-4 flex items-center gap-3 transition-colors ${
                      isSelected ? 'bg-[#F8F8F8]' : 'hover:bg-[#FAFAFA]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedSlideId(slide.id)}
                      className="flex-1 min-w-0 flex items-center gap-3 text-left cursor-pointer"
                    >
                      <span
                        className={`text-xs font-mono font-bold tabular-nums w-5 shrink-0 ${
                          isSelected ? 'text-[#DAA14C]' : 'text-[#535353]'
                        }`}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <div className="w-16 h-11 shrink-0 bg-[#23262D] border border-[#E8E8E8] overflow-hidden">
                        <AdminImage
                          src={slide.imageUrl}
                          alt={slide.imageAlt}
                          fallbackLabel="No image"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p
                          className={`text-sm font-semibold truncate ${
                            isSelected ? 'text-[#DAA14C]' : 'text-[#202020]'
                          }`}
                        >
                          {slide.headline || 'Untitled Slide'}
                        </p>
                        <p className="text-xs text-[#535353] truncate mt-0.5">
                          {slide.isActive ? 'Visible' : 'Hidden'} ·{' '}
                          {slide.primaryCtaLabel}
                        </p>
                      </div>
                    </button>

                    {/* Reorder & Visibility Controls */}
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        disabled={index === 0}
                        onClick={() => moveSlide(slide.id, 'up')}
                        aria-label={`Move slide ${index + 1} up`}
                        className="w-8 h-8 inline-flex items-center justify-center border border-[#E8E8E8] text-[#535353] hover:text-[#202020] hover:border-[#23262D] disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                      >
                        <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        disabled={index === state.slides.length - 1}
                        onClick={() => moveSlide(slide.id, 'down')}
                        aria-label={`Move slide ${index + 1} down`}
                        className="w-8 h-8 inline-flex items-center justify-center border border-[#E8E8E8] text-[#535353] hover:text-[#202020] hover:border-[#23262D] disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                      >
                        <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          updateSlide(slide.id, { isActive: !slide.isActive })
                        }
                        aria-label={
                          slide.isActive ? 'Hide slide' : 'Activate slide'
                        }
                        className={`w-8 h-8 inline-flex items-center justify-center border transition-colors cursor-pointer ${
                          slide.isActive
                            ? 'border-[#E8E8E8] text-[#16A34A] hover:border-[#16A34A]'
                            : 'border-[#E8E8E8] text-[#9B9B9B] hover:border-[#23262D]'
                        }`}
                      >
                        {slide.isActive ? (
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Live Preview & Form Editor */}
          {selectedSlide && (
            <div className="lg:col-span-7 space-y-6">
              {/* Live Hero Slide Preview */}
              <div className="bg-white border border-[#E8E8E8] p-5 space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="text-xs uppercase tracking-[0.12em] font-bold text-[#535353]">
                    Live Hero Preview
                  </h2>
                  <span
                    className={`text-xs font-semibold ${
                      selectedSlide.isActive
                        ? 'text-[#16A34A]'
                        : 'text-[#D97706]'
                    }`}
                  >
                    {selectedSlide.isActive
                      ? 'Visible on homepage'
                      : 'Hidden from rotation'}
                  </span>
                </div>

                <div className="relative aspect-[16/9] w-full bg-[#23262D] overflow-hidden flex items-center justify-center">
                  <AdminImage
                    src={selectedSlide.imageUrl}
                    alt={selectedSlide.imageAlt}
                    fallbackLabel="Enter a valid image URL below"
                  />
                  <div className="absolute inset-0 bg-[#0e1013]/45 pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-b from-[#0e1013]/55 via-[#0e1013]/20 to-[#23262D]/85 pointer-events-none" />

                  <div className="relative z-10 px-6 sm:px-10 text-center max-w-2xl mx-auto">
                    <h3 className="text-lg sm:text-2xl font-bold text-white leading-tight mb-2">
                      {selectedSlide.headline || 'Slide Headline'}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/90 leading-relaxed mb-4 line-clamp-2">
                      {selectedSlide.subheadline}
                    </p>
                    <span className="inline-flex items-center gap-1.5 border border-white/85 bg-black/25 text-white px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.1em]">
                      <span>{selectedSlide.primaryCtaLabel || 'CTA LABEL'}</span>
                      <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </div>

              {/* Slide Form */}
              <div className="bg-white border border-[#E8E8E8] p-6 space-y-5">
                <div className="flex items-center justify-between border-b border-[#F0F0F0] pb-4">
                  <h2 className="text-base font-bold text-[#202020]">
                    Edit Slide Details
                  </h2>
                  <button
                    type="button"
                    disabled={state.slides.length <= 1}
                    onClick={() => handleDelete(selectedSlide.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DC2626] hover:underline disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Delete Slide</span>
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="slide-headline"
                      className="block text-xs uppercase tracking-[0.1em] font-semibold text-[#535353] mb-1.5"
                    >
                      Headline
                    </label>
                    <input
                      id="slide-headline"
                      type="text"
                      value={selectedSlide.headline}
                      onChange={(e) =>
                        updateSlide(selectedSlide.id, {
                          headline: e.target.value,
                        })
                      }
                      className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="slide-subtitle"
                      className="block text-xs uppercase tracking-[0.1em] font-semibold text-[#535353] mb-1.5"
                    >
                      Subtitle
                    </label>
                    <textarea
                      id="slide-subtitle"
                      rows={3}
                      value={selectedSlide.subheadline}
                      onChange={(e) =>
                        updateSlide(selectedSlide.id, {
                          subheadline: e.target.value,
                        })
                      }
                      className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="slide-cta-label"
                        className="block text-xs uppercase tracking-[0.1em] font-semibold text-[#535353] mb-1.5"
                      >
                        CTA Button Label
                      </label>
                      <input
                        id="slide-cta-label"
                        type="text"
                        value={selectedSlide.primaryCtaLabel}
                        onChange={(e) =>
                          updateSlide(selectedSlide.id, {
                            primaryCtaLabel: e.target.value,
                          })
                        }
                        className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="slide-cta-href"
                        className="block text-xs uppercase tracking-[0.1em] font-semibold text-[#535353] mb-1.5"
                      >
                        CTA Route Link
                      </label>
                      <input
                        id="slide-cta-href"
                        type="text"
                        list="kudos-routes-list"
                        value={selectedSlide.primaryCtaHref}
                        onChange={(e) =>
                          updateSlide(selectedSlide.id, {
                            primaryCtaHref: e.target.value,
                          })
                        }
                        className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm font-mono text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                      />
                      <datalist id="kudos-routes-list">
                        {SUGGESTED_ROUTES.map((route) => (
                          <option key={route} value={route} />
                        ))}
                      </datalist>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <label
                        htmlFor="slide-image-url"
                        className="block text-xs uppercase tracking-[0.1em] font-semibold text-[#535353]"
                      >
                        Image URL
                      </label>
                      <button
                        type="button"
                        onClick={() => setShowMediaPicker((prev) => !prev)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#DAA14C] hover:text-[#23262D] transition-colors cursor-pointer"
                      >
                        <Images className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {showMediaPicker
                            ? 'Hide Media Picker'
                            : 'Choose from Media Library'}
                        </span>
                      </button>
                    </div>

                    <input
                      id="slide-image-url"
                      type="url"
                      value={selectedSlide.imageUrl}
                      onChange={(e) =>
                        updateSlide(selectedSlide.id, {
                          imageUrl: e.target.value,
                        })
                      }
                      className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm font-mono text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                    />
                  </div>

                  {showMediaPicker && (
                    <div className="border border-[#E8E8E8] bg-[#F8F8F8] p-4 space-y-3">
                      <p className="text-xs font-semibold text-[#202020]">
                        Select an existing asset ({state.mediaAssets.length}{' '}
                        available)
                      </p>
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 max-h-52 overflow-y-auto pr-1">
                        {state.mediaAssets.slice(0, 24).map((asset) => (
                          <button
                            key={asset.id}
                            type="button"
                            onClick={() => {
                              updateSlide(selectedSlide.id, {
                                imageUrl: asset.url,
                                imageAlt: asset.alt,
                              });
                              setShowMediaPicker(false);
                            }}
                            className={`text-left border bg-white overflow-hidden transition-colors cursor-pointer ${
                              selectedSlide.imageUrl === asset.url
                                ? 'border-[#DAA14C]'
                                : 'border-[#E8E8E8] hover:border-[#DAA14C]'
                            }`}
                          >
                            <div className="h-14 w-full bg-[#23262D] overflow-hidden">
                              <AdminImage src={asset.url} alt={asset.alt} />
                            </div>
                            <p className="text-[10px] font-medium text-[#202020] px-1.5 py-1 truncate">
                              {asset.label}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="slide-image-alt"
                      className="block text-xs uppercase tracking-[0.1em] font-semibold text-[#535353] mb-1.5"
                    >
                      Image Alt Text
                    </label>
                    <input
                      id="slide-image-alt"
                      type="text"
                      value={selectedSlide.imageAlt}
                      onChange={(e) =>
                        updateSlide(selectedSlide.id, {
                          imageAlt: e.target.value,
                        })
                      }
                      className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                    />
                  </div>

                  <label className="inline-flex items-center gap-2.5 pt-1 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={selectedSlide.isActive}
                      onChange={(e) =>
                        updateSlide(selectedSlide.id, {
                          isActive: e.target.checked,
                        })
                      }
                      className="w-4 h-4 accent-[#DAA14C]"
                    />
                    <span className="text-sm font-medium text-[#202020]">
                      Show this slide in homepage hero rotation
                    </span>
                  </label>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
