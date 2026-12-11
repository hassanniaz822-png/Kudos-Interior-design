'use client';

import { useEffect, useState } from 'react';
import { Check, Mail, MapPin, Phone, RotateCcw } from 'lucide-react';
import { useAdmin } from '@/components/admin/AdminContext';
import type { AdminSiteContent } from '@/types/admin';

type ContentTab = 'showroom' | 'intro' | 'sections';

export function AdminContentEditor() {
  const { state, updateSiteContent, resetSiteContent } = useAdmin();
  const [activeTab, setActiveTab] = useState<ContentTab>('showroom');
  const [draft, setDraft] = useState<AdminSiteContent>(state.siteContent);
  const [savedFeedback, setSavedFeedback] = useState(false);

  useEffect(() => {
    setDraft(state.siteContent);
  }, [state.siteContent]);

  const handleSave = () => {
    updateSiteContent(draft);
    setSavedFeedback(true);
    window.setTimeout(() => setSavedFeedback(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#DAA14C] font-bold mb-1">
            Copywriting &amp; Showroom Settings
          </p>
          <h1 className="text-2xl font-bold text-[#202020] tracking-tight">
            Site &amp; Page Text Editor
          </h1>
          <p className="text-sm text-[#535353] mt-1">
            Edit North Harrow showroom contact info, brand story intro, and key
            homepage section headings with live preview.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={resetSiteContent}
            className="inline-flex items-center gap-1.5 border border-[#E8E8E8] bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[#535353] hover:border-[#23262D] hover:text-[#202020] transition-colors whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Copy</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 bg-[#DAA14C] hover:bg-[#E7B161] text-white px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.08em] transition-colors whitespace-nowrap cursor-pointer"
          >
            {savedFeedback && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
            <span>{savedFeedback ? 'Saved' : 'Save Changes'}</span>
          </button>
        </div>
      </div>

      {/* Segmented Section Tabs */}
      <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-[#E8E8E8]">
        {[
          { id: 'showroom' as const, label: 'Showroom Details' },
          { id: 'intro' as const, label: 'Brand Intro Copy' },
          { id: 'sections' as const, label: 'Section Headings' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === tab.id
                ? 'bg-[#23262D] text-[#DAA14C]'
                : 'text-[#535353] hover:text-[#202020]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Editor + Live Preview Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Form Area */}
        <div className="xl:col-span-7 bg-white border border-[#E8E8E8] p-6 space-y-5">
          {activeTab === 'showroom' && (
            <div className="space-y-4">
              <h2 className="text-base font-bold text-[#202020] pb-3 border-b border-[#F0F0F0]">
                Showroom &amp; Contact Bar
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                    Brand Name
                  </label>
                  <input
                    type="text"
                    value={draft.showroom.brandName}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        showroom: {
                          ...draft.showroom,
                          brandName: e.target.value,
                        },
                      })
                    }
                    className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                    Showroom Email
                  </label>
                  <input
                    type="email"
                    value={draft.showroom.email}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        showroom: { ...draft.showroom, email: e.target.value },
                      })
                    }
                    className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                    Telephone
                  </label>
                  <input
                    type="text"
                    value={draft.showroom.phone}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        showroom: { ...draft.showroom, phone: e.target.value },
                      })
                    }
                    className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm tabular-nums text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                    WhatsApp Number
                  </label>
                  <input
                    type="text"
                    value={draft.showroom.whatsapp}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        showroom: {
                          ...draft.showroom,
                          whatsapp: e.target.value,
                        },
                      })
                    }
                    className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm tabular-nums text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                  Showroom Address
                </label>
                <input
                  type="text"
                  value={draft.showroom.fullAddress}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      showroom: {
                        ...draft.showroom,
                        fullAddress: e.target.value,
                      },
                    })
                  }
                  className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                    Header CTA Label
                  </label>
                  <input
                    type="text"
                    value={draft.showroom.headerCtaLabel}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        showroom: {
                          ...draft.showroom,
                          headerCtaLabel: e.target.value,
                        },
                      })
                    }
                    className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                    Header CTA Route
                  </label>
                  <input
                    type="text"
                    value={draft.showroom.headerCtaHref}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        showroom: {
                          ...draft.showroom,
                          headerCtaHref: e.target.value,
                        },
                      })
                    }
                    className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm font-mono text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                  Footer Brand Summary
                </label>
                <textarea
                  rows={2}
                  value={draft.showroom.footerSummary}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      showroom: {
                        ...draft.showroom,
                        footerSummary: e.target.value,
                      },
                    })
                  }
                  className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                />
              </div>
            </div>
          )}

          {activeTab === 'intro' && (
            <div className="space-y-4">
              <h2 className="text-base font-bold text-[#202020] pb-3 border-b border-[#F0F0F0]">
                Homepage Brand Heritage &amp; Intro Copy
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                    Experience Number
                  </label>
                  <input
                    type="text"
                    value={draft.brandStory.yearsNumber}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        brandStory: {
                          ...draft.brandStory,
                          yearsNumber: e.target.value,
                        },
                      })
                    }
                    className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm tabular-nums text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                    Experience Caption
                  </label>
                  <input
                    type="text"
                    value={draft.brandStory.yearsLabel}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        brandStory: {
                          ...draft.brandStory,
                          yearsLabel: e.target.value,
                        },
                      })
                    }
                    className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                    Section Kicker
                  </label>
                  <input
                    type="text"
                    value={draft.brandStory.kicker}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        brandStory: {
                          ...draft.brandStory,
                          kicker: e.target.value,
                        },
                      })
                    }
                    className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                    CTA Label
                  </label>
                  <input
                    type="text"
                    value={draft.brandStory.ctaLabel}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        brandStory: {
                          ...draft.brandStory,
                          ctaLabel: e.target.value,
                        },
                      })
                    }
                    className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                  Intro Heading
                </label>
                <input
                  type="text"
                  value={draft.brandStory.title}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      brandStory: {
                        ...draft.brandStory,
                        title: e.target.value,
                      },
                    })
                  }
                  className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                  Intro Paragraph
                </label>
                <textarea
                  rows={4}
                  value={draft.brandStory.paragraph}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      brandStory: {
                        ...draft.brandStory,
                        paragraph: e.target.value,
                      },
                    })
                  }
                  className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                />
              </div>
            </div>
          )}

          {activeTab === 'sections' && (
            <div className="space-y-4">
              <h2 className="text-base font-bold text-[#202020] pb-3 border-b border-[#F0F0F0]">
                Homepage Section Headings
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                    Why Choose Us Kicker
                  </label>
                  <input
                    type="text"
                    value={draft.sections.whyChooseUsKicker}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        sections: {
                          ...draft.sections,
                          whyChooseUsKicker: e.target.value,
                        },
                      })
                    }
                    className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                    Why Choose Us Heading
                  </label>
                  <input
                    type="text"
                    value={draft.sections.whyChooseUsTitle}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        sections: {
                          ...draft.sections,
                          whyChooseUsTitle: e.target.value,
                        },
                      })
                    }
                    className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                    Gallery Kicker
                  </label>
                  <input
                    type="text"
                    value={draft.sections.galleryKicker}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        sections: {
                          ...draft.sections,
                          galleryKicker: e.target.value,
                        },
                      })
                    }
                    className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                    Gallery Heading
                  </label>
                  <input
                    type="text"
                    value={draft.sections.galleryTitle}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        sections: {
                          ...draft.sections,
                          galleryTitle: e.target.value,
                        },
                      })
                    }
                    className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                  Gallery Description
                </label>
                <textarea
                  rows={3}
                  value={draft.sections.gallerySubtitle}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      sections: {
                        ...draft.sections,
                        gallerySubtitle: e.target.value,
                      },
                    })
                  }
                  className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                    Testimonials Title
                  </label>
                  <input
                    type="text"
                    value={draft.sections.testimonialsTitle}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        sections: {
                          ...draft.sections,
                          testimonialsTitle: e.target.value,
                        },
                      })
                    }
                    className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                    Blog Section Title
                  </label>
                  <input
                    type="text"
                    value={draft.sections.blogTitle}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        sections: {
                          ...draft.sections,
                          blogTitle: e.target.value,
                        },
                      })
                    }
                    className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                    Bottom CTA Title
                  </label>
                  <input
                    type="text"
                    value={draft.sections.ctaBannerTitle}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        sections: {
                          ...draft.sections,
                          ctaBannerTitle: e.target.value,
                        },
                      })
                    }
                    className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                    Bottom CTA Button Label
                  </label>
                  <input
                    type="text"
                    value={draft.sections.ctaBannerButtonLabel}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        sections: {
                          ...draft.sections,
                          ctaBannerButtonLabel: e.target.value,
                        },
                      })
                    }
                    className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Live Kudos Preview Panel */}
        <aside className="xl:col-span-5 space-y-6">
          <div className="bg-[#23262D] text-white border border-white/10 p-6 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#DAA14C] font-bold">
              Live Kudos Preview
            </p>

            {/* Utility Bar Simulation */}
            <div className="border-b border-white/10 pb-4 space-y-2 text-xs text-white/85">
              <p className="font-semibold text-white">
                {draft.showroom.brandName}
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#DAA14C]" aria-hidden="true" />
                <span>{draft.showroom.fullAddress}</span>
              </p>
              <p className="flex items-center gap-2 tabular-nums">
                <Phone className="w-3.5 h-3.5 text-[#DAA14C]" aria-hidden="true" />
                <span>{draft.showroom.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#DAA14C]" aria-hidden="true" />
                <span>{draft.showroom.email}</span>
              </p>
              <div className="pt-2">
                <span className="inline-block bg-[#DAA14C] text-white px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.08em]">
                  {draft.showroom.headerCtaLabel}
                </span>
              </div>
            </div>

            {/* 41 Years Intro Block Simulation */}
            <div className="border-b border-white/10 pb-5 space-y-3">
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold text-[#DAA14C] tabular-nums">
                  {draft.brandStory.yearsNumber}
                </span>
                <span className="text-xs uppercase tracking-[0.12em] text-white/75">
                  {draft.brandStory.yearsLabel}
                </span>
              </div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#DAA14C] font-bold">
                {draft.brandStory.kicker}
              </p>
              <h3 className="text-lg font-bold text-white leading-snug">
                {draft.brandStory.title}
              </h3>
              <p className="text-xs text-[#9B9B9B] leading-relaxed">
                {draft.brandStory.paragraph}
              </p>
              <span className="inline-block text-xs font-bold uppercase tracking-[0.1em] text-[#DAA14C]">
                {draft.brandStory.ctaLabel}
              </span>
            </div>

            {/* Section Headings Simulation */}
            <div className="space-y-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#DAA14C] font-bold">
                  {draft.sections.galleryKicker}
                </p>
                <p className="text-sm font-bold text-white">
                  {draft.sections.galleryTitle}
                </p>
              </div>
              <div className="pt-2 border-t border-white/10">
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#DAA14C] font-bold">
                  {draft.sections.ctaBannerKicker}
                </p>
                <p className="text-sm font-bold text-white mb-2">
                  {draft.sections.ctaBannerTitle}
                </p>
                <span className="inline-block bg-[#DAA14C] text-white px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-[0.08em]">
                  {draft.sections.ctaBannerButtonLabel}
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
