import type { HomePageData } from '@/types/content';
import { MEDIA_ASSETS } from '@/data/media';

export const homeData: HomePageData = {
  heroSlides: [
    {
      id: 'hero-fitted-wardrobes-promo',
      kicker: 'Bespoke Fitted Wardrobes & Dressing Rooms',
      headline: 'Tailored Fitted Wardrobes Crafted for Quiet Elegance',
      subheadline:
        'Floor-to-ceiling European oak dressing rooms, hinged and sliding systems, and integrated warm LED joinery measured to the millimetre.',
      primaryCtaLabel: 'BOOK A HOME VISIT',
      primaryCtaHref: '/contact/book-a-wardrobe-home-measure',
      secondaryCtaLabel: 'EXPLORE WARDROBES',
      secondaryCtaHref: '/fitted-wardrobes',
      imageUrl: MEDIA_ASSETS.wardrobes.europeanOakDressingRoom.url,
      imageAlt: MEDIA_ASSETS.wardrobes.europeanOakDressingRoom.alt,
    },
    {
      id: 'hero-kitchen-lifestyle',
      kicker: 'Walton Street Design Studio',
      headline: "More Than a Kitchen. It's a Lifestyle.",
      subheadline:
        'Architectural German and British cabinetry, book-matched stone islands, and serene social spaces tailored around how you live and host.',
      primaryCtaLabel: 'VISIT SHOW ROOM',
      primaryCtaHref: '/contact/visit-showroom',
      secondaryCtaLabel: 'VIEW KITCHEN RANGES',
      secondaryCtaHref: '/kitchen-collections',
      imageUrl: MEDIA_ASSETS.showroom.studioSampleTable.url,
      imageAlt: MEDIA_ASSETS.showroom.studioSampleTable.alt,
    },
    {
      id: 'hero-kitchen-excellence-budgets',
      kicker: 'Transparent Kitchen Architecture',
      headline: 'Kitchen Excellence across all Budgets',
      subheadline:
        'From streamlined contemporary handleless schemes to signature In-Frame Shaker estates—engineered with enduring craftsmanship at every tier.',
      primaryCtaLabel: 'EXPLORE KITCHEN PRICING',
      primaryCtaHref: '/kitchens/kitchen-pricing',
      secondaryCtaLabel: 'BOOK APPOINTMENT',
      secondaryCtaHref: '/contact/book-appointment',
      imageUrl: MEDIA_ASSETS.kitchens.classicCashmereShaker.url,
      imageAlt: MEDIA_ASSETS.kitchens.classicCashmereShaker.alt,
    },
    {
      id: 'hero-european-engineered-wood',
      kicker: 'Architectural Timber Flooring',
      headline: 'European Engineered Wood',
      subheadline:
        'Wide-plank European oak and precision herringbone parquet finished in natural matte oils to unify kitchens, hallways, and living spaces.',
      primaryCtaLabel: 'DISCOVER FLOORING',
      primaryCtaHref: '/flooring',
      secondaryCtaLabel: 'SHOP FLOORING',
      secondaryCtaHref: '/inspirations/floorings/shop',
      imageUrl: MEDIA_ASSETS.flooring.herringboneOakParquet.url,
      imageAlt: MEDIA_ASSETS.flooring.herringboneOakParquet.alt,
    },
  ],
  brandStory: {
    kicker: '24 years of unwavering expertise',
    title: 'Creative Kitchens & Fitted Wardrobe Solutions',
    paragraphs: [
      'With over two decades of dedicated interior architecture and master cabinetmaking, Kudos Interior Designs transforms London and Home Counties residences into cohesive, timeless living spaces.',
      'From initial spatial planning and 3D architectural CAD visualisation through to German handleless kitchens, traditional English Shaker joinery, bespoke fitted wardrobes, and European engineered wood flooring, our studio oversees every detail under one roof.',
    ],
    highlights: [
      '24 Years of British & German Joinery',
      '3D Architectural CAD Visualisation',
      'Master In-House Installation',
    ],
    imageUrl: MEDIA_ASSETS.kitchens.heroCalacattaWalnut.url,
    imageAlt: MEDIA_ASSETS.kitchens.heroCalacattaWalnut.alt,
    secondaryImageUrl: MEDIA_ASSETS.kitchens.classicCashmereShaker.url,
    secondaryImageAlt: MEDIA_ASSETS.kitchens.classicCashmereShaker.alt,
    badgeEyebrow: '24 Years · London Studio',
    badgeTitle: 'Unwavering Expertise',
    metrics: [
      { value: '24 Years', label: 'Unwavering Design Expertise' },
      { value: '420+', label: 'Private Residences Completed' },
      { value: '10 Years', label: 'Cabinetry Guarantee' },
    ],
    ctaLabel: 'CONTINUE READING',
    ctaHref: '/about',
  },
  servicesIntro: {
    kicker: 'Bespoke Disciplines',
    title: 'Tailored Kitchens, Wardrobes & Interior Architecture',
    subtitle:
      'Explore our four specialist divisions—each led by senior designers and master fitters dedicated to enduring proportion and finish.',
    exploreLinkLabel: 'Explore Range',
  },
  featuredServiceCards: [
    {
      id: 'featured-german-kitchens',
      kicker: 'Precision Engineering',
      title: 'German Kitchens',
      summary:
        'True handleless silhouettes, lacquer finishes, and ergonomic larder systems engineered for crisp architectural lines.',
      ctaLabel: 'BOOK FREE CONSULTATION',
      href: '/contact/book-appointment',
      imageUrl: MEDIA_ASSETS.kitchens.architecturalCharcoal.url,
      imageAlt: MEDIA_ASSETS.kitchens.architecturalCharcoal.alt,
    },
    {
      id: 'featured-fitted-wardrobes',
      kicker: 'Bespoke Joinery',
      title: 'Fitted Wardrobes',
      summary:
        'Floor-to-ceiling hinged, sliding, and walk-in dressing rooms scribed into alcoves, lofts, and master suites.',
      ctaLabel: 'BOOK A HOME VISIT',
      href: '/contact/book-a-wardrobe-home-measure',
      imageUrl: MEDIA_ASSETS.wardrobes.europeanOakDressingRoom.url,
      imageAlt: MEDIA_ASSETS.wardrobes.europeanOakDressingRoom.alt,
    },
    {
      id: 'featured-english-kitchens',
      kicker: 'In-Frame Heritage',
      title: 'English Kitchens',
      summary:
        'Hand-painted British Shaker cabinetry crafted with solid timber frames, dovetail drawers, and natural stone.',
      ctaLabel: 'SPEAK TO AN EXPERT',
      href: '/contact',
      imageUrl: MEDIA_ASSETS.kitchens.classicCashmereShaker.url,
      imageAlt: MEDIA_ASSETS.kitchens.classicCashmereShaker.alt,
    },
    {
      id: 'featured-interior-designs',
      kicker: 'Holistic Living',
      title: 'Interior Designs',
      summary:
        'Whole-room spatial planning, European engineered wood flooring, media walls, and coordinated stone surfaces.',
      ctaLabel: 'READ MORE',
      href: '/about',
      imageUrl: MEDIA_ASSETS.showroom.studioSampleTable.url,
      imageAlt: MEDIA_ASSETS.showroom.studioSampleTable.alt,
    },
  ],
  kitchenFeaturesReels: {
    kicker: 'DESIGNED FOR MODERN LIVING',
    title: 'Kitchen Features that Transform Homes',
    description:
      'From pocket-door breakfast pantries and whisper-quiet downdraft induction islands to recessed 2700K architectural lighting and concealed waste-sorting systems—every internal mechanism is chosen to simplify daily life without visual clutter.',
    highlights: [
      'Concealed Pocket-Door Coffee & Appliance Stations',
      'Integrated 2700K Warm Architectural LED Profiles',
      'Soft-Close Internal Pull-Out Larders & Corner Solutions',
    ],
    ctaLabel: 'WATCH REELS',
    ctaHref: '/inspirations/kitchens-videos',
    reelPreview: {
      badge: 'STUDIO REEL · 01:45',
      title: 'Inside Our Bespoke Handleless & Shaker Joinery Details',
      duration: '01:45',
      imageUrl: MEDIA_ASSETS.kitchens.heroCalacattaWalnut.url,
      imageAlt: MEDIA_ASSETS.kitchens.heroCalacattaWalnut.alt,
      href: '/inspirations/kitchens-videos',
    },
  },
  germanKitchenGallery: {
    kicker: 'GERMAN PRECISION & CRAFTSMANSHIP',
    title: 'Exquisite German Kitchen Designs',
    subtitle:
      'Explore six architectural installations showcasing matte anti-fingerprint lacquers, fluted timber islands, and precision German engineering tailored for UK homes.',
    ctaLabel: 'EXPLORE KITCHEN RANGES',
    ctaHref: '/kitchen-collections',
    images: [
      {
        id: 'german-gallery-1',
        title: 'Charcoal Handleless & Smoked Oak',
        subtitle: 'True handleless tall towers with veined marble splashback',
        imageUrl: MEDIA_ASSETS.kitchens.architecturalCharcoal.url,
        imageAlt: MEDIA_ASSETS.kitchens.architecturalCharcoal.alt,
        href: '/kitchen-collections',
      },
      {
        id: 'german-gallery-2',
        title: 'Fluted Walnut & Waterfall Calacatta',
        subtitle: 'Architectural island joinery with brushed brass accents',
        imageUrl: MEDIA_ASSETS.kitchens.heroCalacattaWalnut.url,
        imageAlt: MEDIA_ASSETS.kitchens.heroCalacattaWalnut.alt,
        href: '/kitchens',
      },
      {
        id: 'german-gallery-3',
        title: 'Cashmere In-Frame Shaker',
        subtitle: 'Honed quartzite surfaces with bespoke canopy mantel',
        imageUrl: MEDIA_ASSETS.kitchens.classicCashmereShaker.url,
        imageAlt: MEDIA_ASSETS.kitchens.classicCashmereShaker.alt,
        href: '/kitchen-collections',
      },
      {
        id: 'german-gallery-4',
        title: 'Walton Street Design Library',
        subtitle: 'Curated German lacquer, quartz & brushed metal samples',
        imageUrl: MEDIA_ASSETS.showroom.studioSampleTable.url,
        imageAlt: MEDIA_ASSETS.showroom.studioSampleTable.alt,
        href: '/contact/visit-showroom',
      },
      {
        id: 'german-gallery-5',
        title: 'Integrated European Oak & Lighting',
        subtitle: 'Bespoke tall joinery with 2700K architectural illumination',
        imageUrl: MEDIA_ASSETS.wardrobes.europeanOakDressingRoom.url,
        imageAlt: MEDIA_ASSETS.wardrobes.europeanOakDressingRoom.alt,
        href: '/fitted-wardrobes',
      },
      {
        id: 'german-gallery-6',
        title: 'Continuous Oak Plinth & Herringbone',
        subtitle: 'Precision European engineered wood uniting open-plan spaces',
        imageUrl: MEDIA_ASSETS.flooring.herringboneOakParquet.url,
        imageAlt: MEDIA_ASSETS.flooring.herringboneOakParquet.alt,
        href: '/flooring',
      },
    ],
  },
  kitchenRangesQuote: {
    kicker: 'TAILORED TO EVERY HOME & BUDGET',
    title: 'Discover diverse Kitchen Ranges',
    quoteStatement:
      'Great kitchen architecture balances tactile beauty, ergonomic flow, and transparent investment—never forcing a compromise between daily durability and timeless elegance.',
    description:
      'Whether you are commissioning a minimalist German handleless open-plan scheme or a traditional British Shaker kitchen, share your room dimensions for a clear, itemised design proposal.',
    ctaLabel: 'GET A QUICK QUOTE',
    ctaHref: '/contact/book-appointment',
    secondaryCtaLabel: 'VIEW KITCHEN PRICING',
    secondaryCtaHref: '/kitchens/kitchen-pricing',
  },
  meticulousDetails: {
    kicker: 'THE DIFFERENCE IS IN THE JOINERY',
    title: 'Meticulous Attention to Details',
    description:
      'Every shadow gap, waterfall stone mitre, dovetail drawer box, and brass handle alignment is refined at CAD stage and scribed cleanly on site. Our master installers treat irregular period walls and contemporary extensions with identical respect.',
    detailPoints: [
      'Laser-measured site surveys & 3D photorealistic renders',
      'Mitred stone islands & flush-mounted architectural lighting',
      'Solid oak drawer interiors & lifetime hinge guarantees',
    ],
    ctaLabel: 'VIEW OUR GALLERY',
    ctaHref: '/projects',
    primaryImageUrl: MEDIA_ASSETS.showroom.studioSampleTable.url,
    primaryImageAlt: MEDIA_ASSETS.showroom.studioSampleTable.alt,
    secondaryImageUrl: MEDIA_ASSETS.kitchens.architecturalCharcoal.url,
    secondaryImageAlt: MEDIA_ASSETS.kitchens.architecturalCharcoal.alt,
  },
  collectionsPreviewIntro: {
    kicker: 'Signature Ranges',
    title: 'Curated Kitchen Collections',
    subtitle:
      'Compare our foundational In-Frame Shaker, True Handleless, and Fluted Modern architectures—each tailored to your room proportions.',
    ctaLabel: 'View All Kitchen Collections',
    ctaHref: '/kitchen-collections',
  },
  featuredProjectsIntro: {
    kicker: 'Selected Commissions',
    title: 'Recent Residential Projects',
    subtitle:
      'Completed kitchens, dressing rooms, and architectural timber floors across London, Surrey, and the Home Counties.',
    ctaLabel: 'View Full Portfolio',
    ctaHref: '/projects',
  },
  testimonialsIntro: {
    kicker: 'OUR CLIENTS',
    title: "Here's what our satisfied clients are saying",
    subtitle:
      'Verified stories from homeowners across Harrow, Stanmore, Chelsea, and the Home Counties on our craft, communication, and finished spaces.',
    ctaLabel: 'READ ALL TESTIMONIALS',
    ctaHref: '/testimonials',
  },
  homeBlogIntro: {
    kicker: 'OUR BLOG',
    title: 'Follow the latest trends & tricks',
    subtitle:
      'Expert notes on German handleless systems, quartz vs. natural stone worktops, integrated wardrobe lighting, and European oak flooring.',
    readMoreLabel: 'READ MORE',
    viewAllLabel: 'VIEW ALL ARTICLES',
    viewAllHref: '/blog',
  },
  whyChooseUs: {
    kicker: 'WHY CHOOSE US',
    title: 'Why Discerning Homeowners Choose Kudos',
    subtitle:
      '24 years of architectural kitchen, fitted wardrobe, and flooring expertise delivered through a single accountable design studio.',
    features: [
      {
        id: 'feature-full-service',
        indexNumber: '01.',
        title: 'Full Service',
        description:
          'Complete concept-to-completion management covering spatial CAD design, stone templating, appliance integration, electricals, and master installation.',
      },
      {
        id: 'feature-wide-range',
        indexNumber: '02.',
        title: 'Wide Range',
        description:
          'Curated German handleless collections, British in-frame Shaker cabinetry, custom fitted wardrobes, and European engineered wood flooring under one roof.',
      },
      {
        id: 'feature-bespoke',
        indexNumber: '03.',
        title: 'Bespoke',
        description:
          'Every cabinet, alcove wardrobe, and island is made to measure to the exact millimetre—optimising awkward corners, loft pitches, and generous extensions alike.',
      },
      {
        id: 'feature-value',
        indexNumber: '04.',
        title: 'Value For Money',
        description:
          'Direct European factory partnerships and transparent itemised specifications ensure authentic luxury engineering across multiple budget tiers.',
      },
    ],
  },
  ctaBanner: {
    kicker: 'PRIVATE CONSULTATIONS · WALTON STREET & HOME VISITS',
    title: 'Quality German Kitchens',
    description:
      'Reserve a dedicated design consultation at our studio or arrange a home survey across London, Harrow, Stanmore, and the Home Counties.',
    primaryCtaLabel: 'RESERVE YOUR CONSULTATION NOW',
    primaryCtaHref: '/contact',
    secondaryCtaLabel: 'EXPLORE COMPLETED PROJECTS',
    secondaryCtaHref: '/projects',
    imageUrl: MEDIA_ASSETS.kitchens.architecturalCharcoal.url,
    imageAlt: MEDIA_ASSETS.kitchens.architecturalCharcoal.alt,
  },
};
