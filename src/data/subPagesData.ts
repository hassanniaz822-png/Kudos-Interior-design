import type { SubPageEntry, SubPageSection } from '@/types/content';
import { MEDIA_ASSETS } from '@/data/media';

const QUARTZ_STONES: NonNullable<SubPageEntry['quartzSamples']> = [
  {
    name: 'Galaxy White',
    priceGroup: 'PG 1',
    imageUrl:
      'https://kudosinteriordesigns.co.uk/wp-content/uploads/elementor/thumbs/Kudos-Stone-Galaxy-White-qsxu5fi2rvtjal5iqo0argo2a992ot625i7o2td41u.jpeg',
  },
  {
    name: 'Galaxy Black',
    priceGroup: 'PG 1',
    imageUrl:
      'https://kudosinteriordesigns.co.uk/wp-content/uploads/elementor/thumbs/Quartz-Stone-Galaxy-Black-quc5b5gfaw272c0khgwgp1agaq9o8phb827sja4eyq.jpeg',
  },
  {
    name: 'Galaxy Grey',
    priceGroup: 'PG 1',
    imageUrl:
      'https://kudosinteriordesigns.co.uk/wp-content/uploads/elementor/thumbs/Quartz-Stone-Galaxy-Grey-quc5cz94lak9n1czt9ccjkopvp9d7iqit3vs4neuv6.jpeg',
  },
  {
    name: 'Snow White',
    priceGroup: 'PG 1',
    imageUrl:
      'https://kudosinteriordesigns.co.uk/wp-content/uploads/elementor/thumbs/Quartz-Worktop-Stone-Snow-White-que0fvc0xad7hnlhjlxwyoo3q0khpaoqhpj3dktv42.jpeg',
  },
  {
    name: 'Super White',
    priceGroup: 'PG 1',
    imageUrl:
      'https://kudosinteriordesigns.co.uk/wp-content/uploads/elementor/thumbs/Quartz-Worktop-Stone-Super-White-que0ii9q3jz629rl58z8gipnpxkkaq5mirf4uix3nm.jpeg',
  },
  {
    name: 'Mystery Grey',
    priceGroup: 'PG 1',
    imageUrl:
      'https://kudosinteriordesigns.co.uk/wp-content/uploads/elementor/thumbs/Quartz-Worktop-Stone-Mystery-Grey-Stone-Quartz-que0qd758oqh4wcm959xt1beiwu1nmctxnsaat9lmq.jpeg',
  },
  {
    name: 'Bianca Carrara',
    priceGroup: 'PG 2',
    imageUrl:
      'https://kudosinteriordesigns.co.uk/wp-content/uploads/elementor/thumbs/Quartz-Worktop-Stone-Bianco-Carrara-qudvw4u4f8832zfknc0h4i4iiplpvdnznah6vdlozm.jpeg',
  },
  {
    name: 'Carrara Crystal',
    priceGroup: 'PG 2',
    imageUrl:
      'https://kudosinteriordesigns.co.uk/wp-content/uploads/elementor/thumbs/Quartz-Worktop-Cararra-Crystal-qudvzi3awuu2oojfzafck5iz5f02gc1d3ymts2lwoy.jpeg',
  },
  {
    name: 'Statuario Oro',
    priceGroup: 'PG 2',
    imageUrl:
      'https://kudosinteriordesigns.co.uk/wp-content/uploads/elementor/thumbs/Quartz-Worktop-Stone-Statuario-Oro-que0uinhfcf2ewbj0fvmbhloz6denhu5i7ihlt405e.jpg',
  },
  {
    name: 'Leeds Grey',
    priceGroup: 'PG 2',
    imageUrl:
      'https://kudosinteriordesigns.co.uk/wp-content/uploads/elementor/thumbs/Quartz-Worktop-Leeds-Grey-Quartz-Slab-que0z5yr7us3thkhvg77nbdqprgqpmadh7mx127xdu.jpg',
  },
  {
    name: 'Mystery',
    priceGroup: 'PG 3',
    imageUrl:
      'https://kudosinteriordesigns.co.uk/wp-content/uploads/elementor/thumbs/Quartz-Worktop-MYSTERY-Quartz-Stone-Wholesale-que14grzr81babvbx8oh7h8bazc946bvvg2hg8d0aq.jpg',
  },
  {
    name: 'Mystery Gold',
    priceGroup: 'PG 3',
    imageUrl:
      'https://kudosinteriordesigns.co.uk/wp-content/uploads/elementor/thumbs/Quartz-Worktop-Mystery-GOLD-Quartz-Stone-Wholesale-que18ze2lk7x2vb4joyxou722n2r3t9g5sxhh3nwea.jpg',
  },
  {
    name: 'Calacatta Moderna',
    priceGroup: 'PG 3',
    imageUrl:
      'https://kudosinteriordesigns.co.uk/wp-content/uploads/elementor/thumbs/Quartz-Worktop-Calacatta-Moderna-que1f4a57mmav8e9pug9gsgdo6u0comdc68l94kds2.jpg',
  },
  {
    name: 'Cancun',
    priceGroup: 'PG 3',
    imageUrl:
      'https://kudosinteriordesigns.co.uk/wp-content/uploads/elementor/thumbs/Quartz-Worktop-Cancun-Quartz-Slabs-que1fqu9rnh6lvhi247b4mrfxfqthf3xf9w8rrmxmq.jpg',
  },
  {
    name: 'Montclair',
    priceGroup: 'PG 3',
    imageUrl:
      'https://kudosinteriordesigns.co.uk/wp-content/uploads/elementor/thumbs/Quartz-Worktop-MONTCLAIR-Quartz-Wholesale-que1rc6m23chsqnad4lnvpg3oilsf14r0njtumg4w2.jpg',
  },
  {
    name: 'Valetta',
    priceGroup: 'PG 4',
    imageUrl:
      'https://kudosinteriordesigns.co.uk/wp-content/uploads/elementor/thumbs/Quartz-Worktop-VALETTA-Quartz-Wholesale-que1sa0sw4mtepa4vj88dgwp2dz044v35b1b4l1yo2.jpg',
  },
  {
    name: 'Samana',
    priceGroup: 'PG 4',
    imageUrl:
      'https://kudosinteriordesigns.co.uk/wp-content/uploads/elementor/thumbs/Quartz-Worktop-SAMANA-Quartz-Slabs-Wholesale-que24wyorxxlhyxb2zvnwa3skvonln167usbeibf0i.jpg',
  },
  {
    name: 'Monsanto',
    priceGroup: 'PG 4',
    imageUrl:
      'https://kudosinteriordesigns.co.uk/wp-content/uploads/elementor/thumbs/Quartz-Worktop-MONSANTO-Quartz-Stone-Wholesale-que28vu5mrd6ip5rwpmyfa1uvg4g3msdfhy4ckfkqq.jpg',
  },
  {
    name: 'Luna Grey L',
    priceGroup: 'PG 4',
    imageUrl:
      'https://kudosinteriordesigns.co.uk/wp-content/uploads/elementor/thumbs/Quartz-Worktop-LUNA-GREY-LEATHER-Quartz-Stone-Wholesale-que2w1l00t2iktipo811cxnps7z0r5qaa4lt103dfm.jpg',
  },
  {
    name: 'Luna Grey P',
    priceGroup: 'PG 4',
    imageUrl:
      'https://kudosinteriordesigns.co.uk/wp-content/uploads/elementor/thumbs/Quartz-Worktop-LUNA-GREY-POLISHED-Quartz-Slabs-Wholesale-que2wupzwo6ekqcdy2mh08b075zedrxyq4tuwkw62q.jpg',
  },
  {
    name: 'Fantazia',
    priceGroup: 'PG 4',
    imageUrl:
      'https://kudosinteriordesigns.co.uk/wp-content/uploads/elementor/thumbs/Quartz-Worktop-FANTAZIA-Quartz-Stone-Wholesale-que34zzn4zbv72iedle2m6atjdtx3ca7ugdcmwtc5e.jpg',
  },
  {
    name: 'Calacatta Pearl',
    priceGroup: 'PG 5',
    imageUrl:
      'https://kudosinteriordesigns.co.uk/wp-content/uploads/elementor/thumbs/Quartz-Worktop-CALACATTA-PEARLA-Quartz-Slabs-Wholesale-que35r8yn6d6jresyf694hf6rk3kakafm7afjxox4y.jpg',
  },
  {
    name: 'Frozen',
    priceGroup: 'PG 5',
    imageUrl:
      'https://kudosinteriordesigns.co.uk/wp-content/uploads/elementor/thumbs/Quartz-Worktop-FROZEN-Quartz-Stone-Wholesale-que3bu9cvkozowkofjubrg5l6c4341fw4bakdeo6v6.jpg',
  },
  {
    name: 'Eclipse L',
    priceGroup: 'PG 5',
    imageUrl:
      'https://kudosinteriordesigns.co.uk/wp-content/uploads/elementor/thumbs/Quartz-Worktop-ECLIPSE-LEATHER-Quartz-Slabs-Wholesale-que3coc6y9u60fczjwudz8kc6nztycrawg63q9flc2.jpg',
  },
  {
    name: 'Eclipse P',
    priceGroup: 'PG 5',
    imageUrl:
      'https://kudosinteriordesigns.co.uk/wp-content/uploads/elementor/thumbs/Quartz-Worktop-ECLIPSE-POLISHED-Quartz-Wholesale-que3dn47z55rxzygwtvl1hse5x8ev5ldd8b2hi00xu.jpg',
  },
  {
    name: 'Spider Gold',
    priceGroup: 'PG 5',
    imageUrl:
      'https://kudosinteriordesigns.co.uk/wp-content/uploads/elementor/thumbs/Spider-Gold-HS344-Quartz-Stone-Wholesale-que3i8jtdzg8pda62tdx8c1ipql0hvu4nz4iy76qiq.jpg',
  },
  {
    name: 'Imperial',
    priceGroup: 'PG 5',
    imageUrl:
      'https://kudosinteriordesigns.co.uk/wp-content/uploads/elementor/thumbs/HS346-IMPERIAL-Quartz-Stone-que3kcoqrkcgts7kq8apcatuty5qtd8dyfyutm1uiq.jpg',
  },
  {
    name: 'Kashmir White',
    priceGroup: 'PG 5',
    imageUrl:
      'https://kudosinteriordesigns.co.uk/wp-content/uploads/elementor/thumbs/HS347-KASHMIR-WHITE-Quartz-Stone-que3kqsbm2vrnxn3fwe3vp9rqq890tsd0dr50rgxxe.jpg',
  },
  {
    name: 'Kavala Brown',
    priceGroup: 'PG 5',
    imageUrl:
      'https://kudosinteriordesigns.co.uk/wp-content/uploads/elementor/thumbs/HS348-KAVALA-BROWN-Quartz-Stone-que3lh3sxfvsp0kv67rntimodimj0coug00qgidx36.jpg',
  },
  {
    name: 'Equinox',
    priceGroup: 'PG 5',
    imageUrl:
      'https://kudosinteriordesigns.co.uk/wp-content/uploads/elementor/thumbs/EQUINOX-HS351-Quartz-Stone-que4m11uphx873hdq0lcsak00ygeclt24xcibw6r42.jpg',
  },
];

