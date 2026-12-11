import { z } from 'zod';

const SAFE_URL_REGEX = /^(https?:\/\/|\/)/i;

export const safeUrlSchema = z
  .string()
  .trim()
  .min(1, 'URL is required.')
  .refine(
    (value) =>
      SAFE_URL_REGEX.test(value) &&
      !value.toLowerCase().startsWith('javascript:') &&
      !value.toLowerCase().startsWith('data:'),
    'URL must be a valid https://, http://, or site-relative / path.'
  );

export const userRoleSchema = z.enum(['admin']);

export const mediaCategorySchema = z.enum([
  'hero',
  'homeBanners',
  'kitchens',
  'wardrobes',
  'flooring',
  'showroom',
  'blog',
  'brand',
]);

export const projectCategorySchema = z.enum([
  'Kitchens',
  'Fitted Wardrobes',
  'Flooring',
]);

export const loginSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
});

export const firstRunSetupSchema = z.object({
  name: z.string().trim().min(2, 'Full name is required.').max(80),
  email: z.string().trim().email('Please enter a valid email address.'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters.')
    .max(128),
});

export const cloudinarySignRequestSchema = z.object({
  category: mediaCategorySchema.default('kitchens'),
  folder: z
    .string()
    .trim()
    .regex(
      /^kudos-interiors(\/[a-zA-Z0-9_-]+)?$/,
      'Invalid Cloudinary upload folder.'
    )
    .optional(),
});

export const heroSlideInputSchema = z.object({
  slug: z.string().trim().min(2).max(120).optional(),
  kicker: z.string().trim().max(180).optional(),
  headline: z.string().trim().min(2, 'Headline is required.').max(200),
  subheadline: z.string().trim().min(2, 'Subtitle is required.').max(500),
  primaryCtaLabel: z.string().trim().min(1, 'CTA label is required.').max(80),
  primaryCtaHref: safeUrlSchema,
  secondaryCtaLabel: z.string().trim().max(80).optional(),
  secondaryCtaHref: safeUrlSchema.optional(),
  imageUrl: safeUrlSchema,
  imageAlt: z.string().trim().min(2, 'Alt text is required.').max(240),
  sortOrder: z.number().int().min(0).max(500).default(0),
  isActive: z.boolean().default(true),
});

export const heroSlidePatchSchema = heroSlideInputSchema.partial().refine(
  (value) => Object.keys(value).length > 0,
  'At least one field must be updated.'
);

export const heroSlideReorderSchema = z.object({
  orderedIds: z
    .array(z.string().trim().min(1))
    .min(1, 'At least one slide ID is required.'),
});

export const mediaAssetInputSchema = z.object({
  assetKey: z.string().trim().min(2).max(120).optional(),
  category: mediaCategorySchema,
  label: z.string().trim().min(2, 'Asset label is required.').max(140),
  url: safeUrlSchema,
  publicId: z.string().trim().max(240).nullable().optional(),
  altText: z.string().trim().min(2, 'Alt text is required.').max(240),
  sortOrder: z.number().int().min(0).max(10000).optional(),
});

export const mediaAssetPatchSchema = z.object({
  category: mediaCategorySchema.optional(),
  label: z.string().trim().min(2).max(140).optional(),
  url: safeUrlSchema.optional(),
  publicId: z.string().trim().max(240).nullable().optional(),
  altText: z.string().trim().min(2).max(240).optional(),
  sortOrder: z.number().int().min(0).max(10000).optional(),
  propagateUrl: z.boolean().optional(),
});

export const mediaQuerySchema = z.object({
  category: z.enum([
    'all',
    'hero',
    'homeBanners',
    'kitchens',
    'wardrobes',
    'flooring',
    'showroom',
    'blog',
    'brand',
  ]).default('all'),
  q: z.string().trim().max(120).default(''),
});

export const projectInputSchema = z.object({
  slug: z.string().trim().min(2).max(160).optional(),
  title: z.string().trim().min(3, 'Project title is required.').max(180),
  category: projectCategorySchema,
  subcategories: z.array(z.string().trim().min(1)).optional(),
  location: z.string().trim().min(2).max(120),
  year: z.string().trim().min(4).max(10),
  summary: z.string().trim().min(5).max(500),
  description: z.string().trim().min(5).max(3000),
  scope: z.array(z.string().trim().min(1)).min(1),
  materials: z.array(z.string().trim().min(1)).min(1),
  imageUrl: safeUrlSchema,
  imageAlt: z.string().trim().min(2).max(240),
  gallery: z
    .array(
      z.object({
        url: safeUrlSchema,
        alt: z.string().trim().min(1).max(240),
      })
    )
    .optional(),
  featured: z.boolean().optional(),
});

export const projectPatchSchema = projectInputSchema.partial().refine(
  (value) => Object.keys(value).length > 0,
  'At least one project field is required.'
);

export const projectsQuerySchema = z.object({
  category: z.enum(['All', 'Kitchens', 'Fitted Wardrobes', 'Flooring']).default('All'),
});

export const testimonialInputSchema = z.object({
  clientName: z.string().trim().min(2, 'Client name is required.').max(120),
  location: z.string().trim().min(2).max(120),
  projectType: z.string().trim().min(2).max(120),
  category: projectCategorySchema,
  rating: z.number().int().min(1).max(5),
  quote: z.string().trim().min(10, 'Quote is required.').max(2000),
  imageUrl: safeUrlSchema.optional(),
  imageAlt: z.string().trim().max(240).optional(),
});

export const testimonialPatchSchema = testimonialInputSchema.partial().refine(
  (value) => Object.keys(value).length > 0,
  'At least one testimonial field is required.'
);

export const inquiryCreateSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required.').max(120),
  email: z.string().trim().email('Please enter a valid email address.'),
  phone: z.string().trim().max(40).default(''),
  postcode: z.string().trim().max(24).default(''),
  service: z.string().trim().min(2, 'Please select a service.').max(100),
  preferredType: z
    .enum(['Showroom Consultation', 'Home Measure', 'Project Quote'])
    .default('Showroom Consultation'),
  message: z.string().trim().min(5, 'Please describe your project.').max(3000),
});

