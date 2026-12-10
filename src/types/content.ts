export type ServiceCategorySlug =
  | 'kitchens'
  | 'kitchen-collections'
  | 'fitted-wardrobes'
  | 'flooring';

export type KitchenStyleFilter =
  | 'Handle less'
  | 'Modern'
  | 'Shaker Style'
  | 'Traditional'
  | 'Spice Kitchen';

export type ProjectCategory = 'Kitchens' | 'Fitted Wardrobes' | 'Flooring';

export interface NavItem {
  id: string;
  label: string;
  href: string;
  description?: string;
  isPrimaryCta?: boolean;
  children?: NavItem[];
}

export interface SocialLink {
  platform: 'Facebook' | 'Pinterest' | 'YouTube' | 'Instagram' | 'Houzz';
  label: string;
  href: string;
}

export interface OpeningHoursItem {
  days: string;
  hours: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumnGroup {
  id: string;
  title: string;
  links: FooterLink[];
}

export interface FooterNewsletterConfig {
  heading: string;
  description: string;
  emailPlaceholder: string;
  emailAriaLabel: string;
  submitLabel: string;
  validationEmptyMessage: string;
  validationInvalidMessage: string;
  confirmationTitle: string;
  confirmationMessage: string;
  resetLabel: string;
  privacyNote: string;
}

export interface FooterConfig {
  brandSummary: string;
  linkColumns: FooterColumnGroup[];
  newsletter: FooterNewsletterConfig;
  legalLinks: FooterLink[];
  copyrightEntity: string;
  backToTopLabel: string;
}

export interface BrandLogoConfig {
  ariaLabel: string;
  alt: string;
  showBirdMotif: boolean;
}

export interface MobileStickyAction {
  id: 'book' | 'email' | 'whatsapp';
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface SiteSettings {
  announcementBanner: {
    text: string;
    href: string;
  };
  brandName: string;
  logoWordmark: string;
  logoSubtitle: string;
  logoImageUrl: string;
  brandLogo: BrandLogoConfig;
  shortName: string;
  tagline: string;
  description: string;
  phone: string;
  whatsapp: string;
  email: string;
  showroomAddress: {
    line1: string;
    line2?: string;
    city: string;
    county: string;
    postcode: string;
    country: string;
    fullAddress: string;
  };
  googleMapsEmbedUrl: string;
  openingHours: OpeningHoursItem[];
  socialLinks: SocialLink[];
  navigation: NavItem[];
  headerCta: FooterLink;
  mobileStickyActions: MobileStickyAction[];
  utilityBarLabels: {
    emailPrefix: string;
    phonePrefix: string;
  };
  utilityBarNote: string;
  footerNote: string;
  footer: FooterConfig;
  floatingChat: {
    badgeLabel: string;
    ariaLabel: string;
    whatsappUrl: string;
    phoneNumber: string;
  };
  copyright: string;
}

export interface HeroSlide {
  id: string;
  kicker?: string;
  headline: string;
  subheadline: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  imageUrl: string;
  imageAlt: string;
}

export interface BrandStoryBlock {
  yearsNumber: string;
  yearsLabel: string;
  kicker: string;
  title: string;
  paragraphs: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface FeatureHighlight {
  id: string;
  indexNumber: string;
  iconName: 'layers' | 'grid' | 'ruler' | 'badge';
  title: string;
  description: string;
}

export interface CtaBannerContent {
  kicker: string;
  title: string;
  description?: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  imageUrl: string;
  imageAlt: string;
}

export interface SectionIntro {
  kicker: string;
  title: string;
  subtitle?: string;
  exploreLinkLabel?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export interface FeaturedHomeServiceCard {
  id: string;
  kicker?: string;
  title: string;
  summary: string;
  ctaLabel: string;
  href: string;
  imageUrl: string;
  imageAlt: string;
}

export interface KitchenFeaturesReelsBlock {
  kicker: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  reelPreview: {
    badge: string;
    title: string;
    duration: string;
    imageUrl: string;
    imageAlt: string;
    videoUrl: string;
    href: string;
  };
}

export interface GalleryShowcaseImage {
  id: string;
  title: string;
  categories: string[];
  subtitle: string;
  imageUrl: string;
  imageAlt: string;
  href: string;
}

export interface GermanKitchenGalleryBlock {
  kicker: string;
  title: string;
  subtitle: string;
  ctaLabel?: string;
  ctaHref?: string;
  images: GalleryShowcaseImage[];
}

export interface KitchenRangesQuoteBlock {
  kicker?: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface MeticulousDetailsBlock {
  kicker: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  primaryImageUrl: string;
  primaryImageAlt: string;
  secondaryImageUrl: string;
  secondaryImageAlt: string;
}

export interface HomeBlogSectionIntro {
  kicker: string;
  title: string;
  subtitle?: string;
  readMoreLabel: string;
  viewAllLabel: string;
  viewAllHref: string;
}

export interface HomePageData {
  heroSlides: HeroSlide[];
  brandStory: BrandStoryBlock;
  featuredServiceCards: FeaturedHomeServiceCard[];
  kitchenFeaturesReels: KitchenFeaturesReelsBlock;
  germanKitchenGallery: GermanKitchenGalleryBlock;
  kitchenRangesQuote: KitchenRangesQuoteBlock;
  meticulousDetails: MeticulousDetailsBlock;
  testimonialsIntro: SectionIntro;
  homeBlogIntro: HomeBlogSectionIntro;
  whyChooseUs: {
    kicker: string;
    title: string;
    features: FeatureHighlight[];
  };
  ctaBanner: CtaBannerContent;
}

export interface ServiceFinish {
  name: string;
  tone: string;
  hexPreview: string;
}

export interface ServiceSpecification {
  id: string;
  indexNumber: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface ServiceItem {
  id: string;
  slug: ServiceCategorySlug;
  title: string;
  shortLabel: string;
  kicker: string;
  summary: string;
  description: string;
  heroImageUrl: string;
  heroImageAlt: string;
  galleryImages: {
    url: string;
    alt: string;
  }[];
  features: string[];
  finishes: ServiceFinish[];
  specifications: ServiceSpecification[];
  leadTime: string;
  warranty: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface KitchenRange {
  id: string;
  slug: string;
  name: string;
  style: KitchenStyleFilter;
  categories: KitchenStyleFilter[];
  tagline: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  location?: string;
}

export interface ServicePageCopy {
  breadcrumbs: BreadcrumbItem[];
  overviewKicker: string;
  overviewTitle: string;
  highlightsLabel: string;
  leadTimeLabel: string;
  warrantyLabel: string;
  specsKicker: string;
  specsTitle: string;
  specsSubtitle: string;
  finishesTitle: string;
  relatedProjectsKicker: string;
  relatedProjectsTitle: string;
  relatedProjectsSubtitle: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
}

export interface KitchensPageCopy extends ServicePageCopy {
  subpagesStrip: { label: string; href: string }[];
  stripCtaLabel: string;
  stripCtaHref: string;
  portfolioKicker: string;
  portfolioTitle: string;
}

export interface FlooringDisciplineCard {
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  ctaLabel: string;
  href: string;
}

export interface FlooringPageCopy extends ServicePageCopy {
  shopCtaLabel: string;
  shopCtaHref: string;
  disciplines: FlooringDisciplineCard[];
}

export interface CollectionsPageCopy {
  breadcrumbs: BreadcrumbItem[];
  kicker: string;
  title: string;
  subtitle: string;
  heroImageUrl: string;
  heroImageAlt: string;
  allFilterLabel: string;
  styleLabels: Record<KitchenStyleFilter, string>;
  enquireCtaLabel: string;
  enquireCtaHref: string;
  pricingLabel: string;
  pricingHref: string;
  emptyStateMessage: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  subcategories?: string[];
  location: string;
  year: string;
  summary: string;
  description: string;
  scope: string[];
  materials: string[];
  imageUrl: string;
  imageAlt: string;
  gallery: {
    url: string;
    alt: string;
  }[];
  featured?: boolean;
}

export interface ProjectsPageCopy {
  breadcrumbs: BreadcrumbItem[];
  kicker: string;
  title: string;
  subtitle: string;
  heroImageUrl: string;
  heroImageAlt: string;
  allFilterLabel: string;
  emptyStateMessage: string;
  modalLabels: {
    scopeLabel: string;
    materialsLabel: string;
    enquireCtaLabel: string;
    enquireCtaHref: string;
    closeLabel: string;
    previousLabel: string;
    nextLabel: string;
  };
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  location: string;
  projectType: string;
  category: ProjectCategory;
  rating: 1 | 2 | 3 | 4 | 5;
  quote: string;
  imageUrl?: string;
  imageAlt?: string;
}

export interface TestimonialsPageCopy {
  breadcrumbs: BreadcrumbItem[];
  kicker: string;
  title: string;
  subtitle: string;
  heroImageUrl: string;
  heroImageAlt: string;
  allFilterLabel: string;
  emptyStateMessage: string;
  kitchensHeading: string;
  wardrobesHeading: string;
  bottomCtaKicker: string;
  bottomCtaTitle: string;
  bottomCtaBody: string;
  bottomCtaLabel: string;
  bottomCtaHref: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  publishedAt: string;
  category: string;
  author: {
    name: string;
    role: string;
  };
  readTime: string;
  coverImageUrl: string;
  coverImageAlt: string;
}

export interface BlogPageCopy {
  breadcrumbs: BreadcrumbItem[];
  kicker: string;
  title: string;
  subtitle: string;
  heroImageUrl: string;
  heroImageAlt: string;
  allFilterLabel: string;
  readArticleLabel: string;
  emptyStateMessage: string;
  detailLabels: {
    journalBreadcrumbLabel: string;
    backToJournalLabel: string;
    writtenByLabel: string;
    relatedKicker: string;
    relatedTitle: string;
  };
}

export interface ContactFieldConfig {
  label: string;
  placeholder: string;
}

export interface ContactPageCopy {
  breadcrumbs: BreadcrumbItem[];
  kicker: string;
  title: string;
  subtitle: string;
  heroImageUrl: string;
  heroImageAlt: string;
  formSection: {
    kicker: string;
    title: string;
    description: string;
    fields: {
      name: ContactFieldConfig;
      email: ContactFieldConfig;
      phone: ContactFieldConfig;
      postcode: ContactFieldConfig;
      service: ContactFieldConfig;
      message: ContactFieldConfig;
    };
    serviceOptions: string[];
    submitLabel: string;
    submittingLabel: string;
    validationMessages: {
      nameRequired: string;
      emailRequired: string;
      emailInvalid: string;
      serviceRequired: string;
      messageRequired: string;
    };
    successState: {
      kicker: string;
      title: string;
      description: string;
      previewNotice: string;
      resetLabel: string;
    };
  };
  sidebar: {
    kicker: string;
    title: string;
    description: string;
    addressLabel: string;
    phoneLabel: string;
    whatsappLabel: string;
    emailLabel: string;
    hoursLabel: string;
    privacyTitle: string;
    privacyText: string;
    termsTitle: string;
    termsText: string;
  };
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  duration: string;
  description: string;
}

export interface CraftsmanshipValue {
  id: string;
  indexNumber: string;
  title: string;
  description: string;
}

export interface ShowroomShowcase {
  kicker: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  addressLabel: string;
  hoursLabel: string;
  contactLabel: string;
  imageUrl: string;
  imageAlt: string;
  appointmentCtaLabel: string;
  appointmentCtaHref: string;
}

export interface AboutContent {
  breadcrumbs: BreadcrumbItem[];
  kicker: string;
  headline: string;
  introParagraph: string;
  heroImageUrl: string;
  heroImageAlt: string;
  heritage: {
    kicker: string;
    title: string;
    establishedYear: string;
    paragraphs: string[];
    metrics: {
      value: string;
      label: string;
    }[];
    imageUrl: string;
    imageAlt: string;
    secondaryImageUrl: string;
    secondaryImageAlt: string;
  };
  values: {
    kicker: string;
    title: string;
    subtitle: string;
    items: CraftsmanshipValue[];
  };
  process: {
    kicker: string;
    title: string;
    subtitle: string;
    steps: ProcessStep[];
  };
  showroom: ShowroomShowcase;
}

export type SubPageSection =
  | 'kitchens'
  | 'fitted-wardrobes'
  | 'inspirations'
  | 'contact';

export interface SubPageEntry {
  section: SubPageSection;
  slug: string;
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  subtitle: string;
  heroImageUrl: string;
  heroImageAlt: string;
  overviewKicker: string;
  overviewTitle: string;
  overviewParagraphs: string[];
  highlightsTitle: string;
  highlights: string[];
  galleryImageUrl: string;
  galleryImageAlt: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  relatedCategory?: ProjectCategory;
  relatedSectionTitle?: string;
  relatedSectionKicker?: string;
  includeContactForm?: boolean;
  pricingSectionKicker?: string;
  pricingSectionTitle?: string;
  pricingTiers?: {
    name: string;
    price: string;
    features: string[];
    ctaLabel: string;
    ctaHref: string;
  }[];
  quartzSectionKicker?: string;
  quartzSectionTitle?: string;
  quartzSectionSubtitle?: string;
  quartzAllLabel?: string;
  quartzSamples?: {
    name: string;
    priceGroup: string;
    imageUrl: string;
  }[];
  videoSectionKicker?: string;
  videoSectionTitle?: string;
  videoItems?: {
    title: string;
    youtubeId: string;
    thumbnailUrl: string;
  }[];
  flooringShopSectionKicker?: string;
  flooringShopSectionTitle?: string;
  flooringShopCardNote?: string;
  flooringShopCtaLabel?: string;
  flooringShopCategories?: {
    name: string;
    count: number;
    imageUrl: string;
    categoryFilter: string;
  }[];
  customerStoriesKicker?: string;
  customerStoriesTitle?: string;
  customerStoriesCtaLabel?: string;
  customerStoriesList?: {
    title: string;
    tag: string;
    imageUrl: string;
  }[];
}

export type WardrobePillarIconName =
  | 'shield'
  | 'maximize'
  | 'sparkles'
  | 'sliders'
  | 'layers'
  | 'box';

export interface WardrobesLandingData {
  slides: HeroSlide[];
  intro: {
    yearsNumber: string;
    yearsLabel: string;
    kicker: string;
    title: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
  };
  categoriesSection: {
    backgroundPatternUrl: string;
    exploreLabel: string;
    items: {
      title: string;
      description: string;
      href: string;
      imageUrl: string;
      imageAlt: string;
    }[];
  };
  whyChooseSection: {
    eyebrow: string;
    title: string;
    pillars: {
      title: string;
      description: string;
      iconName: WardrobePillarIconName;
    }[];
  };
  featuredSection: {
    eyebrow: string;
    title: string;
    designs: {
      title: string;
      tag: string;
      imageUrl: string;
      imageAlt: string;
      href: string;
    }[];
  };
  bespokeSection: {
    eyebrow: string;
    title: string;
    imageUrl: string;
    imageAlt: string;
    bulletPoints: string[];
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
  };
  reviewsSection: {
    eyebrow: string;
    title: string;
  };
}

