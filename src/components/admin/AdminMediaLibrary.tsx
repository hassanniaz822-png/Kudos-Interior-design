'use client';

import { useState, type FormEvent } from 'react';
import { Check, Copy, Edit3, Plus, Search, Trash2, X } from 'lucide-react';
import { useAdmin } from '@/components/admin/AdminContext';
import { AdminImage } from '@/components/admin/AdminImage';
import type { AdminMediaCategory } from '@/types/admin';

const CATEGORY_OPTIONS: { value: 'all' | AdminMediaCategory; label: string }[] = [
  { value: 'all', label: 'All Assets' },
  { value: 'hero', label: 'Hero Slider' },
  { value: 'homeBanners', label: 'Home Banners' },
  { value: 'kitchens', label: 'Kitchens' },
  { value: 'wardrobes', label: 'Wardrobes' },
  { value: 'flooring', label: 'Flooring' },
  { value: 'showroom', label: 'Showroom' },
  { value: 'blog', label: 'Blog' },
  { value: 'brand', label: 'Brand' },
];

export function AdminMediaLibrary() {
  const { state, addMediaAsset, updateMediaAsset, deleteMediaAsset } =
    useAdmin();

  const [categoryFilter, setCategoryFilter] = useState<
    'all' | AdminMediaCategory
  >('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editUrl, setEditUrl] = useState('');
  const [editAlt, setEditAlt] = useState('');

  const [newLabel, setNewLabel] = useState('');
  const [newCategory, setNewCategory] =
    useState<AdminMediaCategory>('kitchens');
  const [newUrl, setNewUrl] = useState('');
  const [newAlt, setNewAlt] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const filteredAssets = state.mediaAssets.filter((asset) => {
    const matchesCategory =
      categoryFilter === 'all' || asset.category === categoryFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      asset.label.toLowerCase().includes(q) ||
      asset.alt.toLowerCase().includes(q) ||
      asset.url.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  const handleCopy = async (id: string, url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  const handleAddMedia = (event: FormEvent) => {
    event.preventDefault();
    const trimmedUrl = newUrl.trim();
    const trimmedLabel = newLabel.trim();

    if (!trimmedLabel) {
      setFormError('Please enter a label for the image asset.');
      return;
    }
    if (!trimmedUrl) {
      setFormError('Please provide an image URL.');
      return;
    }

    setFormError(null);
    addMediaAsset({
      key: trimmedLabel.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      category: newCategory,
      label: trimmedLabel,
      url: trimmedUrl,
      alt: newAlt.trim() || `${trimmedLabel} — Kudos Interior Designs`,
    });

    setNewLabel('');
    setNewUrl('');
    setNewAlt('');
  };

  const startEditing = (id: string, url: string, alt: string) => {
    setEditingId(id);
    setEditUrl(url);
    setEditAlt(alt);
  };

  const saveEditing = (id: string) => {
    if (!editUrl.trim()) return;
    updateMediaAsset(id, { url: editUrl.trim(), alt: editAlt.trim() }, true);
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <p className="text-[11px] uppercase tracking-[0.16em] text-[#DAA14C] font-bold mb-1">
          Centralized Asset Registry
        </p>
        <h1 className="text-2xl font-bold text-[#202020] tracking-tight">
          Media &amp; Image Library
        </h1>
        <p className="text-sm text-[#535353] mt-1">
          Seeded with all {state.mediaAssets.length} verified Kudos showroom,
          kitchen, wardrobe, flooring, and editorial image URLs. Add new image
          URLs with instant live preview or replace existing assets.
        </p>
      </div>

      {/* Add New Image URL Card with Instant Live Preview */}
      <form
        onSubmit={handleAddMedia}
        className="bg-white border border-[#E8E8E8] p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      >
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between border-b border-[#F0F0F0] pb-3">
            <h2 className="text-base font-bold text-[#202020]">
              Add New Image URL
            </h2>
            <span className="text-xs text-[#535353]">
              Instant URL &amp; aspect preview
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label
                htmlFor="media-label"
                className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5"
              >
                Asset Label
              </label>
              <input
                id="media-label"
                type="text"
                placeholder="e.g. North Harrow Island Display"
                value={newLabel}
                onChange={(e) => setNewLabel(e.target.value)}
                className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="media-category"
                className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5"
              >
                Category Tag
              </label>
              <select
                id="media-category"
                value={newCategory}
                onChange={(e) =>
                  setNewCategory(e.target.value as AdminMediaCategory)
                }
                className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm bg-white text-[#202020] focus:border-[#DAA14C] focus:outline-none"
              >
                {CATEGORY_OPTIONS.filter((c) => c.value !== 'all').map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="media-url"
              className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5"
            >
              Image URL
            </label>
            <input
              id="media-url"
              type="url"
              placeholder="https://kudosinteriordesigns.co.uk/wp-content/uploads/..."
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
              className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm font-mono text-[#202020] focus:border-[#DAA14C] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="media-alt"
              className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5"
            >
              Alt Text
            </label>
            <input
              id="media-alt"
              type="text"
              placeholder="Describe the kitchen, wardrobe, or flooring scene"
              value={newAlt}
              onChange={(e) => setNewAlt(e.target.value)}
              className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
            />
          </div>

          {formError && (
            <p className="text-xs font-semibold text-[#DC2626]" role="alert">
              {formError}
            </p>
          )}

          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-[#DAA14C] hover:bg-[#E7B161] text-white px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.08em] transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Add to Library</span>
          </button>
        </div>

        {/* Live Image Preview Box */}
        <div className="lg:col-span-4 space-y-2">
          <p className="text-xs uppercase tracking-[0.08em] font-semibold text-[#535353]">
            Instant Image Preview
          </p>
          <div className="aspect-[4/3] w-full border border-[#E8E8E8] bg-[#23262D] overflow-hidden">
            <AdminImage
              src={newUrl}
              alt={newAlt || 'New media asset preview'}
              fallbackLabel="Paste an image URL on the left to preview"
            />
          </div>
          {newLabel && (
            <p className="text-xs text-[#535353] truncate">
              {newLabel} · {newCategory}
            </p>
          )}
        </div>
      </form>

      {/* Filters & Search Bar */}
      <div className="bg-white border border-[#E8E8E8] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORY_OPTIONS.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setCategoryFilter(cat.value)}
              className={`px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                categoryFilter === cat.value
                  ? 'bg-[#23262D] text-[#DAA14C]'
                  : 'bg-[#F8F8F8] text-[#535353] hover:text-[#202020]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search
            className="w-4 h-4 text-[#9B9B9B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search filename, alt, or URL..."
            className="w-full border border-[#E8E8E8] pl-9 pr-3 py-2 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
          />
        </div>
      </div>

      {/* Media Grid */}
      {filteredAssets.length === 0 ? (
        <div className="bg-white border border-[#E8E8E8] p-10 text-center space-y-3">
          <p className="text-sm font-semibold text-[#202020]">
            No media assets match your current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategoryFilter('all');
              setSearchQuery('');
            }}
            className="text-xs font-bold uppercase tracking-[0.08em] text-[#DAA14C] hover:underline cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredAssets.map((asset) => {
            const isEditing = editingId === asset.id;
            const isCopied = copiedId === asset.id;

            return (
              <article
                key={asset.id}
                className="bg-white border border-[#E8E8E8] flex flex-col overflow-hidden"
              >
                <div className="aspect-[16/10] w-full bg-[#23262D] overflow-hidden border-b border-[#E8E8E8]">
                  <AdminImage
                    src={isEditing ? editUrl : asset.url}
                    alt={asset.alt}
                  />
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-[11px] uppercase tracking-[0.1em] text-[#DAA14C] font-bold">
                      {asset.category}
                      {asset.isCustom ? ' · Custom' : ''}
                    </p>
                    <h3 className="text-sm font-bold text-[#202020] line-clamp-1">
                      {asset.label}
                    </h3>
                    <p className="text-xs text-[#535353] line-clamp-2">
                      {asset.alt}
                    </p>
                  </div>

                  {isEditing ? (
                    <div className="space-y-2.5 pt-2 border-t border-[#F0F0F0]">
                      <input
                        type="url"
                        value={editUrl}
                        onChange={(e) => setEditUrl(e.target.value)}
                        placeholder="Replacement Image URL"
                        className="w-full border border-[#E8E8E8] px-2.5 py-1.5 text-xs font-mono text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                      />
                      <input
                        type="text"
                        value={editAlt}
                        onChange={(e) => setEditAlt(e.target.value)}
                        placeholder="Alt text"
                        className="w-full border border-[#E8E8E8] px-2.5 py-1.5 text-xs text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                      />
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => saveEditing(asset.id)}
                          className="flex-1 bg-[#DAA14C] text-white py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] cursor-pointer"
                        >
                          Replace URL
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          aria-label="Cancel edit"
                          className="px-2.5 py-1.5 border border-[#E8E8E8] text-[#535353] cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 pt-3 border-t border-[#F0F0F0]">
                      <button
                        type="button"
                        onClick={() => handleCopy(asset.id, asset.url)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 border border-[#E8E8E8] py-2 px-2.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#202020] hover:border-[#DAA14C] hover:text-[#DAA14C] transition-colors cursor-pointer"
                      >
                        {isCopied ? (
                          <Check
                            className="w-3.5 h-3.5 text-[#16A34A]"
                            aria-hidden="true"
                          />
                        ) : (
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>{isCopied ? 'Copied' : 'Copy URL'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          startEditing(asset.id, asset.url, asset.alt)
                        }
                        aria-label={`Replace ${asset.label}`}
                        className="inline-flex items-center justify-center w-8 h-8 border border-[#E8E8E8] text-[#535353] hover:border-[#23262D] hover:text-[#202020] transition-colors cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>

                      {asset.isCustom && (
                        <button
                          type="button"
                          onClick={() => deleteMediaAsset(asset.id)}
                          aria-label={`Delete ${asset.label}`}
                          className="inline-flex items-center justify-center w-8 h-8 border border-[#E8E8E8] text-[#DC2626] hover:border-[#DC2626] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
