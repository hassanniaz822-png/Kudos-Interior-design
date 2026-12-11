import { asc, desc, eq, inArray } from 'drizzle-orm';
import {
  buildInitialAdminState,
  buildInitialHeroSlides,
  buildInitialSiteContent,
} from '@/data/adminSeedData';
import { getDb, isDatabaseConfigured } from '@/db/index';
import {
  heroSlides,
  inquiries,
  mediaAssets,
  newsletterSubscribers,
  projects,
  siteContentBlocks,
  testimonials,
} from '@/db/schema';
import { seedDatabase } from '@/db/seed';
import type {
  AdminHeroSlide,
  AdminInquiry,
  AdminMediaAsset,
  AdminMediaCategory,
  AdminSiteContent,
  AdminWorkspaceState,
  InquiryStatus,
} from '@/types/admin';
import type { ProjectCategory, ProjectItem, TestimonialItem } from '@/types/content';

interface CmsPreviewStore {
  workspace: AdminWorkspaceState;
  newsletterEmails: { email: string; source: string; createdAt: string }[];
}

declare global {
  var __kudosCmsPreviewStore: CmsPreviewStore | undefined;
}

function getPreviewStore(): CmsPreviewStore {
  if (!globalThis.__kudosCmsPreviewStore) {
    globalThis.__kudosCmsPreviewStore = {
      workspace: buildInitialAdminState(),
      newsletterEmails: [],
    };
  }
  return globalThis.__kudosCmsPreviewStore;
}

