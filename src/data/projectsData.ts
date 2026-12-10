import type { ProjectItem } from '@/types/content';
import { MEDIA_ASSETS } from '@/data/media';

export const projectsData: ProjectItem[] = [
  {
    id: 'project-manish-pinner',
    slug: 'luxury-kitchen-renovation-pinner',
    title: 'Luxury Kitchen Renovation in Pinner',
    category: 'Kitchens',
    subcategories: ['Handle less', 'Modern'],
    location: 'Pinner',
    year: '2026',
    summary:
      'Handleless modern German kitchen renovation in Pinner featuring clean linear cabinetry and bespoke quartz worktops.',
    description:
      'Designed and installed by our North Harrow studio, this Pinner renovation balances everyday cooking practicality with sleek handleless proportions, integrated appliances, and concealed pantry storage.',
    scope: [
      'Handleless German Kitchen',
      'Quartz Worktop Fabrication',
      'Integrated Appliances',
      'Full Design & Installation',
    ],
    materials: [
      'Fingerprint-Free Matt Doors',
      'Veined Quartz Surfaces',
      'Soft-Close German Runners',
    ],
    imageUrl: MEDIA_ASSETS.kitchens.manishPinner.url,
    imageAlt: MEDIA_ASSETS.kitchens.manishPinner.alt,
    gallery: [
      MEDIA_ASSETS.kitchens.manishPinner,
      MEDIA_ASSETS.kitchens.pinnerProject,
    ],
    featured: true,
  },
  {
    id: 'project-harrow-open-plan',
    slug: 'bespoke-open-plan-kitchen-harrow',
    title: 'Bespoke, Open-Plan Kitchen Transformation in Harrow',
    category: 'Kitchens',
    subcategories: ['Handle less', 'Modern'],
    location: 'Harrow',
    year: '2025',
    summary:
      'Open-plan German kitchen transformation in Harrow connecting cooking, dining, and family gathering zones.',
    description:
      'Tailored around an open-plan Harrow extension, this kitchen uses expansive island seating, clean horizontal shadow lines, and warm natural textures to anchor the living space.',
    scope: [
      'Open-Plan German Kitchen',
      'Central Island & Seating',
      'Recessed Channel Cabinetry',
    ],
    materials: [
      'Matte Architectural Lacquer',
      'Warm Oak Accents',
      'Engineered Quartz Island',
    ],
    imageUrl: MEDIA_ASSETS.kitchens.harrowOpenPlan.url,
    imageAlt: MEDIA_ASSETS.kitchens.harrowOpenPlan.alt,
    gallery: [
      MEDIA_ASSETS.kitchens.harrowOpenPlan,
      MEDIA_ASSETS.kitchens.harrowGerman,
    ],
    featured: true,
  },
  {
    id: 'project-stanmore-classic',
    slug: 'stanmore-modern-classic-kitchen',
    title: 'Stanmore Modern Classic Kitchen',
    category: 'Kitchens',
    subcategories: ['Shaker Style', 'Traditional'],
    location: 'Stanmore',
    year: '2025',
    summary:
      'Timeless modern classic Shaker kitchen designed and fitted in Stanmore with island dining and stone worktops.',
    description:
      'Combining traditional Shaker proportions with modern German engineering, this Stanmore project creates an inviting family kitchen rich in storage and natural light.',
    scope: [
      'Shaker Style Cabinetry',
      'Family Island Layout',
      'Integrated Cooling & Ovens',
    ],
    materials: [
      'Painted Shaker Doors',
      'Honed Quartz Worktops',
      'Metallic Accent Hardware',
    ],
    imageUrl: MEDIA_ASSETS.kitchens.stanmoreClassic.url,
    imageAlt: MEDIA_ASSETS.kitchens.stanmoreClassic.alt,
    gallery: [
      MEDIA_ASSETS.kitchens.stanmoreClassic,
      MEDIA_ASSETS.kitchens.shakerStanmore,
    ],
    featured: true,
  },
  {
    id: 'project-hatch-end-spice',
    slug: 'perfect-spice-kitchen-hatch-end',
    title: 'A Journey to the Perfect Spice Kitchen in Hatch-End',
    category: 'Kitchens',
    subcategories: ['Spice Kitchen', 'Handle less'],
    location: 'Hatch-End',
    year: '2024',
    summary:
      'High-extraction secondary spice kitchen in Hatch-End designed for aromatic cooking alongside open-plan living.',
    description:
      'Purpose-built for serious home cooking in Hatch-End, featuring durable easy-clean finishes, deep drawer organisation, and dedicated ventilation.',
    scope: [
      'Spice Kitchen Design',
      'High-Output Extraction',
      'Heat-Resistant Stone Surfaces',
    ],
    materials: [
      'Matte Wipe-Clean Cabinetry',
      'Engineered Quartz Surfaces',
      'Soft-Close Deep Pan Drawers',
    ],
    imageUrl: MEDIA_ASSETS.kitchens.hatchEndSpice.url,
    imageAlt: MEDIA_ASSETS.kitchens.hatchEndSpice.alt,
    gallery: [
      MEDIA_ASSETS.kitchens.hatchEndSpice,
      MEDIA_ASSETS.kitchens.millHillSpice,
      MEDIA_ASSETS.kitchens.harrowSpice,
    ],
    featured: true,
  },
  {
    id: 'project-stanmore-dark-flair',
    slug: 'dark-toned-kitchen-modern-flair-stanmore',
    title: 'A Dark-Toned Kitchen with Modern Flair',
    category: 'Kitchens',
    subcategories: ['Modern'],
    location: 'Stanmore',
    year: '2024',
    summary:
      'Sophisticated dark-toned modern kitchen in Stanmore paired with warm lighting and streamlined tall units.',
    description:
      'Crafted with bold dark architectural tones and contrasting worktops, this Stanmore kitchen demonstrates how confident finishes elevate contemporary homes.',
    scope: [
      'Dark Matte German Cabinetry',
      'Task & Mood Lighting',
      'Full-Height Storage Bank',
    ],
    materials: [
      'Dark Matte Lacquer',
      'Contrasting Stone Worktops',
      'Warm Linear LED Strips',
    ],
    imageUrl: MEDIA_ASSETS.kitchens.darkTonedFlair.url,
    imageAlt: MEDIA_ASSETS.kitchens.darkTonedFlair.alt,
    gallery: [MEDIA_ASSETS.kitchens.darkTonedFlair],
  },
  {
    id: 'project-gerrards-cross',
    slug: 'german-kitchen-gerrards-cross',
    title: 'German Kitchen Architecture in Gerrards Cross',
    category: 'Kitchens',
    subcategories: ['Handle less', 'Modern'],
    location: 'Gerrards Cross',
    year: '2024',
    summary:
      'Precision German kitchen installation in Gerrards Cross featuring open entertaining sightlines and sleek surfaces.',
    description:
      'An expansive Gerrards Cross kitchen uniting German engineering, custom island seating, and crisp storage towers.',
    scope: [
      'Bespoke German Kitchen',
      'Island & Breakfast Zone',
      'Appliance Tower Integration',
    ],
    materials: [
      'German Matt Fronts',
      'Quartz Stone Worktops',
    ],
    imageUrl: MEDIA_ASSETS.kitchens.gerrardsCross.url,
    imageAlt: MEDIA_ASSETS.kitchens.gerrardsCross.alt,
    gallery: [
      MEDIA_ASSETS.kitchens.gerrardsCross,
      MEDIA_ASSETS.kitchens.watfordShowrooms,
    ],
  },
  {
    id: 'project-sliding-wardrobe-slide-store',
    slug: 'sliding-wardrobe-slide-store-repeat',
    title: 'Sliding Wardrobe Advantage: Slide, Store, Repeat',
    category: 'Fitted Wardrobes',
    location: 'London',
    year: '2024',
    summary:
      'Floor-to-ceiling sliding door wardrobe crafted for effortless glide, calm bedroom order, and zero wasted floor clearance.',
    description:
      'Custom floor-to-ceiling sliding wardrobes engineered with heavy-duty tracks, rigid solid backs, and bespoke internal shelving configured for effortless daily organisation.',
    scope: [
      'Floor-to-Ceiling Sliding Doors',
      '50+ Bespoke Internal Layouts',
      'Rigid Solid Back Construction',
    ],
    materials: [
      'Smooth Glide Aluminium Tracks',
      'Matte & Mirror Panel Finishes',
      'Metal Soft-Close Drawers',
    ],
    imageUrl: MEDIA_ASSETS.wardrobes.slidingSlideStore.url,
    imageAlt: MEDIA_ASSETS.wardrobes.slidingSlideStore.alt,
    gallery: [
      MEDIA_ASSETS.wardrobes.slidingSlideStore,
      MEDIA_ASSETS.wardrobes.bronzeGlass,
    ],
    featured: true,
  },
  {
    id: 'project-walk-in-wardrobes',
    slug: 'walk-in-wardrobes-london',
    title: 'Walk-in Wardrobes',
    category: 'Fitted Wardrobes',
    location: 'London',
    year: '2024',
    summary:
      'Bespoke open walk-in dressing room combining full-height hanging bays, drawer banks, and warm timber tones.',
    description:
      'Designed to feel like a private dressing suite, our walk-in wardrobes turn every centimetre into accessible, tailored garment and shoe storage.',
    scope: [
      'Walk-In Dressing Room Joinery',
      'Open Shelving & Hanging Bays',
      'Custom Drawer Banks',
    ],
    materials: [
      'Warm Wood-Effect Carcasses',
      'German 10-Year Guaranteed Hinges',
      'Metal Drawer Boxes',
    ],
    imageUrl: MEDIA_ASSETS.wardrobes.walkInLondon.url,
    imageAlt: MEDIA_ASSETS.wardrobes.walkInLondon.alt,
    gallery: [
      MEDIA_ASSETS.wardrobes.walkInLondon,
      MEDIA_ASSETS.wardrobes.wardrobe12,
    ],
    featured: true,
  },
  {
    id: 'project-sliding-bronze-glass',
    slug: 'sliding-wardrobes-bronze-glass-harrow',
    title: 'Sliding Wardrobes with Bronze Glass',
    category: 'Fitted Wardrobes',
    location: 'Harrow',
    year: '2023',
    summary:
      'Architectural sliding wardrobes pairing bronze tinted glass panels with warm cabinetry and tailored internal compartments.',
    description:
      'Reflecting soft natural light across the bedroom, tinted bronze glass sliding doors combine sleek contemporary luxury with deep floor-to-ceiling storage.',
    scope: [
      'Bronze Tinted Glass Sliding Doors',
      'Floor-to-Ceiling Scribing',
      'Tailored Internal Rails & Drawers',
    ],
    materials: [
      'Bronze Tinted Glass',
      'Anodised Framing',
      'Solid Back Carcass',
    ],
    imageUrl: MEDIA_ASSETS.wardrobes.bronzeGlass.url,
    imageAlt: MEDIA_ASSETS.wardrobes.bronzeGlass.alt,
    gallery: [
      MEDIA_ASSETS.wardrobes.bronzeGlass,
      MEDIA_ASSETS.wardrobes.hingedEastcote,
      MEDIA_ASSETS.wardrobes.parkRoyal,
    ],
  },
  {
    id: 'project-eastcote-hinged',
    slug: 'sophisticated-hinged-wardrobe-eastcote',
    title: 'Sophisticated Hinged Wardrobe in Eastcote: Built Your Space',
    category: 'Fitted Wardrobes',
    location: 'Eastcote',
    year: '2024',
    summary:
      'Full-height hinged wardrobe cabinetry crafted for an Eastcote master bedroom with German soft-close hinges.',
    description:
      'Floor-to-ceiling hinged wardrobes installed in Eastcote featuring precision scribing, custom internal shelving, and 10-year guaranteed German hinges.',
    scope: [
      'Full-Height Hinged Wardrobes',
      'German Soft-Close Hinges',
      'Custom Internal Layout',
    ],
    materials: [
      'Matte Fitted Doors',
      '10-Year Guaranteed German Hinges',
      'Solid Back Construction',
    ],
    imageUrl: MEDIA_ASSETS.wardrobes.hingedEastcote.url,
    imageAlt: MEDIA_ASSETS.wardrobes.hingedEastcote.alt,
    gallery: [
      MEDIA_ASSETS.wardrobes.hingedEastcote,
      MEDIA_ASSETS.wardrobes.parkRoyal,
    ],
  },
  {
    id: 'project-flooring-engineered-wood',
    slug: 'european-engineered-wood-harrow',
    title: 'European Engineered Wood Flooring in Harrow',
    category: 'Flooring',
    location: 'Harrow & Pinner',
    year: '2024',
    summary:
      'Natural oak European engineered wood flooring installed to create warm architectural continuity across kitchens and living rooms.',
    description:
      'Selected from our 38 Engineered Wood flooring ranges, these wide planks bring natural timber character, durability, and compatibility with modern underfloor heating.',
    scope: [
      'Engineered Wood Supply',
      'Hallway & Kitchen Continuity',
      'Showroom Sample Matching',
    ],
    materials: [
      'European Engineered Oak',
      'Hardwax Matte Finish',
    ],
    imageUrl: MEDIA_ASSETS.flooring.woodFlooring.url,
    imageAlt: MEDIA_ASSETS.flooring.woodFlooring.alt,
    gallery: [
      MEDIA_ASSETS.flooring.woodFlooring,
      MEDIA_ASSETS.flooring.shopEngineeredWood,
    ],
    featured: true,
  },
  {
    id: 'project-flooring-lvt-herringbone',
    slug: 'lvt-and-stairs-flooring-harrow',
    title: 'LVT, Vinyl & Custom Stairs Flooring Solutions',
    category: 'Flooring',
    location: 'Harrow',
    year: '2024',
    summary:
      'Durable Amtico LVT, Farmhouse Oak Vinyl, and matching Stairs Flooring supplied through our North Harrow showroom.',
    description:
      'Combining hard-wearing water resistance with authentic timber and stone textures, our LVT and stair flooring ranges handle busy family footfall effortlessly.',
    scope: [
      'LVT – Luxury Vinyl Tiles',
      'Custom Stairs Flooring',
      'Farmhouse Oak Vinyl',
    ],
    materials: [
      'Amtico Architectural LVT',
      'Engineered Stair Treads',
    ],
    imageUrl: MEDIA_ASSETS.flooring.lvtFlooring.url,
    imageAlt: MEDIA_ASSETS.flooring.lvtFlooring.alt,
    gallery: [
      MEDIA_ASSETS.flooring.lvtFlooring,
      MEDIA_ASSETS.flooring.stairsFlooring,
      MEDIA_ASSETS.flooring.vinylFlooring,
    ],
  },
];

export const projectsPageCopy = {
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Projects' },
  ],
  kicker: 'Quality German Kitchens & Fitted Wardrobes',
  title: 'Completed Projects Gallery',
  subtitle:
    'Explore completed German kitchens, fitted sliding and hinged wardrobes, and flooring installations across Harrow, Pinner, Stanmore, Ruislip, and Greater London.',
  heroImageUrl: MEDIA_ASSETS.hero.slide1HeartOfHome.url,
  heroImageAlt: MEDIA_ASSETS.hero.slide1HeartOfHome.alt,
  allFilterLabel: 'All Projects',
  emptyStateMessage: 'No projects found for the selected category.',
  modalLabels: {
    scopeLabel: 'Project Scope',
    materialsLabel: 'Materials & Finishes',
    enquireCtaLabel: 'Book Consultation',
    enquireCtaHref: '/contact/book-appointment',
    closeLabel: 'Close project preview',
    previousLabel: 'Previous project',
    nextLabel: 'Next project',
  },
};
