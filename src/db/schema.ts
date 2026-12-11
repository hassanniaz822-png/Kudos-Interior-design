import {
  boolean,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';

export const userRoleEnum = pgEnum('user_role', ['admin']);

export const inquiryStatusEnum = pgEnum('inquiry_status', [
  'New',
  'Contacted',
  'Booked',
]);

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  email: text('email').notNull().unique(),
  name: text('name').notNull(),
  role: userRoleEnum('role').notNull().default('admin'),
  passwordHash: text('password_hash').notNull(),
  isActive: boolean('is_active').notNull().default(true),
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const heroSlides = pgTable('hero_slides', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  kicker: text('kicker'),
  headline: text('headline').notNull(),
  subheadline: text('subheadline').notNull(),
  primaryCtaLabel: text('primary_cta_label').notNull(),
  primaryCtaHref: text('primary_cta_href').notNull(),
  secondaryCtaLabel: text('secondary_cta_label'),
  secondaryCtaHref: text('secondary_cta_href'),
  imageUrl: text('image_url').notNull(),
  imageAlt: text('image_alt').notNull(),
  sortOrder: integer('sort_order').notNull().default(0),
  isActive: boolean('is_active').notNull().default(true),
  updatedAt: timestamp('updated_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const siteContentBlocks = pgTable('site_content_blocks', {
  id: serial('id').primaryKey(),
  sectionKey: text('section_key').notNull().unique(),
  title: text('title').notNull(),
  payload: jsonb('payload').$type<Record<string, unknown>>().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const mediaAssets = pgTable('media_assets', {
  id: serial('id').primaryKey(),
  assetKey: text('asset_key').notNull().unique(),
  category: text('category').notNull(),
  label: text('label').notNull(),
  url: text('url').notNull(),
  publicId: text('public_id'),
  altText: text('alt_text').notNull(),
  sortOrder: integer('sort_order').notNull().default(0),
  isCustom: boolean('is_custom').notNull().default(false),
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const projects = pgTable('projects', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  title: text('title').notNull(),
  category: text('category').notNull(),
  subcategories: jsonb('subcategories').$type<string[]>(),
  location: text('location').notNull(),
  year: text('year').notNull(),
  summary: text('summary').notNull(),
  description: text('description').notNull(),
  scope: jsonb('scope').$type<string[]>().notNull(),
  materials: jsonb('materials').$type<string[]>().notNull(),
  imageUrl: text('image_url').notNull(),
  imageAlt: text('image_alt').notNull(),
  gallery: jsonb('gallery').$type<{ url: string; alt: string }[]>().notNull(),
  featured: boolean('featured').notNull().default(false),
  sortOrder: integer('sort_order').notNull().default(0),
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const testimonials = pgTable('testimonials', {
  id: serial('id').primaryKey(),
  externalKey: text('external_key').notNull().unique(),
  clientName: text('client_name').notNull(),
  location: text('location').notNull(),
  projectType: text('project_type').notNull(),
  category: text('category').notNull(),
  rating: integer('rating').notNull().default(5),
  quote: text('quote').notNull(),
  imageUrl: text('image_url'),
  imageAlt: text('image_alt'),
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const inquiries = pgTable('inquiries', {
  id: serial('id').primaryKey(),
  fullName: text('full_name').notNull(),
  email: text('email').notNull(),
  phone: text('phone').notNull().default(''),
  postcode: text('postcode').notNull().default(''),
  service: text('service').notNull(),
  preferredType: text('preferred_type')
    .notNull()
    .default('Showroom Consultation'),
  status: inquiryStatusEnum('status').notNull().default('New'),
  message: text('message').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const newsletterSubscribers = pgTable('newsletter_subscribers', {
  id: serial('id').primaryKey(),
  email: text('email').notNull().unique(),
  source: text('source').notNull().default('footer'),
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
});