export const subPagesData: SubPageEntry[] = [
  // ========================
  // KITCHENS SUB-PAGES
  // ========================
  {
    section: 'kitchens',
    slug: 'customer-stories',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Kitchens', href: '/kitchens' },
      { label: 'Customer Stories' },
    ],
    eyebrow: 'Kitchens · Real Stories',
    title: 'Customer Kitchen Stories',
    subtitle:
      'Real German and contemporary kitchen transformations designed for families across Pinner, Northwood, Ruislip, Harrow, and Greater London.',
    heroImageUrl: MEDIA_ASSETS.hero.slide1HeartOfHome.url,
    heroImageAlt: MEDIA_ASSETS.hero.slide1HeartOfHome.alt,
    overviewKicker: 'Client Case Studies',
    overviewTitle: 'Completed Homeowner Transformations',
    overviewParagraphs: [
      'Explore how Kudos Interior Designs works alongside homeowners from initial showroom brief to final installation—delivering bespoke German matte handleless kitchens, Shaker transformations, and ergonomic family spaces.',
      'Each customer story below showcases a completed residential project crafted around our clients’ lifestyle, cooking habits, and home architecture.',
    ],
    highlightsTitle: 'Featured Client Highlights',
    highlights: [
      'Real homeowner projects across Pinner, Ruislip, Northwood & Harrow',
      'German matte handleless, modern contrast, and Shaker style finishes',
      'Dedicated aftercare from our North Harrow showroom team',
    ],
    galleryImageUrl: MEDIA_ASSETS.kitchens.manishPinner.url,
    galleryImageAlt: MEDIA_ASSETS.kitchens.manishPinner.alt,
    ctaLabel: 'Book Appointment',
    ctaHref: '/contact/book-appointment',
    secondaryCtaLabel: 'Read Client Testimonials',
    secondaryCtaHref: '/testimonials',
    relatedCategory: 'Kitchens',
    relatedSectionKicker: 'Featured Commissions',
    relatedSectionTitle: 'Recent Kitchen Projects',
    customerStoriesKicker: 'Real Client Transformations',
    customerStoriesTitle: 'Homeowner Kitchen Stories',
    customerStoriesCtaLabel: 'Book Similar Design →',
    customerStoriesList: [
      {
        title: "Tehseen's Matte Finish Kitchen",
        tag: 'German Matte Finish',
        imageUrl:
          'https://kudosinteriordesigns.co.uk/wp-content/uploads/2026/02/Tehseens-Kitchen-850x520.png',
      },
      {
        title: "Kim's Contemporary German Kitchen Case Study",
        tag: 'Contemporary German',
        imageUrl:
          'https://kudosinteriordesigns.co.uk/wp-content/uploads/2026/02/Kims-Kitchen-850x520.png',
      },
      {
        title: "Hiten's Precision German Kitchen",
        tag: 'Precision German',
        imageUrl:
          'https://kudosinteriordesigns.co.uk/wp-content/uploads/2026/02/Hitens-Kitchen-850x520.png',
      },
      {
        title: "Cathy's Modern German Kitchen",
        tag: 'Modern German',
        imageUrl:
          'https://kudosinteriordesigns.co.uk/wp-content/uploads/2026/02/Cathys-Kitchen-850x520.png',
      },
      {
        title: "Raj's Kitchen Story | Modern Luxury Kitchen Design",
        tag: 'Modern Luxury',
        imageUrl:
          'https://kudosinteriordesigns.co.uk/wp-content/uploads/2026/02/Rajs-Kitchen-850x520.png',
      },
      {
        title: "Paul's Contemporary Transformation",
        tag: 'Contemporary Kitchen',
        imageUrl:
          'https://kudosinteriordesigns.co.uk/wp-content/uploads/2026/02/Paul-kitchen-2-850x448.jpeg',
      },
      {
        title: "Zahra's Experience with Kudos Interior Designs",
        tag: 'Client Story',
        imageUrl:
          'https://kudosinteriordesigns.co.uk/wp-content/uploads/2026/01/Zahras-Kitchen-850x520.png',
      },
      {
        title: "Built on Experience: Sam's Kitchen Story",
        tag: 'Bespoke Kitchen',
        imageUrl:
          'https://kudosinteriordesigns.co.uk/wp-content/uploads/2026/01/SAM-CX-850x520.png',
      },
      {
        title: 'A Contemporary Kitchen Story — Amit from Northwood',
        tag: 'Northwood, London',
        imageUrl:
          'https://kudosinteriordesigns.co.uk/wp-content/uploads/2025/12/German-Kitchen-in-Ruislip-Londno-by-Kudos-850x520.png',
      },
      {
        title: "Sonia Shah's Handle-less Kitchen Transformation in Pinner",
        tag: 'Pinner, Harrow',
        imageUrl:
          'https://kudosinteriordesigns.co.uk/wp-content/uploads/2025/12/Sonia-Shah-Kitchen-in-Pinner-Harrow-768x520.jpg',
      },
    ],
  },
  {
    section: 'kitchens',
    slug: 'kitchen-pricing',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Kitchens', href: '/kitchens' },
      { label: 'Kitchen Pricing' },
    ],
    eyebrow: 'Kitchens · Discover a Variety of Product Ranges',
    title: 'Kitchen Pricing Guide',
    subtitle:
      'Transparent German Kitchen furniture options tailored to compact new-build layouts, medium family spaces, and large island kitchens.',
    heroImageUrl: MEDIA_ASSETS.hero.slide5AllBudgets.url,
    heroImageAlt: MEDIA_ASSETS.hero.slide5AllBudgets.alt,
    overviewKicker: 'Kitchen Excellence Across All Budgets',
    overviewTitle: 'Discover a Variety of Product Ranges',
    overviewParagraphs: [
      'Explore flexible German kitchen furniture packages crafted to find the perfect fit for your room dimensions and budget.',
      'As shared by Harrow client N Kola (“Best Quality Kitchen — I’d highly suggest Kudos to anyone”) and Pinner client Wasif NSouli (“from purchase to installation and to after installation service”), transparent guidance sits at the heart of every project.',
    ],
    highlightsTitle: 'Included Across Our Pricing Tiers',
    highlights: [
      'Quality German Kitchen furniture with Sink & Tap included',
      'Fingerprint-free matte finish options and Kitchen Island packages',
      'Coordinated home delivery from our North Harrow showroom',
      'Free initial design consultation and quote',
    ],
    galleryImageUrl: MEDIA_ASSETS.kitchens.discoverRanges.url,
    galleryImageAlt: MEDIA_ASSETS.kitchens.discoverRanges.alt,
    ctaLabel: 'Book now',
    ctaHref: '/contact/book-appointment',
    secondaryCtaLabel: 'Compare Kitchen Ranges',
    secondaryCtaHref: '/kitchen-collections',
    pricingSectionKicker: 'Kitchen Investment Tiers',
    pricingSectionTitle: 'Discover a Variety of Product Ranges',
    pricingTiers: [
      {
        name: 'Small Kitchens',
        price: '£4k–6k',
        features: [
          'Quality German Kitchen',
          'Popular in New Home owners',
          'Sink & Tap included',
          'Home delivery',
        ],
        ctaLabel: 'Book now',
        ctaHref: '/contact/book-appointment',
      },
      {
        name: 'Medium Size Kitchen',
        price: '£6k–10k',
        features: [
          'Quality Kitchen Furniture',
          'Sink & Tap included',
          'Fingerprints Free Matt Finish',
          'Home Delivery',
        ],
        ctaLabel: 'Book now',
        ctaHref: '/contact/book-appointment',
      },
      {
        name: 'Large Size Kitchen',
        price: '£15k+',
        features: [
          'Quality Kitchen Furniture',
          'Sink & Tap included',
          'Kitchen Island included',
          'Home Delivery',
        ],
        ctaLabel: 'Book now',
        ctaHref: '/contact/book-appointment',
      },
    ],
  },
  {
    section: 'kitchens',
    slug: 'utility-rooms',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Kitchens', href: '/kitchens' },
      { label: 'Utility Rooms' },
    ],
    eyebrow: 'Kitchens · Ancillary Spaces',
    title: 'Utility Rooms',
    subtitle:
      'A stylish utility room transformation by Kudos Interior Designs — practical laundry cabinetry, durable surfaces, and coordinated storage.',
    heroImageUrl: MEDIA_ASSETS.kitchens.utilityRoom.url,
    heroImageAlt: MEDIA_ASSETS.kitchens.utilityRoom.alt,
    overviewKicker: 'Practical Utility Architecture',
    overviewTitle: 'A Stylish Utility Room Transformation by Kudos Interior Designs',
    overviewParagraphs: [
      'A thoughtfully planned utility room keeps household laundry, cleaning storage, and tall utility cupboards organised cleanly away from your main kitchen entertaining zone.',
      'We coordinate cabinetry doors, worktops, and sink pairings directly with your kitchen finish so adjoining rooms maintain complete visual continuity.',
    ],
    highlightsTitle: 'Utility Room Features',
    highlights: [
      'Stacked or side-by-side laundry appliance housing',
      'Full-height broom, ironing, and household utility cupboards',
      'Hard-wearing quartz worktops and deep utility sinks',
    ],
    galleryImageUrl: MEDIA_ASSETS.kitchens.utilityRoom.url,
    galleryImageAlt: MEDIA_ASSETS.kitchens.utilityRoom.alt,
    ctaLabel: 'Book Appointment',
    ctaHref: '/contact/book-appointment',
    secondaryCtaLabel: 'Explore Kitchen Ranges',
    secondaryCtaHref: '/kitchen-collections',
  },
  {
    section: 'kitchens',
    slug: 'spice-kitchen',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Kitchens', href: '/kitchens' },
      { label: 'Spice Kitchen' },
    ],
    eyebrow: 'Kitchens · Dedicated Cooking Zones',
    title: 'Spice Kitchens',
    subtitle:
      'Completed Spice Kitchens in Mill-Hill, Hatch-End, and Harrow — engineered for daily high-heat cooking while keeping open-plan living areas fresh.',
    heroImageUrl: MEDIA_ASSETS.kitchens.hatchEndSpice.url,
    heroImageAlt: MEDIA_ASSETS.kitchens.hatchEndSpice.alt,
    overviewKicker: 'Completed Spice Kitchen Commissions',
    overviewTitle: 'Functional Secondary Kitchens Built for Heavy Cooking',
    overviewParagraphs: [
      'From our Sleek Modern Spice Kitchen in Mill-Hill to bespoke installations in Hatch-End and Harrow, Kudos designs dedicated spice kitchens that combine easy-clean finishes with powerful extraction.',
      'Deep pan drawers, tall dry-store pull-outs, and resilient quartz worktops ensure fast preparation and effortless maintenance.',
    ],
    highlightsTitle: 'Spice Kitchen Projects & Highlights',
    highlights: [
      'Sleek Modern Spice Kitchen in Mill-Hill',
      'A Journey to the Perfect Spice Kitchen in Hatch-End',
      'Magnificent Spice Kitchen by Kudos Interior Designs in Harrow',
    ],
    galleryImageUrl: MEDIA_ASSETS.kitchens.millHillSpice.url,
    galleryImageAlt: MEDIA_ASSETS.kitchens.millHillSpice.alt,
    ctaLabel: 'Book Appointment',
    ctaHref: '/contact/book-appointment',
    secondaryCtaLabel: 'View Kitchen Ranges',
    secondaryCtaHref: '/kitchen-collections',
    relatedCategory: 'Kitchens',
    relatedSectionKicker: 'Spice Kitchen Gallery',
    relatedSectionTitle: 'Completed Spice & Main Kitchens',
  },
  {
    section: 'kitchens',
    slug: 'quartz-worktop',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Kitchens', href: '/kitchens' },
      { label: 'Quartz Worktop' },
    ],
    eyebrow: 'Kitchens · Quartz Surfaces PG 1 – PG 5',
    title: 'Quartz Worktop Collection',
    subtitle:
      'Explore 30 signature Kudos Quartz worktop finishes across Price Groups 1 to 5 — from pure snow whites and sparkling blacks to veined Calacatta and Mystery Gold.',
    heroImageUrl: MEDIA_ASSETS.kitchens.harrowGerman.url,
    heroImageAlt: MEDIA_ASSETS.kitchens.harrowGerman.alt,
    overviewKicker: '30 Curated Quartz Stones',
    overviewTitle: 'Durable, Non-Porous Worktops Styled Around Your Cabinetry',
    overviewParagraphs: [
      'Our Quartz Worktop collection spans five clear Price Groups (PG 1 to PG 5), making it easy to match classic speckles, subtle Carrara veining, or dramatic gold and dark mineral patterns to your kitchen budget.',
      'Inspect every physical quartz slab sample in person at our North Harrow showroom on 59 Station Road.',
    ],
    highlightsTitle: 'Quartz Worktop Highlights',
    highlights: [
      '30 curated colours structured across PG 1, PG 2, PG 3, PG 4, and PG 5',
      'Non-porous, stain-resistant surfaces ideal for modern and spice kitchens',
      'Precision templating, undermount sink cutouts, and waterfall island edges',
    ],
    galleryImageUrl: MEDIA_ASSETS.showroom.harrowShowroomMain.url,
    galleryImageAlt: MEDIA_ASSETS.showroom.harrowShowroomMain.alt,
    ctaLabel: 'Visit Harrow Showroom',
    ctaHref: '/contact/visit-showroom',
    secondaryCtaLabel: 'View Kitchen Pricing',
    secondaryCtaHref: '/kitchens/kitchen-pricing',
    quartzSectionKicker: 'Kudos Stone Collection',
    quartzSectionTitle: '30 Signature Quartz Worktop Colours (PG 1 – PG 5)',
    quartzSectionSubtitle:
      'Grouped across Price Groups PG 1 through PG 5 — visit our North Harrow showroom to inspect full stone slabs.',
    quartzAllLabel: 'All Colours',
    quartzSamples: QUARTZ_STONES,
  },
  {
    section: 'kitchens',
    slug: 'contract-kitchen',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Kitchens', href: '/kitchens' },
      { label: 'Contract Kitchen' },
    ],
    eyebrow: 'Kitchens · Contract Kitchens',
    title: 'Contract Kitchens',
    subtitle:
      'Tailored Contract Kitchen Solutions by Kudos Interior Designs for residential apartments, commercial properties, and bespoke housing projects.',
    heroImageUrl: MEDIA_ASSETS.kitchens.contractKitchenHero.url,
    heroImageAlt: MEDIA_ASSETS.kitchens.contractKitchenHero.alt,
    overviewKicker: 'Contract Division',
    overviewTitle: 'Comprehensive Design and Installation Services',
    overviewParagraphs: [
      'At Kudos Interior Designs, we specialize in delivering high-quality contract kitchen solutions that meet the specific needs of our clients.',
      'Whether you’re developing residential apartments, commercial properties, or bespoke housing projects, our expert team provides innovative and functional kitchen designs with exceptional quality and transparent pricing from our Harrow showroom.',
    ],
    highlightsTitle: 'Contract Kitchen Capabilities',
    highlights: [
      'Quality German brands tailored for multi-plot developments',
      'Comprehensive design, specification, and coordinated installation',
      'Exceptional quality and transparent trade pricing from North Harrow',
    ],
    galleryImageUrl: MEDIA_ASSETS.showroom.harrowShowroomMain.url,
    galleryImageAlt: MEDIA_ASSETS.showroom.harrowShowroomMain.alt,
    ctaLabel: 'Book Consultation',
    ctaHref: '/contact/book-appointment',
    secondaryCtaLabel: 'Explore Kitchen Ranges',
    secondaryCtaHref: '/kitchen-collections',
  },

  // ========================
  // FITTED WARDROBES SUB-PAGES
  // ========================
  {
    section: 'fitted-wardrobes',
    slug: 'living-rooms-storage',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Fitted Wardrobes', href: '/fitted-wardrobes' },
      { label: 'Living Rooms Storage' },
    ],
    eyebrow: 'Bespoke German & British Storage',
    title: 'Living Rooms in London',
    subtitle:
      'High-quality living room storage, media walls, and alcoves & bookcases built with durable materials and meticulous attention to detail.',
    heroImageUrl: MEDIA_ASSETS.wardrobes.livingRoomStorage.url,
    heroImageAlt: MEDIA_ASSETS.wardrobes.livingRoomStorage.alt,
    overviewKicker: 'Over 40 Years of Craftsmanship & Trusted Service',
    overviewTitle: 'Living Room, Media Walls & Alcoves & Bookcases',
    overviewParagraphs: [
      'As one of the UK’s trusted names in fitted furniture, we specialise in creating high-quality living rooms in London designed with durable materials and meticulous attention to detail.',
      'From modern layouts to warm, elegant alcove bookcases and integrated living room media units, every piece is crafted to make every inch count.',
    ],
    highlightsTitle: 'Living Room Storage Solutions',
    highlights: [
      'Bespoke Living Room sideboards and floor-to-ceiling units',
      'Integrated Media Walls & bespoke cabinetry',
      'Made-to-measure Alcoves & Bookcases',
    ],
    galleryImageUrl: MEDIA_ASSETS.wardrobes.alcovesBookcases.url,
    galleryImageAlt: MEDIA_ASSETS.wardrobes.alcovesBookcases.alt,
    ctaLabel: 'Book a Home Measure',
    ctaHref: '/contact/book-a-wardrobe-home-measure',
    secondaryCtaLabel: 'Explore Fitted Wardrobes',
    secondaryCtaHref: '/fitted-wardrobes',
    relatedCategory: 'Fitted Wardrobes',
    relatedSectionKicker: 'Our Project',
    relatedSectionTitle: 'Exquisite Wardrobe & Joinery Designs',
  },
  {
    section: 'fitted-wardrobes',
    slug: 'media-walls',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Fitted Wardrobes', href: '/fitted-wardrobes' },
      { label: 'Media Walls' },
    ],
    eyebrow: 'Fitted Furniture · Living Spaces',
    title: 'Media Walls',
    subtitle:
      'Bespoke architectural media walls integrating displays, storage cupboards, and clean concealed cable runs.',
    heroImageUrl: MEDIA_ASSETS.wardrobes.alcovesBookcases.url,
    heroImageAlt: MEDIA_ASSETS.wardrobes.alcovesBookcases.alt,
    overviewKicker: 'Made-to-Measure Living Room Joinery',
    overviewTitle: 'Custom Media Walls & Integrated Storage',
    overviewParagraphs: [
      'Transform your lounge or family living space with a bespoke media wall tailored to your television size, display shelving, and concealed storage cupboards.',
      'Designed and built by our Harrow joinery specialists using our wide selection of matte, wood-effect, and contemporary finishes.',
    ],
    highlightsTitle: 'Media Wall Highlights',
    highlights: [
      'Flush screen recesses with tidy concealed wiring',
      'Integrated flanking bookcases and soft-close lower cupboards',
      'Floor-to-ceiling precision fitting by Kudos installers',
    ],
    galleryImageUrl: MEDIA_ASSETS.wardrobes.livingRoomStorage.url,
    galleryImageAlt: MEDIA_ASSETS.wardrobes.livingRoomStorage.alt,
    ctaLabel: 'Book a Home Measure',
    ctaHref: '/contact/book-a-wardrobe-home-measure',
    secondaryCtaLabel: 'Living Rooms Storage',
    secondaryCtaHref: '/fitted-wardrobes/living-rooms-storage',
  },
  {
    section: 'fitted-wardrobes',
    slug: 'awkward-spaces',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Fitted Wardrobes', href: '/fitted-wardrobes' },
      { label: 'Awkward Spaces' },
    ],
    eyebrow: 'Creative Wardrobe Solutions · Awkward Spaces',
    title: 'Wardrobes for Awkward Spaces in London',
    subtitle:
      'Transform sloped ceilings, alcoves, lofts, bay windows, and under-stairs nooks into smart, seamless storage.',
    heroImageUrl: MEDIA_ASSETS.wardrobes.bayWindowAwkward.url,
    heroImageAlt: MEDIA_ASSETS.wardrobes.bayWindowAwkward.alt,
    overviewKicker: 'Why This Matters',
    overviewTitle: 'Clever Space-Planning for Alcoves, Under Stairs, Bay Windows & Lofts',
    overviewParagraphs: [
      'Awkward spaces like alcoves, stair voids, and bay windows often become cluttered or wasted because standard furniture doesn’t fit. A bespoke wardrobe transforms these awkward spaces by using every inch efficiently, adding both style and smart storage.',
      'From alcoves and under-stairs cabinetry to bay window seating and loft storage, every unit is tailored to your space with German hinges (10 years guarantee) and solid backs.',
    ],
    highlightsTitle: 'Awkward Space Solutions',
    highlights: [
      'Alcoves: full-height cabinetry scribed seamlessly beside chimney breasts',
      'Under Stairs: pull-out storage compartments and clean concealed doors',
      'Bay Window: custom window benches paired with flanking storage',
      'Loft Storage: angled fitted doors engineered for sloped ceilings',
    ],
    galleryImageUrl: MEDIA_ASSETS.wardrobes.hingedEastcote.url,
    galleryImageAlt: MEDIA_ASSETS.wardrobes.hingedEastcote.alt,
    ctaLabel: 'Book a Home Measure',
    ctaHref: '/contact/book-a-wardrobe-home-measure',
    secondaryCtaLabel: 'Explore Fitted Wardrobes',
    secondaryCtaHref: '/fitted-wardrobes',
  },
  {
    section: 'fitted-wardrobes',
    slug: 'loft-storage-solutions',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Fitted Wardrobes', href: '/fitted-wardrobes' },
      { label: 'Loft Storage Solutions' },
    ],
    eyebrow: 'Creative Wardrobe Solutions · Loft Storage',
    title: 'Loft Storage Solution in London',
    subtitle:
      'From practical under-eaves setups to bespoke angled loft wardrobes across Wooden Effect and Mirror Door finishes.',
    heroImageUrl: MEDIA_ASSETS.wardrobes.loftWardrobeLondon.url,
    heroImageAlt: MEDIA_ASSETS.wardrobes.loftWardrobeLondon.alt,
    overviewKicker: 'Smart Loft Organisation',
    overviewTitle: 'Creative Loft Wardrobes & Under-Eaves Storage',
    overviewParagraphs: [
      'Explore a wide spectrum of loft storage solutions spanning a variety of styles, colour palettes, materials, configurations, and budgets—from practical setups to premium bespoke loft storage installations.',
      'Available in wooden effect, matte lacquers, and light-reflecting mirror doors so low eaves feel airy, bright, and completely clutter-free.',
    ],
    highlightsTitle: 'Loft Storage Options',
    highlights: [
      'Custom angled wardrobe doors cut to exact loft roof pitch',
      'Wooden Effect and Mirror Door finishes to suit every loft bedroom',
      '50+ internal layout options including metal drawers and hanging rails',
    ],
    galleryImageUrl: MEDIA_ASSETS.wardrobes.loftStoragePng.url,
    galleryImageAlt: MEDIA_ASSETS.wardrobes.loftStoragePng.alt,
    ctaLabel: 'Book a Loft Measure',
    ctaHref: '/contact/book-a-wardrobe-home-measure',
    secondaryCtaLabel: 'Explore Fitted Wardrobes',
    secondaryCtaHref: '/fitted-wardrobes',
  },
  {
    section: 'fitted-wardrobes',
    slug: 'sliding-door-wardrobes',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Fitted Wardrobes', href: '/fitted-wardrobes' },
      { label: 'Sliding Door Wardrobes' },
    ],
    eyebrow: 'Creative Wardrobe Solutions · Sliding Doors',
    title: 'Sliding Door Wardrobes in London',
    subtitle:
      'Sleek floor-to-ceiling sliding wardrobe systems in Wooden Effect, Matte, and Mirror or Bronze Glass finishes.',
    heroImageUrl: MEDIA_ASSETS.wardrobes.bespokeSlidingHero.url,
    heroImageAlt: MEDIA_ASSETS.wardrobes.bespokeSlidingHero.alt,
    overviewKicker: 'Slide, Store, Repeat',
    overviewTitle: 'Space-Saving Sliding Wardrobes Tailored to Your Room',
    overviewParagraphs: [
      'Explore a wide spectrum of sliding wardrobe designs spanning varied styles, colour palettes, materials, and budgets—designed to maximise floor space while giving bedrooms an uninterrupted modern aesthetic.',
      'Available in Wooden Effect, Mirror Doors, and Bronze Glass finishes with floor-to-ceiling tracks and bespoke internal storage layouts.',
    ],
    highlightsTitle: 'Sliding Door Wardrobe Highlights',
    highlights: [
      'Floor-to-ceiling sliding doors that preserve valuable floor clearance',
      'Bronze Glass, Mirror Doors, and Wooden Effect panel combinations',
      'Rigid solid backs and 50+ bespoke internal shelving & drawer layouts',
    ],
    galleryImageUrl: MEDIA_ASSETS.wardrobes.slidingSlideStore.url,
    galleryImageAlt: MEDIA_ASSETS.wardrobes.slidingSlideStore.alt,
    ctaLabel: 'Book a Home Measure',
    ctaHref: '/contact/book-a-wardrobe-home-measure',
    secondaryCtaLabel: 'Explore Fitted Wardrobes',
    secondaryCtaHref: '/fitted-wardrobes',
  },
  {
    section: 'fitted-wardrobes',
    slug: 'walk-in-wardrobes',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Fitted Wardrobes', href: '/fitted-wardrobes' },
      { label: 'Walk in Wardrobes' },
    ],
    eyebrow: 'Creative Wardrobe Solutions · Walk-In Wardrobes',
    title: 'Walk-in Wardrobes in London',
    subtitle:
      '100% bespoke walk-in wardrobes combining open dressing bays, Sliding Doors, Hinged Doors, and Loft Storage options.',
    heroImageUrl: MEDIA_ASSETS.wardrobes.walkInLondon.url,
    heroImageAlt: MEDIA_ASSETS.wardrobes.walkInLondon.alt,
    overviewKicker: 'Refined Craftsmanship',
    overviewTitle: 'Bespoke Walk-In Wardrobes Designed Around Your Lifestyle',
    overviewParagraphs: [
      'Explore a wide spectrum of walk-in wardrobe designs spanning varied colour palettes, materials, configurations, and budgets—transforming dressing rooms into orderly, inspiring spaces.',
      'Combine full-height hanging rails, metal drawers, shoe shelving, and sliding or hinged doors crafted with 10-year guaranteed German hardware.',
    ],
    highlightsTitle: 'Walk-In Wardrobe Features',
    highlights: [
      '50+ internal layout options for garments, shoes, and accessories',
      'Available across Loft Storage, Sliding Doors, and Hinged Doors systems',
      '100% bespoke scribing with rigid solid backs',
    ],
    galleryImageUrl: MEDIA_ASSETS.wardrobes.walkInCardPng.url,
    galleryImageAlt: MEDIA_ASSETS.wardrobes.walkInCardPng.alt,
    ctaLabel: 'Book a Home Measure',
    ctaHref: '/contact/book-a-wardrobe-home-measure',
    secondaryCtaLabel: 'Explore Fitted Wardrobes',
    secondaryCtaHref: '/fitted-wardrobes',
    relatedCategory: 'Fitted Wardrobes',
    relatedSectionKicker: 'Our Project',
    relatedSectionTitle: 'Exquisite Wardrobe Designs',
  },

  // ========================
  // INSPIRATIONS SUB-PAGES
  // ========================
  {
    section: 'inspirations',
    slug: 'inspirations',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Inspirations' },
    ],
    eyebrow: 'Inspirations · Kudos Interior Designs',
    title: 'Design Inspirations',
    subtitle:
      'Explore real projects, kitchen walkthrough videos, and our flooring shop collections crafted at our North Harrow studio.',
    heroImageUrl: MEDIA_ASSETS.hero.slide4Lifestyle.url,
    heroImageAlt: MEDIA_ASSETS.hero.slide4Lifestyle.alt,
    overviewKicker: 'Visual & Material Inspiration',
    overviewTitle: 'More Than a Kitchen. It Is a Lifestyle.',
    overviewParagraphs: [
      'Discover how homeowners across Harrow, Pinner, Stanmore, Hatch-End, Ruislip, and Greater London bring together German kitchens, bespoke fitted wardrobes, and European flooring.',
      'Visit our Projects gallery, watch our Kitchens Videos, or explore our Floorings Shop for Solid Wood, Engineered Wood, Herringbone, and LVT inspiration.',
    ],
    highlightsTitle: 'Inspiration Channels',
    highlights: [
      'Projects: Completed kitchens, fitted wardrobes, and flooring installations',
      'Kitchens Videos: Real kitchen walkthroughs and remodelling highlights',
      'Floorings Shop: Solid Wood, Engineered Wood, Herringbone & LVT collections',
    ],
    galleryImageUrl: MEDIA_ASSETS.kitchens.meticulousSecondary.url,
    galleryImageAlt: MEDIA_ASSETS.kitchens.meticulousSecondary.alt,
    ctaLabel: 'Browse All Projects',
    ctaHref: '/projects',
    secondaryCtaLabel: 'Visit Floorings Shop',
    secondaryCtaHref: '/inspirations/floorings/shop',
    relatedCategory: 'Kitchens',
    relatedSectionKicker: 'Featured Homes',
    relatedSectionTitle: 'Recent Projects',
  },
  {
    section: 'inspirations',
    slug: 'kitchens-videos',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Inspirations', href: '/inspirations' },
      { label: 'Kitchens Videos' },
    ],
    eyebrow: 'Inspirations · Kitchens Videos',
    title: 'Best German Kitchens & Remodelling Videos',
    subtitle:
      'Explore our kitchen designs, watch real kitchen remodelling walkthroughs, and see how Kudos ensures satisfaction from design to installation.',
    heroImageUrl: MEDIA_ASSETS.brand.videoPreviewAbout,
    heroImageAlt: 'Best German Kitchens & Remodelling Videos at Kudos Interior Designs',
    overviewKicker: 'Explore Our Kitchen Designs',
    overviewTitle: 'Ensuring Satisfaction From Design to Installation',
    overviewParagraphs: [
      'Watch our featured German kitchen walkthroughs to experience drawer storage mechanisms, corner larder ergonomics, quartz worktop finishes, and lighting details in action.',
      'Want to explore finishes in person? Book a design appointment at our North Harrow showroom on 59 Station Road.',
    ],
    highlightsTitle: 'What Our Videos Showcase',
    highlights: [
      'Best German Kitchens: Layout, ergonomics, and storage in motion',
      'Kitchen Remodelling: Real home transformations across Harrow & London',
      'Showroom walkthroughs backed by 41 years of unwavering expertise',
    ],
    galleryImageUrl: MEDIA_ASSETS.brand.videoPreviewAbout,
    galleryImageAlt: 'Best German Kitchens & Remodelling Videos at Kudos Interior Designs',
    ctaLabel: 'Book Consultation',
    ctaHref: '/contact/book-appointment',
    secondaryCtaLabel: 'Explore Kitchen Ranges',
    secondaryCtaHref: '/kitchen-collections',
    relatedCategory: 'Kitchens',
    relatedSectionKicker: 'Featured Projects',
    relatedSectionTitle: 'Kitchens Seen in Our Portfolio',
    videoSectionKicker: 'YouTube Showcase',
    videoSectionTitle: 'Best German Kitchens & Remodelling Videos',
    videoItems: [
      {
        title: 'Best German Kitchens — Walkthrough & Storage Features',
        youtubeId: 'GH16jQ7jeTU',
        thumbnailUrl: MEDIA_ASSETS.brand.videoPreviewAbout,
      },
      {
        title: 'Kitchen Features that Transform Homes',
        youtubeId: 'bMKEkDTpl7M',
        thumbnailUrl: MEDIA_ASSETS.hero.slide1HeartOfHome.url,
      },
    ],
  },
  {
    section: 'inspirations',
    slug: 'floorings/shop',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Inspirations', href: '/inspirations' },
      { label: 'Flooring', href: '/flooring' },
      { label: 'Floorings Shop' },
    ],
    eyebrow: 'Inspirations · Floorings Shop',
    title: 'Floorings Shop',
    subtitle:
      'Browse our four core flooring product categories stocked through our Harrow & Pinner studio: Solid Wood (2), Engineered Wood (38), Herringbone (10), and LVT (10).',
    heroImageUrl: MEDIA_ASSETS.hero.slide6Flooring.url,
    heroImageAlt: MEDIA_ASSETS.hero.slide6Flooring.alt,
    overviewKicker: 'Curated Product Categories',
    overviewTitle: 'Wood, Herringbone & LVT Collections',
    overviewParagraphs: [
      'Inspect timber plank grains, herringbone parquet blocks, and commercial-grade Luxury Vinyl Tiles selected for durability and warmth under everyday family living.',
      'All four flooring product ranges can be viewed as full-size boards at our North Harrow showroom before ordering.',
    ],
    highlightsTitle: 'Flooring Product Categories',
    highlights: [
      'Solid Wood (2) — authentic solid timber planks',
      'Engineered Wood (38) — European Oak multi-ply boards',
      'Herringbone (10) — classic parquet blocks',
      'LVT (10) — Luxury Vinyl Tiles including Amtico ranges',
    ],
    galleryImageUrl: MEDIA_ASSETS.flooring.woodFlooring.url,
    galleryImageAlt: MEDIA_ASSETS.flooring.woodFlooring.alt,
    ctaLabel: 'Enquire at Harrow Showroom',
    ctaHref: '/contact/visit-showroom',
    secondaryCtaLabel: 'View Flooring Disciplines',
    secondaryCtaHref: '/flooring',
    relatedCategory: 'Flooring',
    relatedSectionKicker: 'Installed Examples',
    relatedSectionTitle: 'Flooring Installations',
    flooringShopSectionKicker: 'Shop Categories',
    flooringShopSectionTitle: 'Browse Our Stocked Flooring Collections',
    flooringShopCardNote: 'Available to inspect at our North Harrow showroom.',
    flooringShopCtaLabel: 'Request Samples',
    flooringShopCategories: [
      {
        name: 'Solid Wood',
        count: 2,
        imageUrl: MEDIA_ASSETS.flooring.shopSolidWood.url,
        categoryFilter: 'Wood Flooring',
      },
      {
        name: 'Engineered Wood',
        count: 38,
        imageUrl: MEDIA_ASSETS.flooring.shopEngineeredWood.url,
        categoryFilter: 'Engineered Wood',
      },
      {
        name: 'Herringbone',
        count: 10,
        imageUrl: MEDIA_ASSETS.flooring.shopHerringbone.url,
        categoryFilter: 'Herringbone',
      },
      {
        name: 'LVT',
        count: 10,
        imageUrl: MEDIA_ASSETS.flooring.shopLvt.url,
        categoryFilter: 'LVT',
      },
    ],
  },

  // ========================
  // CONTACT US SUB-PAGES
  // ========================
  {
    section: 'contact',
    slug: 'book-appointment',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'Book Appointment' },
    ],
    eyebrow: 'Kudos Interior Designs · Harrow',
    title: 'Book a Free Design Appointment',
    subtitle:
      'What to expect from your free Design appointment with our North Harrow kitchen, fitted wardrobe, and flooring specialists.',
    heroImageUrl: MEDIA_ASSETS.showroom.harrowShowroomMain.url,
    heroImageAlt: MEDIA_ASSETS.showroom.harrowShowroomMain.alt,
    overviewKicker: 'Free Design Consultation',
    overviewTitle: 'What to Expect From Your Free Design Appointment',
    overviewParagraphs: [
      'During your one-to-one consultation at our North Harrow showroom (59 Station Road, HA2 7SR), our experienced designers review your room dimensions, storage goals, preferred door finishes, and project budget.',
      'Bring along any builder drawings, architectural plans, or rough room sketches—and leave with clear ideas on cabinetry layouts, quartz worktops, and transparent pricing.',
    ],
    highlightsTitle: 'Appointment Highlights',
    highlights: [
      'Dedicated design review with our North Harrow team (020 4584 2414)',
      'Hands-on inspection of German Kitchens, Fitted Wardrobes, Quartz stones & Flooring',
      'Transparent guidance across Small (£4k–6k), Medium (£6k–10k), and Large (£15k+) kitchens',
    ],
    galleryImageUrl: MEDIA_ASSETS.showroom.harrowShowroomA.url,
    galleryImageAlt: MEDIA_ASSETS.showroom.harrowShowroomA.alt,
    ctaLabel: 'Browse Projects',
    ctaHref: '/projects',
    includeContactForm: true,
  },
  {
    section: 'contact',
    slug: 'visit-showroom',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'Visit Showroom' },
    ],
    eyebrow: 'North Harrow Showroom · HA2 7SR',
    title: 'Visit Our North Harrow Showroom',
    subtitle:
      'Visit Kudos Interior Designs at 59 Station Road, North Harrow, HA2 7SR — book a showroom appointment to explore full-scale German kitchens, wardrobes, and flooring.',
    heroImageUrl: MEDIA_ASSETS.showroom.harrowShowroomMain.url,
    heroImageAlt: MEDIA_ASSETS.showroom.harrowShowroomMain.alt,
    overviewKicker: '59 Station Road, North Harrow, HA2 7SR',
    overviewTitle: 'Kudos Interior Design Harrow Showroom',
    overviewParagraphs: [
      'Conveniently located on Station Road in North Harrow (HA2 7SR), our showroom showcases working German Kitchen displays, Fitted Wardrobe systems, Quartz stone slabs, and Flooring ranges under one roof.',
      'Call us on 020 4584 2414, message us on WhatsApp at 07392 790153, or submit a booking request below to guarantee a dedicated designer.',
    ],
    highlightsTitle: 'Inside Our North Harrow Showroom',
    highlights: [
      'Full-scale German handleless, modern, and classic Shaker kitchen displays',
      '30 Quartz Worktop swatches (PG 1–PG 5) and fitted wardrobe sample doors',
      'European Engineered Wood, Solid Wood, Herringbone & LVT flooring gallery',
    ],
    galleryImageUrl: MEDIA_ASSETS.showroom.harrowShowroomB.url,
    galleryImageAlt: MEDIA_ASSETS.showroom.harrowShowroomB.alt,
    ctaLabel: 'Book an Appointment',
    ctaHref: '/contact/book-appointment',
    includeContactForm: true,
  },
  {
    section: 'contact',
    slug: 'book-a-wardrobe-home-measure',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'Book A Wardrobe Home Measure' },
    ],
    eyebrow: 'Wardrobe Home Survey Service',
    title: 'Book a Wardrobe Home Measure',
    subtitle:
      'Arrange your free Design appointment and on-site wardrobe home measure across Harrow, Pinner, Stanmore, Ruislip, and London.',
    heroImageUrl: MEDIA_ASSETS.wardrobes.bespokeFittedMain.url,
    heroImageAlt: MEDIA_ASSETS.wardrobes.bespokeFittedMain.alt,
    overviewKicker: 'Free Home Measure & Consultation',
    overviewTitle: 'What to Expect From Your Free Design Appointment',
    overviewParagraphs: [
      'Whether planning Sliding Wardrobes, Walk-In Wardrobes, Loft Storage, or cabinetry for Awkward Spaces, our home measure specialist captures exact wall, ceiling, and alcove dimensions.',
      'Choose from 50+ internal layouts, Bronze Glass or Wooden Effect doors, metal drawers, and German hinges with a 10-year guarantee.',
    ],
    highlightsTitle: 'Included With Your Wardrobe Measure',
    highlights: [
      'Accurate on-site measurement of ceiling height, loft pitch, bay windows, and alcoves',
      'Review of door samples, mirror finishes, and internal drawer layouts',
      'No-obligation bespoke quotation from our North Harrow studio',
    ],
    galleryImageUrl: MEDIA_ASSETS.wardrobes.slidingSlideStore.url,
    galleryImageAlt: MEDIA_ASSETS.wardrobes.slidingSlideStore.alt,
    ctaLabel: 'Explore Fitted Wardrobes',
    ctaHref: '/fitted-wardrobes',
    includeContactForm: true,
  },
];

export function getSubPage(
  section: SubPageSection,
  slug: string
): SubPageEntry | undefined {
  return subPagesData.find(
    (entry) => entry.section === section && entry.slug === slug
  );
}

export function getSubPagesBySection(section: SubPageSection): SubPageEntry[] {
  return subPagesData.filter((entry) => entry.section === section);
}