export const inquiryStatusUpdateSchema = z.object({
  status: z.enum(['New', 'Contacted', 'Booked']),
});

export const inquiriesQuerySchema = z.object({
  status: z.enum(['All', 'New', 'Contacted', 'Booked']).default('All'),
  q: z.string().trim().max(120).default(''),
});

export const newsletterSubscribeSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.'),
  source: z.string().trim().max(40).default('footer'),
});

export const adminSiteContentSchema = z.object({
  showroom: z.object({
    brandName: z.string().trim().min(2).max(120),
    phone: z.string().trim().min(5).max(40),
    whatsapp: z.string().trim().min(5).max(40),
    email: z.string().trim().email(),
    fullAddress: z.string().trim().min(5).max(240),
    headerCtaLabel: z.string().trim().min(2).max(60),
    headerCtaHref: safeUrlSchema,
    footerSummary: z.string().trim().min(10).max(500),
  }),
  brandStory: z.object({
    yearsNumber: z.string().trim().min(1).max(20),
    yearsLabel: z.string().trim().min(2).max(80),
    kicker: z.string().trim().min(2).max(120),
    title: z.string().trim().min(2).max(180),
    paragraph: z.string().trim().min(10).max(1200),
    ctaLabel: z.string().trim().min(2).max(60),
    ctaHref: safeUrlSchema,
  }),
  sections: z.object({
    whyChooseUsKicker: z.string().trim().min(1).max(120),
    whyChooseUsTitle: z.string().trim().min(2).max(180),
    galleryKicker: z.string().trim().min(1).max(120),
    galleryTitle: z.string().trim().min(2).max(180),
    gallerySubtitle: z.string().trim().min(5).max(500),
    rangesQuoteTitle: z.string().trim().min(2).max(180),
    rangesQuoteDescription: z.string().trim().min(5).max(500),
    testimonialsKicker: z.string().trim().min(1).max(120),
    testimonialsTitle: z.string().trim().min(2).max(180),
    blogKicker: z.string().trim().min(1).max(120),
    blogTitle: z.string().trim().min(2).max(180),
    ctaBannerKicker: z.string().trim().min(1).max(120),
    ctaBannerTitle: z.string().trim().min(2).max(180),
    ctaBannerButtonLabel: z.string().trim().min(2).max(80),
  }),
});
