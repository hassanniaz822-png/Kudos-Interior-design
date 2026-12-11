import { homeData } from '@/data/homeData';
import { MEDIA_ASSETS } from '@/data/media';
import { projectsData } from '@/data/projectsData';
import { siteSettings } from '@/data/siteSettings';
import { testimonialsData } from '@/data/testimonialsData';
import type {
  AdminHeroSlide,
  AdminInquiry,
  AdminMediaAsset,
  AdminMediaCategory,
  AdminSiteContent,
  AdminWorkspaceState,
} from '@/types/admin';

function formatAssetLabel(key: string): string {
  return key
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/(\d+)/g, ' $1')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^./, (char) => char.toUpperCase());
}

export function buildInitialMediaAssets(): AdminMediaAsset[] {
  const assets: AdminMediaAsset[] = [];

  (Object.keys(MEDIA_ASSETS) as AdminMediaCategory[]).forEach((category) => {
    const group = MEDIA_ASSETS[category] as Record<
      string,
      string | { url: string; alt: string }
    >;

    Object.entries(group).forEach(([key, value]) => {
      if (typeof value === 'string') {
        assets.push({
          id: `${category}-${key}`,
          key,
          category,
          label: formatAssetLabel(key),
          url: value,
          alt: `Kudos Interior Designs — ${formatAssetLabel(key)}`,
        });
      } else {
        assets.push({
          id: `${category}-${key}`,
          key,
          category,
          label: formatAssetLabel(key),
          url: value.url,
          alt: value.alt,
        });
      }
    });
  });

  return assets;
}

export function buildInitialSiteContent(): AdminSiteContent {
  return {
    showroom: {
      brandName: siteSettings.brandName,
      phone: siteSettings.phone,
      whatsapp: siteSettings.whatsapp,
      email: siteSettings.email,
      fullAddress: siteSettings.showroomAddress.fullAddress,
      headerCtaLabel: siteSettings.headerCta.label,
      headerCtaHref: siteSettings.headerCta.href,
      footerSummary: siteSettings.footer.brandSummary,
    },
    brandStory: {
      yearsNumber: homeData.brandStory.yearsNumber,
      yearsLabel: homeData.brandStory.yearsLabel,
      kicker: homeData.brandStory.kicker,
      title: homeData.brandStory.title,
      paragraph: homeData.brandStory.paragraphs[0] ?? '',
      ctaLabel: homeData.brandStory.ctaLabel,
      ctaHref: homeData.brandStory.ctaHref,
    },
    sections: {
      whyChooseUsKicker: homeData.whyChooseUs.kicker,
      whyChooseUsTitle: homeData.whyChooseUs.title,
      galleryKicker: homeData.germanKitchenGallery.kicker,
      galleryTitle: homeData.germanKitchenGallery.title,
      gallerySubtitle: homeData.germanKitchenGallery.subtitle,
      rangesQuoteTitle: homeData.kitchenRangesQuote.title,
      rangesQuoteDescription: homeData.kitchenRangesQuote.description,
      testimonialsKicker: homeData.testimonialsIntro.kicker,
      testimonialsTitle: homeData.testimonialsIntro.title,
      blogKicker: homeData.homeBlogIntro.kicker,
      blogTitle: homeData.homeBlogIntro.title,
      ctaBannerKicker: homeData.ctaBanner.kicker,
      ctaBannerTitle: homeData.ctaBanner.title,
      ctaBannerButtonLabel: homeData.ctaBanner.primaryCtaLabel,
    },
  };
}

export function buildInitialHeroSlides(): AdminHeroSlide[] {
  return homeData.heroSlides.map((slide) => ({
    ...slide,
    isActive: true,
  }));
}

export const initialInquiriesSeed: AdminInquiry[] = [
  {
    id: 'inq-101',
    fullName: 'Priya Sharma',
    email: 'priya.sharma@example.co.uk',
    phone: '07712 448902',
    postcode: 'HA5 4RP',
    service: 'German Kitchens',
    preferredType: 'Showroom Consultation',
    submittedDate: '2026-12-10',
    status: 'New',
    message:
      'Planning an open-plan kitchen extension in Pinner with a central island and handleless matte cabinetry. Would like to visit North Harrow showroom this Saturday.',
  },
  {
    id: 'inq-102',
    fullName: 'David Patel',
    email: 'david.patel@example.co.uk',
    phone: '07891 310244',
    postcode: 'HA7 3LB',
    service: 'Fitted Wardrobes',
    preferredType: 'Home Measure',
    submittedDate: '2026-12-09',
    status: 'New',
    message:
      'Looking to book a wardrobe home measure in Stanmore for two double bedrooms including one sloping loft ceiling.',
  },
  {
    id: 'inq-103',
    fullName: 'Claire & Mark Bennett',
    email: 'claire.bennett@example.co.uk',
    phone: '07944 620815',
    postcode: 'HA2 6QT',
    service: 'German Kitchens',
    preferredType: 'Showroom Consultation',
    submittedDate: '2026-12-07',
    status: 'Contacted',
    message:
      'Interested in classic Shaker style options paired with quartz worktops and a separate utility room layout.',
  },
  {
    id: 'inq-104',
    fullName: 'Nitin Joshi',
    email: 'nitin.joshi@example.co.uk',
    phone: '07755 901238',
    postcode: 'HA8 8DA',
    service: 'Walk-in / Sliding Wardrobes',
    preferredType: 'Home Measure',
    submittedDate: '2026-12-05',
    status: 'Booked',
    message:
      'Requesting design measure for bronze-tinted glass sliding doors and internal drawer banks in Edgware.',
  },
  {
    id: 'inq-105',
    fullName: 'Hannah Green',
    email: 'hannah.green@example.co.uk',
    phone: '07802 513774',
    postcode: 'HA4 7ET',
    service: 'Flooring',
    preferredType: 'Project Quote',
    submittedDate: '2026-12-03',
    status: 'Booked',
    message:
      'Comparing herringbone European engineered wood samples for hallway and open-plan dining area in Ruislip.',
  },
  {
    id: 'inq-106',
    fullName: 'Arjun Malhotra',
    email: 'arjun.malhotra@example.co.uk',
    phone: '07918 742061',
    postcode: 'WD3 1NW',
    service: 'Contract Kitchen',
    preferredType: 'Project Quote',
    submittedDate: '2026-12-01',
    status: 'Contacted',
    message:
      'Developer enquiry for four residential apartments near Watford requiring German kitchens and quartz worktops.',
  },
];

export function buildInitialAdminState(): AdminWorkspaceState {
  return {
    slides: buildInitialHeroSlides(),
    mediaAssets: buildInitialMediaAssets(),
    projects: projectsData.map((project) => ({
      ...project,
      subcategories: project.subcategories ? [...project.subcategories] : undefined,
      scope: [...project.scope],
      materials: [...project.materials],
      gallery: project.gallery.map((g) => ({ ...g })),
    })),
    testimonials: testimonialsData.map((item) => ({ ...item })),
    inquiries: initialInquiriesSeed.map((inq) => ({ ...inq })),
    siteContent: buildInitialSiteContent(),
  };
}
