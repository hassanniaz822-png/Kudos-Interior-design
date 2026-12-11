'use client';

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  Check,
  CloudUpload,
  Copy,
  Edit3,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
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

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
]);

export function AdminMediaLibrary() {
  const {
    state,
    cloudinaryConfigured,
    storageMode,
    addMediaAsset,
    updateMediaAsset,
    deleteMediaAsset,
  } = useAdmin();

  const [categoryFilter, setCategoryFilter] = useState<
    'all' | AdminMediaCategory
  >('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editUrl, setEditUrl] = useState('');
  const [editAlt, setEditAlt] = useState('');

  // Cloudinary direct upload state
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [localPreviewUrl, setLocalPreviewUrl] = useState<string | null>(null);
  const [uploadLabel, setUploadLabel] = useState('');
  const [uploadCategory, setUploadCategory] =
    useState<AdminMediaCategory>('kitchens');
  const [uploadAlt, setUploadAlt] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  // Direct URL registration state
  const [newLabel, setNewLabel] = useState('');
  const [newCategory, setNewCategory] =
    useState<AdminMediaCategory>('kitchens');
  const [newUrl, setNewUrl] = useState('');
  const [newAlt, setNewAlt] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [isAddingUrl, setIsAddingUrl] = useState(false);

  useEffect(() => {
    return () => {
      if (localPreviewUrl) {
        URL.revokeObjectURL(localPreviewUrl);
      }
    };
  }, [localPreviewUrl]);

  const filteredAssets = state.mediaAssets.filter((asset) => {
    const matchesCategory =
      categoryFilter === 'all' || asset.category === categoryFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      asset.label.toLowerCase().includes(q) ||
      asset.alt.toLowerCase().includes(q) ||
      asset.url.toLowerCase().includes(q) ||
      (asset.publicId?.toLowerCase().includes(q) ?? false);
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

  const handleFileSelect = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setUploadError(null);
    if (!file) return;

    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      setUploadError('Please select a JPG, PNG, WebP, or AVIF image.');
      return;
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      setUploadError('Image exceeds the 10 MB limit.');
      return;
    }

    if (localPreviewUrl) {
      URL.revokeObjectURL(localPreviewUrl);
    }

    setSelectedFile(file);
    setLocalPreviewUrl(URL.createObjectURL(file));

    if (!uploadLabel.trim()) {
      const baseName = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
      setUploadLabel(baseName);
    }
  };

  const handleCloudinaryUpload = async (event: FormEvent) => {
    event.preventDefault();
    setUploadError(null);

    if (!selectedFile) {
      setUploadError('Please choose an image file to upload.');
      return;
    }

    const trimmedLabel = uploadLabel.trim();
    if (!trimmedLabel) {
      setUploadError('Please enter a label for this image.');
      return;
    }

    setIsUploading(true);
    try {
      // 1. Obtain short-lived Cloudinary upload signature from backend
      const signRes = await fetch('/api/media/sign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category: uploadCategory }),
      });

      const signData = (await signRes.json().catch(() => ({}))) as {
        configured?: boolean;
        signature?: string;
        timestamp?: number;
        apiKey?: string;
        cloudName?: string;
        folder?: string;
        uploadUrl?: string;
        error?: string;
      };

      if (
        !signRes.ok ||
        !signData.configured ||
        !signData.signature ||
        !signData.apiKey ||
        !signData.uploadUrl ||
        !signData.timestamp
      ) {
        setUploadError(
          signData.error ??
            'Cloudinary environment variables are not configured yet. Use "Add Image by URL" below.'
        );
        return;
      }

      // 2. Upload image binary directly to Cloudinary
      const formData = new FormData();
      formData.append('file', selectedFile);
      formData.append('api_key', signData.apiKey);
      formData.append('timestamp', String(signData.timestamp));
      formData.append('signature', signData.signature);
      if (signData.folder) {
        formData.append('folder', signData.folder);
      }

      const cloudRes = await fetch(signData.uploadUrl, {
        method: 'POST',
        body: formData,
      });

      const cloudData = (await cloudRes.json().catch(() => ({}))) as {
        secure_url?: string;
        public_id?: string;
        error?: { message?: string };
      };

      if (!cloudRes.ok || !cloudData.secure_url) {
        setUploadError(
          cloudData.error?.message ??
            'Cloudinary upload failed. Please check credentials and try again.'
        );
        return;
      }

      // 3. Persist Cloudinary URL & metadata (never binary blobs) in Neon PostgreSQL
      const saved = await addMediaAsset({
        key: `${trimmedLabel.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`,
        category: uploadCategory,
        label: trimmedLabel,
        url: cloudData.secure_url,
        publicId: cloudData.public_id ?? null,
        alt: uploadAlt.trim() || `${trimmedLabel} — Kudos Interior Designs`,
      });

      if (saved) {
        setSelectedFile(null);
        if (localPreviewUrl) {
          URL.revokeObjectURL(localPreviewUrl);
          setLocalPreviewUrl(null);
        }
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
        setUploadLabel('');
        setUploadAlt('');
      }
    } catch {
      setUploadError('Network error during Cloudinary upload.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleAddMedia = async (event: FormEvent) => {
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
    setIsAddingUrl(true);
    try {
      const created = await addMediaAsset({
        key: `${trimmedLabel.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`,
        category: newCategory,
        label: trimmedLabel,
        url: trimmedUrl,
        alt: newAlt.trim() || `${trimmedLabel} — Kudos Interior Designs`,
      });

      if (created) {
        setNewLabel('');
        setNewUrl('');
        setNewAlt('');
      }
    } finally {
      setIsAddingUrl(false);
    }
  };

  const startEditing = (id: string, url: string, alt: string) => {
    setEditingId(id);
    setEditUrl(url);
    setEditAlt(alt);
  };

  const saveEditing = async (id: string) => {
    if (!editUrl.trim()) return;
    await updateMediaAsset(
      id,
      { url: editUrl.trim(), alt: editAlt.trim() },
      true
    );
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#DAA14C] font-bold mb-1">
            Centralized Asset Registry
          </p>
          <h1 className="text-2xl font-bold text-[#202020] tracking-tight">
            Media &amp; Image Library
          </h1>
          <p className="text-sm text-[#535353] mt-1">
            Preserves all {state.mediaAssets.length} verified Kudos image URLs
            in {storageMode === 'database' ? 'Neon PostgreSQL' : 'preview store'}.
            Upload new images via Cloudinary signed uploads or register direct
            URLs.
          </p>
        </div>

        <div className="text-xs font-semibold text-[#535353] bg-white border border-[#E8E8E8] px-3.5 py-2 shrink-0">
          Cloudinary:{' '}
          <span
            className={
              cloudinaryConfigured ? 'text-[#16A34A]' : 'text-[#D97706]'
            }
          >
            {cloudinaryConfigured ? 'Signed Upload Ready' : 'Env Not Configured'}
          </span>
        </div>
      </div>

      {/* Cloudinary Signed Image Upload Card */}
      <form
        onSubmit={handleCloudinaryUpload}
        className="bg-white border border-[#E8E8E8] p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      >
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between border-b border-[#F0F0F0] pb-3">
            <h2 className="text-base font-bold text-[#202020]">
              Upload Image via Cloudinary
            </h2>
            <span className="text-xs text-[#535353]">
              Stores permanent HTTPS URL &amp; public_id
            </span>
          </div>

          {!cloudinaryConfigured && (
            <p className="text-xs text-[#92400E] bg-[#FEF3C7]/60 border border-[#F59E0B]/40 px-3.5 py-2.5 leading-relaxed">
              Cloudinary signing keys (<code>CLOUDINARY_CLOUD_NAME</code>,{' '}
              <code>CLOUDINARY_API_KEY</code>,{' '}
              <code>CLOUDINARY_API_SECRET</code>) are not yet configured in the
              server environment. You can still use{' '}
              <strong>Add New Image URL</strong> below right now.
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label
                htmlFor="upload-label"
                className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5"
              >
                Asset Label
              </label>
              <input
                id="upload-label"
                type="text"
                placeholder="e.g. Stanmore Quartz Island Kitchen"
                value={uploadLabel}
                onChange={(e) => setUploadLabel(e.target.value)}
                className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="upload-category"
                className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5"
              >
                Category Tag
              </label>
              <select
                id="upload-category"
                value={uploadCategory}
                onChange={(e) =>
                  setUploadCategory(e.target.value as AdminMediaCategory)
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="cloudinary-file"
                className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5"
              >
                Image File (JPG, PNG, WebP, AVIF · max 10 MB)
              </label>
              <input
                ref={fileInputRef}
                id="cloudinary-file"
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif"
                onChange={handleFileSelect}
                className="w-full border border-[#E8E8E8] px-3 py-2 text-xs text-[#202020] file:mr-3 file:border-0 file:bg-[#23262D] file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:file:bg-[#DAA14C] cursor-pointer"
              />
            </div>

            <div>
              <label
                htmlFor="upload-alt"
                className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5"
              >
                Alt Text
              </label>
              <input
                id="upload-alt"
                type="text"
                placeholder="Describe the uploaded scene"
                value={uploadAlt}
                onChange={(e) => setUploadAlt(e.target.value)}
                className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
              />
            </div>
          </div>

          {uploadError && (
            <p className="text-xs font-semibold text-[#DC2626]" role="alert">
              {uploadError}
            </p>
          )}

          <button
            type="submit"
            disabled={isUploading}
            className="inline-flex items-center gap-2 bg-[#23262D] hover:bg-[#DAA14C] disabled:opacity-60 text-white px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.08em] transition-colors cursor-pointer"
          >
            <CloudUpload className="w-4 h-4" aria-hidden="true" />
            <span>
              {isUploading ? 'Uploading to Cloudinary...' : 'Upload & Save Asset'}
            </span>
          </button>
        </div>

        <div className="lg:col-span-4 space-y-2">
          <p className="text-xs uppercase tracking-[0.08em] font-semibold text-[#535353]">
            Upload Preview
          </p>
          <div className="aspect-[4/3] w-full border border-[#E8E8E8] bg-[#23262D] overflow-hidden flex items-center justify-center">
            {localPreviewUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={localPreviewUrl}
                alt={uploadAlt || 'Selected upload preview'}
                className="w-full h-full object-cover"
              />
            ) : (
              <p className="text-xs text-[#9B9B9B] text-center px-4">
                Select an image file on the left to preview before signed upload
              </p>
            )}
          </div>
          {selectedFile && (
            <p className="text-xs text-[#535353] truncate">
              {selectedFile.name} ({Math.round(selectedFile.size / 1024)} KB)
            </p>
          )}
        </div>
      </form>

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
            disabled={isAddingUrl}
            className="inline-flex items-center gap-2 bg-[#DAA14C] hover:bg-[#E7B161] disabled:opacity-60 text-white px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.08em] transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>{isAddingUrl ? 'Saving...' : 'Add to Library'}</span>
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
                      {asset.publicId
                        ? ' · Cloudinary'
                        : asset.isCustom
                          ? ' · Custom'
                          : ''}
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
                          onClick={() => void saveEditing(asset.id)}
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
                          onClick={() => void deleteMediaAsset(asset.id)}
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
