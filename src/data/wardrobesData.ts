import type { WardrobesLandingData } from '@/types/content';
import { MEDIA_ASSETS } from '@/data/media';

export const wardrobesData: WardrobesLandingData = {
  slides: [
    {
      id: 'w-slide-1',
      kicker: 'Bespoke Fitted Wardrobes in London',
      headline: "Don't Miss 30% Off on Stunning Wardrobes",
      subheadline: 'Enjoy 30% off – limited-time luxury, made for you.',
      primaryCtaLabel: 'Book a Home Visit',
      primaryCtaHref: '/contact/book-a-wardrobe-home-measure',
      imageUrl: MEDIA_ASSETS.wardrobes.bespokeSlidingHero.url,
      imageAlt: MEDIA_ASSETS.wardrobes.bespokeSlidingHero.alt,
    },
    {
      id: 'w-slide-2',
      kicker: 'Creative Fitted Wardrobe Solutions',
      headline: 'Make Space for the Life You Want',
      subheadline:
        'Floor-to-ceiling wardrobes tailored to your room, lifestyle, and storage needs.',
      primaryCtaLabel: 'Book a Wardrobe Measure',
      primaryCtaHref: '/contact/book-a-wardrobe-home-measure',
      imageUrl: MEDIA_ASSETS.hero.slide2Wardrobe30Off.url,
      imageAlt: MEDIA_ASSETS.hero.slide2Wardrobe30Off.alt,
    },
    {
      id: 'w-slide-3',
      kicker: 'German Hinges · 10 Years Guarantee',
      headline: 'Your Style, Built Into Every Inch',
      subheadline:
        'Sliding doors, walk-in dressing rooms, awkward spaces, and angled loft storage.',
      primaryCtaLabel: 'Get a quick quote',
      primaryCtaHref: '/contact/book-a-wardrobe-home-measure',
      imageUrl: MEDIA_ASSETS.wardrobes.bespokeFittedMain.url,
      imageAlt: MEDIA_ASSETS.wardrobes.bespokeFittedMain.alt,
    },
  ],
  intro: {
    yearsNumber: '41',
    yearsLabel: 'years of unwavering expertise',
    kicker: 'Bespoke Fitted Wardrobes',
    title: 'Creative Fitted Wardrobe Solutions',
    description:
      'Your wardrobe should reflect your personality and the way you live. Whether you prefer a timeless classic look or a sleek modern aesthetic, we design and build bespoke fitted wardrobes tailored to your space, your style, and your storage needs.',
    ctaLabel: 'Book a Home Visit',
    ctaHref: '/contact/book-a-wardrobe-home-measure',
  },
  categoriesSection: {
    backgroundPatternUrl: MEDIA_ASSETS.brand.bgPattern1,
    exploreLabel: 'Explore Range',
    items: [
      {
        title: 'Sliding Wardrobes',
        description:
          'Sleek floor-to-ceiling sliding doors in mirror, bronze glass, and wood-effect finishes.',
        href: '/fitted-wardrobes/sliding-door-wardrobes',
        imageUrl: MEDIA_ASSETS.wardrobes.slidingWardrobePng.url,
        imageAlt: MEDIA_ASSETS.wardrobes.slidingWardrobePng.alt,
      },
      {
        title: 'Awkward Spaces',
        description:
          'Custom alcoves, under-stairs drawers, bay windows, and sloping roof cabinetry.',
        href: '/fitted-wardrobes/awkward-spaces',
        imageUrl: MEDIA_ASSETS.wardrobes.fittedWardrobePng.url,
        imageAlt: MEDIA_ASSETS.wardrobes.fittedWardrobePng.alt,
      },
      {
        title: 'Walk-In Wardrobes',
        description:
          'Private boutique dressing rooms crafted with tailored shelving and drawer banks.',
        href: '/fitted-wardrobes/walk-in-wardrobes',
        imageUrl: MEDIA_ASSETS.wardrobes.walkInCardPng.url,
        imageAlt: MEDIA_ASSETS.wardrobes.walkInCardPng.alt,
      },
      {
        title: 'Loft Wardrobes',
        description:
          'Made-to-measure angled loft wardrobes maximising eaves and top-floor headroom.',
        href: '/fitted-wardrobes/loft-storage-solutions',
        imageUrl: MEDIA_ASSETS.wardrobes.loftStoragePng.url,
        imageAlt: MEDIA_ASSETS.wardrobes.loftStoragePng.alt,
      },
    ],
  },
  whyChooseSection: {
    eyebrow: 'Why choose Kudos',
    title: 'We work to an extremely high standard of customer satisfaction',
    pillars: [
      {
        title: "German Hinges (10 years G'tee)",
        description:
          'Soft-close, premium hinges guaranteed for 10 years of silent, reliable operation.',
        iconName: 'shield',
      },
      {
        title: 'Floor To Ceiling',
        description:
          'Maximize vertical space and achieve a seamless, integrated, gap-free design.',
        iconName: 'maximize',
      },
      {
        title: '100% Bespoke',
        description:
          'Made to exact room dimensions so alcoves, chimney breasts, and eaves work harder.',
        iconName: 'sparkles',
      },
      {
        title: '50+ internals layouts',
        description:
          'Configure double hanging, pull-out shoe racks, shelving, and tailored compartments.',
        iconName: 'sliders',
      },
      {
        title: 'Metal Drawer',
        description:
          'Smooth-running steel drawer boxes built for heavy everyday garment storage.',
        iconName: 'layers',
      },
      {
        title: 'Solid Back',
        description:
          'Rigid solid carcass backs providing lasting structural strength and clean interiors.',
        iconName: 'box',
      },
    ],
  },
  featuredSection: {
    eyebrow: 'our project',
    title: 'Exquisite Wardrobe Designs',
    designs: [
      {
        title: 'Sliding Wardrobe Advantage: Slide, Store, Repeat',
        tag: 'Sliding Wardrobes',
        imageUrl: MEDIA_ASSETS.wardrobes.slidingSlideStore.url,
        imageAlt: MEDIA_ASSETS.wardrobes.slidingSlideStore.alt,
        href: '/fitted-wardrobes/sliding-door-wardrobes',
      },
      {
        title: 'Walk-in Wardrobes',
        tag: 'Walk-In Dressing Rooms',
        imageUrl: MEDIA_ASSETS.wardrobes.walkInLondon.url,
        imageAlt: MEDIA_ASSETS.wardrobes.walkInLondon.alt,
        href: '/fitted-wardrobes/walk-in-wardrobes',
      },
      {
        title: 'Sliding Wardrobes with Bronze Glass',
        tag: 'Bronze Tinted Glass',
        imageUrl: MEDIA_ASSETS.wardrobes.bronzeGlass.url,
        imageAlt: MEDIA_ASSETS.wardrobes.bronzeGlass.alt,
        href: '/fitted-wardrobes/sliding-door-wardrobes',
      },
    ],
  },
  bespokeSection: {
    eyebrow: 'Living Rooms, Media Walls & Bedrooms',
    title: 'Bespoke Wardrobes',
    imageUrl: MEDIA_ASSETS.wardrobes.bespokeQuoteA.url,
    imageAlt: MEDIA_ASSETS.wardrobes.bespokeQuoteA.alt,
    bulletPoints: [
      '100% bespoke fitted, sliding, walk-in, loft & awkward spaces',
      'Living room storage, alcoves, bookcases & bespoke media walls',
      'Free home measure across Harrow, Pinner, Stanmore, Eastcote & London',
    ],
    primaryCtaLabel: 'Get a quick quote',
    primaryCtaHref: '/contact/book-a-wardrobe-home-measure',
    secondaryCtaLabel: 'Living Rooms Storage',
    secondaryCtaHref: '/fitted-wardrobes/living-rooms-storage',
  },
  reviewsSection: {
    eyebrow: 'Our Clients',
    title: 'Quality Fitted Wardrobes Reviews',
  },
};