function formatDateIsoDay(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function slugify(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function mapDbSlide(row: typeof heroSlides.$inferSelect): AdminHeroSlide {
  return {
    id: row.slug,
    kicker: row.kicker ?? undefined,
    headline: row.headline,
    subheadline: row.subheadline,
    primaryCtaLabel: row.primaryCtaLabel,
    primaryCtaHref: row.primaryCtaHref,
    secondaryCtaLabel: row.secondaryCtaLabel ?? undefined,
    secondaryCtaHref: row.secondaryCtaHref ?? undefined,
    imageUrl: row.imageUrl,
    imageAlt: row.imageAlt,
    isActive: row.isActive,
  };
}

function mapDbMedia(row: typeof mediaAssets.$inferSelect): AdminMediaAsset {
  return {
    id: row.assetKey,
    key: row.assetKey,
    category: row.category as AdminMediaCategory,
    label: row.label,
    url: row.url,
    publicId: row.publicId ?? null,
    sortOrder: row.sortOrder,
    alt: row.altText,
    isCustom: row.isCustom,
  };
}

function mapDbProject(row: typeof projects.$inferSelect): ProjectItem {
  return {
    id: row.slug,
    slug: row.slug,
    title: row.title,
    category: row.category as ProjectCategory,
    subcategories: row.subcategories ?? undefined,
    location: row.location,
    year: row.year,
    summary: row.summary,
    description: row.description,
    scope: row.scope,
    materials: row.materials,
    imageUrl: row.imageUrl,
    imageAlt: row.imageAlt,
    gallery: row.gallery,
    featured: row.featured,
  };
}

function mapDbTestimonial(
  row: typeof testimonials.$inferSelect
): TestimonialItem {
  const clamped = Math.min(5, Math.max(1, row.rating)) as 1 | 2 | 3 | 4 | 5;
  return {
    id: row.externalKey,
    clientName: row.clientName,
    location: row.location,
    projectType: row.projectType,
    category: row.category as ProjectCategory,
    rating: clamped,
    quote: row.quote,
    imageUrl: row.imageUrl ?? undefined,
    imageAlt: row.imageAlt ?? undefined,
  };
}

function mapDbInquiry(row: typeof inquiries.$inferSelect): AdminInquiry {
  const preferred =
    row.preferredType === 'Home Measure' || row.preferredType === 'Project Quote'
      ? row.preferredType
      : 'Showroom Consultation';
  return {
    id: String(row.id),
    fullName: row.fullName,
    email: row.email,
    phone: row.phone,
    postcode: row.postcode,
    service: row.service,
    preferredType: preferred,
    submittedDate: formatDateIsoDay(row.createdAt),
    status: row.status,
    message: row.message,
  };
}

async function getReadyDb() {
  if (!isDatabaseConfigured()) return null;
  const db = getDb();
  if (!db) return null;

  try {
    const existingSlide = await db
      .select({ id: heroSlides.id })
      .from(heroSlides)
      .limit(1);

    if (existingSlide.length === 0) {
      await seedDatabase();
    }
    return db;
  } catch {
    return null;
  }
}

export async function getWorkspaceState(): Promise<{
  mode: 'database' | 'preview';
  workspace: AdminWorkspaceState;
}> {
  const db = await getReadyDb();
  if (db) {
    try {
      const [
        slideRows,
        mediaRows,
        projectRows,
        testimonialRows,
        inquiryRows,
        contentRows,
      ] = await Promise.all([
        db.select().from(heroSlides).orderBy(asc(heroSlides.sortOrder), asc(heroSlides.id)),
        db.select().from(mediaAssets).orderBy(desc(mediaAssets.isCustom), asc(mediaAssets.sortOrder), desc(mediaAssets.id)),
        db.select().from(projects).orderBy(asc(projects.sortOrder), desc(projects.id)),
        db.select().from(testimonials).orderBy(desc(testimonials.id)),
        db.select().from(inquiries).orderBy(desc(inquiries.createdAt), desc(inquiries.id)),
        db.select().from(siteContentBlocks),
      ]);

      const defaults = buildInitialSiteContent();
      const contentMap = new Map(
        contentRows.map((row) => [row.sectionKey, row.payload])
      );

      const siteContent: AdminSiteContent = {
        showroom: {
          ...defaults.showroom,
          ...((contentMap.get('showroom') as Partial<AdminSiteContent['showroom']>) ??
            {}),
        },
        brandStory: {
          ...defaults.brandStory,
          ...((contentMap.get(
            'brandStory'
          ) as Partial<AdminSiteContent['brandStory']>) ?? {}),
        },
        sections: {
          ...defaults.sections,
          ...((contentMap.get('sections') as Partial<AdminSiteContent['sections']>) ??
            {}),
        },
      };

      return {
        mode: 'database',
        workspace: {
          slides: slideRows.map(mapDbSlide),
          mediaAssets: mediaRows.map(mapDbMedia),
          projects: projectRows.map(mapDbProject),
          testimonials: testimonialRows.map(mapDbTestimonial),
          inquiries: inquiryRows.map(mapDbInquiry),
          siteContent,
        },
      };
    } catch (error) {
      console.error('Failed to load workspace from Neon PostgreSQL:', error);
    }
  }

  return {
    mode: 'preview',
    workspace: getPreviewStore().workspace,
  };
}

// ---------- HERO SLIDES ----------

export async function listSlides(): Promise<AdminHeroSlide[]> {
  const { workspace } = await getWorkspaceState();
  return workspace.slides;
}

export async function createHeroSlide(
  input: Omit<AdminHeroSlide, 'id'> & { slug?: string; sortOrder?: number }
): Promise<AdminHeroSlide> {
  const slug =
    input.slug?.trim() ||
    `${slugify(input.headline || 'hero-slide')}-${Date.now()}`;
  const slide: AdminHeroSlide = {
    id: slug,
    kicker: input.kicker,
    headline: input.headline,
    subheadline: input.subheadline,
    primaryCtaLabel: input.primaryCtaLabel,
    primaryCtaHref: input.primaryCtaHref,
    secondaryCtaLabel: input.secondaryCtaLabel,
    secondaryCtaHref: input.secondaryCtaHref,
    imageUrl: input.imageUrl,
    imageAlt: input.imageAlt,
    isActive: input.isActive,
  };

  const db = await getReadyDb();
  if (db) {
    const existing = await db.select({ id: heroSlides.id }).from(heroSlides);
    const [inserted] = await db
      .insert(heroSlides)
      .values({
        slug,
        kicker: slide.kicker ?? null,
        headline: slide.headline,
        subheadline: slide.subheadline,
        primaryCtaLabel: slide.primaryCtaLabel,
        primaryCtaHref: slide.primaryCtaHref,
        secondaryCtaLabel: slide.secondaryCtaLabel ?? null,
        secondaryCtaHref: slide.secondaryCtaHref ?? null,
        imageUrl: slide.imageUrl,
        imageAlt: slide.imageAlt,
        sortOrder: input.sortOrder ?? existing.length,
        isActive: slide.isActive,
        updatedAt: new Date(),
      })
      .returning();
    return mapDbSlide(inserted);
  }

  const store = getPreviewStore();
  store.workspace.slides.push(slide);
  return slide;
}

export async function updateHeroSlideById(
  id: string,
  patch: Partial<Omit<AdminHeroSlide, 'id'>> & { sortOrder?: number }
): Promise<AdminHeroSlide | null> {
  const db = await getReadyDb();
  if (db) {
    const updateValues: Partial<typeof heroSlides.$inferInsert> = {
      updatedAt: new Date(),
    };
    if (patch.kicker !== undefined) updateValues.kicker = patch.kicker || null;
    if (patch.headline !== undefined) updateValues.headline = patch.headline;
    if (patch.subheadline !== undefined)
      updateValues.subheadline = patch.subheadline;
    if (patch.primaryCtaLabel !== undefined)
      updateValues.primaryCtaLabel = patch.primaryCtaLabel;
    if (patch.primaryCtaHref !== undefined)
      updateValues.primaryCtaHref = patch.primaryCtaHref;
    if (patch.secondaryCtaLabel !== undefined)
      updateValues.secondaryCtaLabel = patch.secondaryCtaLabel || null;
    if (patch.secondaryCtaHref !== undefined)
      updateValues.secondaryCtaHref = patch.secondaryCtaHref || null;
    if (patch.imageUrl !== undefined) updateValues.imageUrl = patch.imageUrl;
    if (patch.imageAlt !== undefined) updateValues.imageAlt = patch.imageAlt;
    if (patch.isActive !== undefined) updateValues.isActive = patch.isActive;
    if (patch.sortOrder !== undefined) updateValues.sortOrder = patch.sortOrder;

    const rows = await db
      .update(heroSlides)
      .set(updateValues)
      .where(eq(heroSlides.slug, id))
      .returning();
    return rows[0] ? mapDbSlide(rows[0]) : null;
  }

  const store = getPreviewStore();
  const idx = store.workspace.slides.findIndex((s) => s.id === id);
  if (idx === -1) return null;
  store.workspace.slides[idx] = { ...store.workspace.slides[idx], ...patch };
  return store.workspace.slides[idx];
}

export async function deleteHeroSlideById(id: string): Promise<boolean> {
  const db = await getReadyDb();
  if (db) {
    const deleted = await db
      .delete(heroSlides)
      .where(eq(heroSlides.slug, id))
      .returning({ id: heroSlides.id });
    return deleted.length > 0;
  }

  const store = getPreviewStore();
  const before = store.workspace.slides.length;
  store.workspace.slides = store.workspace.slides.filter((s) => s.id !== id);
  return store.workspace.slides.length < before;
}

export async function reorderHeroSlides(
  orderedIds: string[]
): Promise<AdminHeroSlide[]> {
  const db = await getReadyDb();
  if (db) {
    for (let i = 0; i < orderedIds.length; i++) {
      await db
        .update(heroSlides)
        .set({ sortOrder: i, updatedAt: new Date() })
        .where(eq(heroSlides.slug, orderedIds[i]));
    }
    const rows = await db
      .select()
      .from(heroSlides)
      .orderBy(asc(heroSlides.sortOrder), asc(heroSlides.id));
    return rows.map(mapDbSlide);
  }

  const store = getPreviewStore();
  const slideMap = new Map(store.workspace.slides.map((s) => [s.id, s]));
  const next: AdminHeroSlide[] = [];
  for (const id of orderedIds) {
    const found = slideMap.get(id);
    if (found) {
      next.push(found);
      slideMap.delete(id);
    }
  }
  for (const remaining of slideMap.values()) {
    next.push(remaining);
  }
  store.workspace.slides = next;
  return next;
}

export async function resetHeroSlidesToDefaults(): Promise<AdminHeroSlide[]> {
  const defaults = buildInitialHeroSlides();
  const db = await getReadyDb();
  if (db) {
    await db.delete(heroSlides);
    for (let i = 0; i < defaults.length; i++) {
      const slide = defaults[i];
      await db.insert(heroSlides).values({
        slug: slide.id,
        kicker: slide.kicker ?? null,
        headline: slide.headline,
        subheadline: slide.subheadline,
        primaryCtaLabel: slide.primaryCtaLabel,
        primaryCtaHref: slide.primaryCtaHref,
        secondaryCtaLabel: slide.secondaryCtaLabel ?? null,
        secondaryCtaHref: slide.secondaryCtaHref ?? null,
        imageUrl: slide.imageUrl,
        imageAlt: slide.imageAlt,
        sortOrder: i,
        isActive: true,
        updatedAt: new Date(),
      });
    }
    const rows = await db
      .select()
      .from(heroSlides)
      .orderBy(asc(heroSlides.sortOrder));
    return rows.map(mapDbSlide);
  }

  const store = getPreviewStore();
  store.workspace.slides = defaults;
  return defaults;
}

// ---------- SITE CONTENT ----------

export async function updateSiteContentBlocks(
  content: AdminSiteContent
): Promise<AdminSiteContent> {
  const db = await getReadyDb();
  if (db) {
    const entries: {
      sectionKey: string;
      title: string;
      payload: Record<string, unknown>;
    }[] = [
      {
        sectionKey: 'showroom',
        title: 'Showroom & Header Settings',
        payload: content.showroom,
      },
      {
        sectionKey: 'brandStory',
        title: 'Brand Story Intro',
        payload: content.brandStory,
      },
      {
        sectionKey: 'sections',
        title: 'Homepage Section Headings',
        payload: content.sections,
      },
    ];

    for (const entry of entries) {
      await db
        .insert(siteContentBlocks)
        .values({
          sectionKey: entry.sectionKey,
          title: entry.title,
          payload: entry.payload,
          updatedAt: new Date(),
        })
        .onConflictDoUpdate({
          target: siteContentBlocks.sectionKey,
          set: {
            title: entry.title,
            payload: entry.payload,
            updatedAt: new Date(),
          },
        });
    }
  } else {
    getPreviewStore().workspace.siteContent = content;
  }

  return content;
}

// ---------- MEDIA ASSETS ----------

export async function listMediaAssets(filters?: {
  category?: 'all' | AdminMediaCategory;
  q?: string;
}): Promise<AdminMediaAsset[]> {
  const { workspace } = await getWorkspaceState();
  const cat = filters?.category ?? 'all';
  const q = (filters?.q ?? '').trim().toLowerCase();

  return workspace.mediaAssets.filter((asset) => {
    const matchesCat = cat === 'all' || asset.category === cat;
    const matchesQuery =
      !q ||
      asset.label.toLowerCase().includes(q) ||
      asset.alt.toLowerCase().includes(q) ||
      asset.url.toLowerCase().includes(q) ||
      (asset.publicId?.toLowerCase().includes(q) ?? false);
    return matchesCat && matchesQuery;
  });
}

export async function createMediaAssetRecord(input: {
  assetKey?: string;
  category: AdminMediaCategory;
  label: string;
  url: string;
  publicId?: string | null;
  altText: string;
  sortOrder?: number;
}): Promise<AdminMediaAsset> {
  const assetKey =
    input.assetKey?.trim() ||
    `custom-${slugify(input.label) || 'media'}-${Date.now()}`;

  const db = await getReadyDb();
  if (db) {
    const [inserted] = await db
      .insert(mediaAssets)
      .values({
        assetKey,
        category: input.category,
        label: input.label,
        url: input.url,
        publicId: input.publicId ?? null,
        altText: input.altText,
        sortOrder: input.sortOrder ?? 0,
        isCustom: true,
      })
      .returning();
    return mapDbMedia(inserted);
  }

  const created: AdminMediaAsset = {
    id: assetKey,
    key: assetKey,
    category: input.category,
    label: input.label,
    url: input.url,
    publicId: input.publicId ?? null,
    sortOrder: input.sortOrder ?? 0,
    alt: input.altText,
    isCustom: true,
  };
  const store = getPreviewStore();
  store.workspace.mediaAssets.unshift(created);
  return created;
}

export async function updateMediaAssetById(
  id: string,
  patch: {
    category?: AdminMediaCategory;
    label?: string;
    url?: string;
    publicId?: string | null;
    altText?: string;
    sortOrder?: number;
    propagateUrl?: boolean;
  }
): Promise<AdminMediaAsset | null> {
  const propagateUrl = patch.propagateUrl ?? true;

  const db = await getReadyDb();
  if (db) {
    const existingRows = await db
      .select()
      .from(mediaAssets)
      .where(eq(mediaAssets.assetKey, id))
      .limit(1);
    const existing = existingRows[0];
    if (!existing) return null;

    const updateValues: Partial<typeof mediaAssets.$inferInsert> = {};
    if (patch.category !== undefined) updateValues.category = patch.category;
    if (patch.label !== undefined) updateValues.label = patch.label;
    if (patch.url !== undefined) updateValues.url = patch.url;
    if (patch.publicId !== undefined) updateValues.publicId = patch.publicId;
    if (patch.altText !== undefined) updateValues.altText = patch.altText;
    if (patch.sortOrder !== undefined) updateValues.sortOrder = patch.sortOrder;

    const [updated] = await db
      .update(mediaAssets)
      .set(updateValues)
      .where(eq(mediaAssets.assetKey, id))
      .returning();

    if (propagateUrl && patch.url && patch.url !== existing.url) {
      const nextAlt = patch.altText ?? existing.altText;
      await db
        .update(heroSlides)
        .set({
          imageUrl: patch.url,
          imageAlt: nextAlt,
          updatedAt: new Date(),
        })
        .where(eq(heroSlides.imageUrl, existing.url));

      await db
        .update(projects)
        .set({
          imageUrl: patch.url,
          imageAlt: nextAlt,
        })
        .where(eq(projects.imageUrl, existing.url));
    }

    return mapDbMedia(updated);
  }

  const store = getPreviewStore();
  const idx = store.workspace.mediaAssets.findIndex((item) => item.id === id);
  if (idx === -1) return null;

  const existing = store.workspace.mediaAssets[idx];
  const oldUrl = existing.url;
  const newUrl = patch.url ?? oldUrl;
  const newAlt = patch.altText ?? existing.alt;

  const updated: AdminMediaAsset = {
    ...existing,
    category: patch.category ?? existing.category,
    label: patch.label ?? existing.label,
    url: newUrl,
    publicId:
      patch.publicId !== undefined ? patch.publicId : existing.publicId,
    alt: newAlt,
    sortOrder: patch.sortOrder ?? existing.sortOrder,
  };
  store.workspace.mediaAssets[idx] = updated;

  if (propagateUrl && newUrl !== oldUrl) {
    store.workspace.slides = store.workspace.slides.map((s) =>
      s.imageUrl === oldUrl ? { ...s, imageUrl: newUrl, imageAlt: newAlt } : s
    );
    store.workspace.projects = store.workspace.projects.map((p) =>
      p.imageUrl === oldUrl ? { ...p, imageUrl: newUrl, imageAlt: newAlt } : p
    );
  }

  return updated;
}

export async function deleteMediaAssetById(id: string): Promise<boolean> {
  const db = await getReadyDb();
  if (db) {
    const deleted = await db
      .delete(mediaAssets)
      .where(eq(mediaAssets.assetKey, id))
      .returning({ id: mediaAssets.id });
    return deleted.length > 0;
  }

  const store = getPreviewStore();
  const before = store.workspace.mediaAssets.length;
  store.workspace.mediaAssets = store.workspace.mediaAssets.filter(
    (m) => m.id !== id
  );
  return store.workspace.mediaAssets.length < before;
}

// ---------- PROJECTS ----------

export async function listProjects(filters?: {
  category?: 'All' | ProjectCategory;
}): Promise<ProjectItem[]> {
  const { workspace } = await getWorkspaceState();
  const cat = filters?.category ?? 'All';
  if (cat === 'All') return workspace.projects;
  return workspace.projects.filter((p) => p.category === cat);
}

export async function createProjectRecord(
  input: Omit<ProjectItem, 'id' | 'slug' | 'gallery'> & {
    slug?: string;
    gallery?: { url: string; alt: string }[];
  }
): Promise<ProjectItem> {
  const slug =
    input.slug?.trim() || `${slugify(input.title) || 'project'}-${Date.now()}`;
  const gallery =
    input.gallery && input.gallery.length > 0
      ? input.gallery
      : [{ url: input.imageUrl, alt: input.imageAlt }];

  const db = await getReadyDb();
  if (db) {
    const [inserted] = await db
      .insert(projects)
      .values({
        slug,
        title: input.title,
        category: input.category,
        subcategories: input.subcategories ?? null,
        location: input.location,
        year: input.year,
        summary: input.summary,
        description: input.description,
        scope: input.scope,
        materials: input.materials,
        imageUrl: input.imageUrl,
        imageAlt: input.imageAlt,
        gallery,
        featured: Boolean(input.featured),
        sortOrder: 0,
      })
      .returning();
    return mapDbProject(inserted);
  }

  const created: ProjectItem = {
    id: slug,
    slug,
    title: input.title,
    category: input.category,
    subcategories: input.subcategories,
    location: input.location,
    year: input.year,
    summary: input.summary,
    description: input.description,
    scope: input.scope,
    materials: input.materials,
    imageUrl: input.imageUrl,
    imageAlt: input.imageAlt,
    gallery,
    featured: input.featured,
  };
  getPreviewStore().workspace.projects.unshift(created);
  return created;
}

export async function updateProjectById(
  id: string,
  patch: Partial<ProjectItem>
): Promise<ProjectItem | null> {
  const db = await getReadyDb();
  if (db) {
    const updateValues: Partial<typeof projects.$inferInsert> = {};
    if (patch.title !== undefined) updateValues.title = patch.title;
    if (patch.category !== undefined) updateValues.category = patch.category;
    if (patch.subcategories !== undefined)
      updateValues.subcategories = patch.subcategories ?? null;
    if (patch.location !== undefined) updateValues.location = patch.location;
    if (patch.year !== undefined) updateValues.year = patch.year;
    if (patch.summary !== undefined) updateValues.summary = patch.summary;
    if (patch.description !== undefined)
      updateValues.description = patch.description;
    if (patch.scope !== undefined) updateValues.scope = patch.scope;
    if (patch.materials !== undefined) updateValues.materials = patch.materials;
    if (patch.imageUrl !== undefined) updateValues.imageUrl = patch.imageUrl;
    if (patch.imageAlt !== undefined) updateValues.imageAlt = patch.imageAlt;
    if (patch.gallery !== undefined) updateValues.gallery = patch.gallery;
    if (patch.featured !== undefined) updateValues.featured = patch.featured;

    const rows = await db
      .update(projects)
      .set(updateValues)
      .where(eq(projects.slug, id))
      .returning();
    return rows[0] ? mapDbProject(rows[0]) : null;
  }

  const store = getPreviewStore();
  const idx = store.workspace.projects.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  store.workspace.projects[idx] = { ...store.workspace.projects[idx], ...patch };
  return store.workspace.projects[idx];
}

export async function deleteProjectById(id: string): Promise<boolean> {
  const db = await getReadyDb();
  if (db) {
    const deleted = await db
      .delete(projects)
      .where(eq(projects.slug, id))
      .returning({ id: projects.id });
    return deleted.length > 0;
  }

  const store = getPreviewStore();
  const before = store.workspace.projects.length;
  store.workspace.projects = store.workspace.projects.filter(
    (p) => p.id !== id
  );
  return store.workspace.projects.length < before;
}

// ---------- TESTIMONIALS ----------

export async function listTestimonials(filters?: {
  category?: 'All' | ProjectCategory;
}): Promise<TestimonialItem[]> {
  const { workspace } = await getWorkspaceState();
  const cat = filters?.category ?? 'All';
  if (cat === 'All') return workspace.testimonials;
  return workspace.testimonials.filter((t) => t.category === cat);
}

export async function createTestimonialRecord(
  input: Omit<TestimonialItem, 'id'>
): Promise<TestimonialItem> {
  const externalKey = `testimonial-${slugify(input.clientName) || 'client'}-${Date.now()}`;

  const db = await getReadyDb();
  if (db) {
    const [inserted] = await db
      .insert(testimonials)
      .values({
        externalKey,
        clientName: input.clientName,
        location: input.location,
        projectType: input.projectType,
        category: input.category,
        rating: input.rating,
        quote: input.quote,
        imageUrl: input.imageUrl ?? null,
        imageAlt: input.imageAlt ?? null,
      })
      .returning();
    return mapDbTestimonial(inserted);
  }

  const created: TestimonialItem = { ...input, id: externalKey };
  getPreviewStore().workspace.testimonials.unshift(created);
  return created;
}

export async function updateTestimonialById(
  id: string,
  patch: Partial<Omit<TestimonialItem, 'id'>>
): Promise<TestimonialItem | null> {
  const db = await getReadyDb();
  if (db) {
    const updateValues: Partial<typeof testimonials.$inferInsert> = {};
    if (patch.clientName !== undefined)
      updateValues.clientName = patch.clientName;
    if (patch.location !== undefined) updateValues.location = patch.location;
    if (patch.projectType !== undefined)
      updateValues.projectType = patch.projectType;
    if (patch.category !== undefined) updateValues.category = patch.category;
    if (patch.rating !== undefined) updateValues.rating = patch.rating;
    if (patch.quote !== undefined) updateValues.quote = patch.quote;
    if (patch.imageUrl !== undefined)
      updateValues.imageUrl = patch.imageUrl || null;
    if (patch.imageAlt !== undefined)
      updateValues.imageAlt = patch.imageAlt || null;

    const rows = await db
      .update(testimonials)
      .set(updateValues)
      .where(eq(testimonials.externalKey, id))
      .returning();
    return rows[0] ? mapDbTestimonial(rows[0]) : null;
  }

  const store = getPreviewStore();
  const idx = store.workspace.testimonials.findIndex((t) => t.id === id);
  if (idx === -1) return null;
  store.workspace.testimonials[idx] = {
    ...store.workspace.testimonials[idx],
    ...patch,
  };
  return store.workspace.testimonials[idx];
}

export async function deleteTestimonialById(id: string): Promise<boolean> {
  const db = await getReadyDb();
  if (db) {
    const deleted = await db
      .delete(testimonials)
      .where(eq(testimonials.externalKey, id))
      .returning({ id: testimonials.id });
    return deleted.length > 0;
  }

  const store = getPreviewStore();
  const before = store.workspace.testimonials.length;
  store.workspace.testimonials = store.workspace.testimonials.filter(
    (t) => t.id !== id
  );
  return store.workspace.testimonials.length < before;
}

// ---------- INQUIRIES & NEWSLETTER ----------

export async function listInquiries(filters?: {
  status?: 'All' | InquiryStatus;
  q?: string;
}): Promise<AdminInquiry[]> {
  const { workspace } = await getWorkspaceState();
  const status = filters?.status ?? 'All';
  const q = (filters?.q ?? '').trim().toLowerCase();

  return workspace.inquiries.filter((inq) => {
    const matchesStatus = status === 'All' || inq.status === status;
    const matchesQuery =
      !q ||
      inq.fullName.toLowerCase().includes(q) ||
      inq.email.toLowerCase().includes(q) ||
      inq.service.toLowerCase().includes(q) ||
      inq.postcode.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });
}

export async function createInquiryRecord(input: {
  fullName: string;
  email: string;
  phone: string;
  postcode: string;
  service: string;
  preferredType: 'Showroom Consultation' | 'Home Measure' | 'Project Quote';
  message: string;
}): Promise<{ mode: 'database' | 'preview'; inquiry: AdminInquiry }> {
  const db = await getReadyDb();
  if (db) {
    const [inserted] = await db
      .insert(inquiries)
      .values({
        fullName: input.fullName,
        email: input.email.toLowerCase(),
        phone: input.phone,
        postcode: input.postcode,
        service: input.service,
        preferredType: input.preferredType,
        status: 'New',
        message: input.message,
      })
      .returning();

    return {
      mode: 'database',
      inquiry: mapDbInquiry(inserted),
    };
  }

  const created: AdminInquiry = {
    id: `inq-${Date.now()}`,
    fullName: input.fullName,
    email: input.email.toLowerCase(),
    phone: input.phone,
    postcode: input.postcode,
    service: input.service,
    preferredType: input.preferredType,
    submittedDate: formatDateIsoDay(new Date()),
    status: 'New',
    message: input.message,
  };
  getPreviewStore().workspace.inquiries.unshift(created);
  return {
    mode: 'preview',
    inquiry: created,
  };
}

export async function updateInquiryStatusById(
  id: string,
  status: InquiryStatus
): Promise<AdminInquiry | null> {
  const db = await getReadyDb();
  if (db) {
    const numericId = Number(id);
    if (!Number.isInteger(numericId) || numericId <= 0) {
      return null;
    }

    const rows = await db
      .update(inquiries)
      .set({ status, updatedAt: new Date() })
      .where(eq(inquiries.id, numericId))
      .returning();
    return rows[0] ? mapDbInquiry(rows[0]) : null;
  }

  const store = getPreviewStore();
  const idx = store.workspace.inquiries.findIndex((i) => i.id === id);
  if (idx === -1) return null;
  store.workspace.inquiries[idx] = {
    ...store.workspace.inquiries[idx],
    status,
  };
  return store.workspace.inquiries[idx];
}

export async function subscribeNewsletterEmail(
  emailInput: string,
  source = 'footer'
): Promise<{ mode: 'database' | 'preview'; email: string }> {
  const email = emailInput.trim().toLowerCase();
  const db = await getReadyDb();
  if (db) {
    await db
      .insert(newsletterSubscribers)
      .values({ email, source })
      .onConflictDoUpdate({
        target: newsletterSubscribers.email,
        set: { source },
      });
    return { mode: 'database', email };
  }

  const store = getPreviewStore();
  if (!store.newsletterEmails.some((entry) => entry.email === email)) {
    store.newsletterEmails.push({
      email,
      source,
      createdAt: new Date().toISOString(),
    });
  }
  return { mode: 'preview', email };
}

export async function resetWorkspaceToDefaults(): Promise<AdminWorkspaceState> {
  const db = await getReadyDb();
  if (db) {
    await db.delete(heroSlides);
    await db.delete(mediaAssets).where(eq(mediaAssets.isCustom, true));
    await db
      .delete(siteContentBlocks)
      .where(inArray(siteContentBlocks.sectionKey, ['showroom', 'brandStory', 'sections']));
    await seedDatabase();
    const { workspace } = await getWorkspaceState();
    return workspace;
  }

  const store = getPreviewStore();
  store.workspace = buildInitialAdminState();
  return store.workspace;
}
