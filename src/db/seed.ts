import { pathToFileURL } from 'node:url';
import { and, eq } from 'drizzle-orm';
import {
  buildInitialMediaAssets,
  buildInitialSiteContent,
  initialInquiriesSeed,
} from '@/data/adminSeedData';
import { homeData } from '@/data/homeData';
import { projectsData } from '@/data/projectsData';
import { testimonialsData } from '@/data/testimonialsData';
import { loadDatabaseEnv } from '@/db/env';
import { getDb, isDatabaseConfigured } from '@/db/index';
import {
  heroSlides,
  inquiries,
  mediaAssets,
  projects,
  siteContentBlocks,
  testimonials,
  users,
} from '@/db/schema';
import { hashPassword } from '@/lib/auth/password';

export interface SeedResult {
  seeded: boolean;
  reason?: string;
  adminReady?: boolean;
  counts?: {
    heroSlides: number;
    mediaAssets: number;
    siteContentBlocks: number;
    projects: number;
    testimonials: number;
    inquiries: number;
    users: number;
  };
}

export async function seedDatabase(): Promise<SeedResult> {
  if (!isDatabaseConfigured()) {
    return {
      seeded: false,
      reason: 'DATABASE_URL is not configured. Safe fallback mode active.',
    };
  }

  const db = getDb();
  if (!db) {
    return {
      seeded: false,
      reason: 'Database client could not be initialized.',
    };
  }

  // 1. Seed Hero Slides preserving existing verified image URLs
  for (let i = 0; i < homeData.heroSlides.length; i++) {
    const slide = homeData.heroSlides[i];
    await db
      .insert(heroSlides)
      .values({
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
      })
      .onConflictDoUpdate({
        target: heroSlides.slug,
        set: {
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
          updatedAt: new Date(),
        },
      });
  }

  // 2. Seed Media Assets as verified URL references only (no binary blobs)
  const initialMedia = buildInitialMediaAssets();
  for (let i = 0; i < initialMedia.length; i++) {
    const asset = initialMedia[i];
    await db
      .insert(mediaAssets)
      .values({
        assetKey: asset.id,
        category: asset.category,
        label: asset.label,
        url: asset.url,
        publicId: asset.publicId ?? null,
        altText: asset.alt,
        sortOrder: i,
        isCustom: false,
      })
      .onConflictDoUpdate({
        target: mediaAssets.assetKey,
        set: {
          category: asset.category,
          label: asset.label,
          url: asset.url,
          altText: asset.alt,
          sortOrder: i,
        },
      });
  }

  // 3. Seed Site Content Blocks
  const siteContent = buildInitialSiteContent();
  const blocks: {
    sectionKey: string;
    title: string;
    payload: Record<string, unknown>;
  }[] = [
    {
      sectionKey: 'showroom',
      title: 'Showroom & Header Settings',
      payload: siteContent.showroom,
    },
    {
      sectionKey: 'brandStory',
      title: 'Brand Story Intro',
      payload: siteContent.brandStory,
    },
    {
      sectionKey: 'sections',
      title: 'Homepage Section Headings',
      payload: siteContent.sections,
    },
  ];

  for (const block of blocks) {
    await db
      .insert(siteContentBlocks)
      .values({
        sectionKey: block.sectionKey,
        title: block.title,
        payload: block.payload,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: siteContentBlocks.sectionKey,
        set: {
          title: block.title,
          payload: block.payload,
          updatedAt: new Date(),
        },
      });
  }

  // 4. Seed Projects preserving all verified image URLs & galleries
  for (let i = 0; i < projectsData.length; i++) {
    const project = projectsData[i];
    await db
      .insert(projects)
      .values({
        slug: project.slug,
        title: project.title,
        category: project.category,
        subcategories: project.subcategories ?? null,
        location: project.location,
        year: project.year,
        summary: project.summary,
        description: project.description,
        scope: project.scope,
        materials: project.materials,
        imageUrl: project.imageUrl,
        imageAlt: project.imageAlt,
        gallery: project.gallery,
        featured: Boolean(project.featured),
        sortOrder: i,
      })
      .onConflictDoUpdate({
        target: projects.slug,
        set: {
          title: project.title,
          category: project.category,
          subcategories: project.subcategories ?? null,
          location: project.location,
          year: project.year,
          summary: project.summary,
          description: project.description,
          scope: project.scope,
          materials: project.materials,
          imageUrl: project.imageUrl,
          imageAlt: project.imageAlt,
          gallery: project.gallery,
          featured: Boolean(project.featured),
          sortOrder: i,
        },
      });
  }

  // 5. Seed Testimonials
  for (const item of testimonialsData) {
    await db
      .insert(testimonials)
      .values({
        externalKey: item.id,
        clientName: item.clientName,
        location: item.location,
        projectType: item.projectType,
        category: item.category,
        rating: item.rating,
        quote: item.quote,
        imageUrl: item.imageUrl ?? null,
        imageAlt: item.imageAlt ?? null,
      })
      .onConflictDoUpdate({
        target: testimonials.externalKey,
        set: {
          clientName: item.clientName,
          location: item.location,
          projectType: item.projectType,
          category: item.category,
          rating: item.rating,
          quote: item.quote,
          imageUrl: item.imageUrl ?? null,
          imageAlt: item.imageAlt ?? null,
        },
      });
  }

  // 6. Seed Sample Inquiries idempotently (only if table is empty)
  const existingInquiries = await db
    .select({ id: inquiries.id })
    .from(inquiries)
    .limit(1);

  let seededInquiriesCount = 0;
  if (existingInquiries.length === 0) {
    for (const inq of initialInquiriesSeed) {
      await db.insert(inquiries).values({
        fullName: inq.fullName,
        email: inq.email,
        phone: inq.phone,
        postcode: inq.postcode,
        service: inq.service,
        preferredType: inq.preferredType,
        status: inq.status,
        message: inq.message,
      });
      seededInquiriesCount++;
    }
  }

  // 7. Seed Initial RBAC Users exclusively from env vars when set
  let seededUsersCount = 0;
  const adminEmail = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.SEED_ADMIN_PASSWORD?.trim();
  const adminName = process.env.SEED_ADMIN_NAME?.trim() || 'Kudos Studio Admin';

  if (adminEmail && adminPassword) {
    await db
      .insert(users)
      .values({
        email: adminEmail,
        name: adminName,
        role: 'admin',
        passwordHash: hashPassword(adminPassword),
        isActive: true,
      })
      .onConflictDoUpdate({
        target: users.email,
        set: {
          name: adminName,
          role: 'admin',
          passwordHash: hashPassword(adminPassword),
          isActive: true,
          updatedAt: new Date(),
        },
      });
    seededUsersCount++;
  }

  const activeAdmins = await db
    .select({ id: users.id })
    .from(users)
    .where(and(eq(users.role, 'admin'), eq(users.isActive, true)))
    .limit(1);

  return {
    seeded: true,
    adminReady: activeAdmins.length > 0,
    counts: {
      heroSlides: homeData.heroSlides.length,
      mediaAssets: initialMedia.length,
      siteContentBlocks: blocks.length,
      projects: projectsData.length,
      testimonials: testimonialsData.length,
      inquiries: seededInquiriesCount,
      users: seededUsersCount,
    },
  };
}

// Allow standalone CLI execution via `npm run db:seed`
const isDirectCliExecution =
  typeof process !== 'undefined' &&
  Array.isArray(process.argv) &&
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href;

if (isDirectCliExecution) {
  loadDatabaseEnv();
  seedDatabase()
    .then((result) => {
      console.log('Kudos seed result:', JSON.stringify(result, null, 2));
      if (!result.seeded) {
        process.exit(1);
      }
      if (!result.adminReady) {
        console.error(
          'Warning: No active admin user found. Set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD in .env.local or environment and re-run npm run db:seed.'
        );
        process.exit(1);
      }
      process.exit(0);
    })
    .catch((error) => {
      console.error('Seed execution failed:', error);
      process.exit(1);
    });
}
