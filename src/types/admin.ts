import type {
  HeroSlide,
  ProjectItem,
  TestimonialItem,
} from '@/types/content';

export type AdminMediaCategory =
  | 'hero'
  | 'homeBanners'
  | 'kitchens'
  | 'wardrobes'
  | 'flooring'
  | 'showroom'
  | 'blog'
  | 'brand';

export interface AdminHeroSlide extends HeroSlide {
  isActive: boolean;
}

export interface AdminMediaAsset {
  id: string;
  key: string;
  category: AdminMediaCategory;
  label: string;
  url: string;
  publicId?: string | null;
  sortOrder?: number;
  alt: string;
  isCustom?: boolean;
}

export type InquiryStatus = 'New' | 'Contacted' | 'Booked';

export interface AdminInquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  postcode: string;
  service: string;
  preferredType: 'Showroom Consultation' | 'Home Measure' | 'Project Quote';
  submittedDate: string;
  status: InquiryStatus;
  message: string;
}

export interface AdminSiteContent {
  showroom: {
    brandName: string;
    phone: string;
    whatsapp: string;
    email: string;
    fullAddress: string;
    headerCtaLabel: string;
    headerCtaHref: string;
    footerSummary: string;
  };
  brandStory: {
    yearsNumber: string;
    yearsLabel: string;
    kicker: string;
    title: string;
    paragraph: string;
    ctaLabel: string;
    ctaHref: string;
  };
  sections: {
    whyChooseUsKicker: string;
    whyChooseUsTitle: string;
    galleryKicker: string;
    galleryTitle: string;
    gallerySubtitle: string;
    rangesQuoteTitle: string;
    rangesQuoteDescription: string;
    testimonialsKicker: string;
    testimonialsTitle: string;
    blogKicker: string;
    blogTitle: string;
    ctaBannerKicker: string;
    ctaBannerTitle: string;
    ctaBannerButtonLabel: string;
  };
}

export interface AdminWorkspaceState {
  slides: AdminHeroSlide[];
  mediaAssets: AdminMediaAsset[];
  projects: ProjectItem[];
  testimonials: TestimonialItem[];
  inquiries: AdminInquiry[];
  siteContent: AdminSiteContent;
}
