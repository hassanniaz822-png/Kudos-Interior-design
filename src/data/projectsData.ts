import type { ProjectItem } from '@/types/content';
import { MEDIA_ASSETS } from '@/data/media';

export const projectsData: ProjectItem[] = [
  {
    id: 'project-chelsea-walnut',
    slug: 'chelsea-fluted-walnut-residence',
    title: 'Chelsea Fluted Walnut & Calacatta Kitchen',
    category: 'Kitchens',
    location: 'Chelsea, London SW3',
    year: '2026',
    summary:
      'A light-filled rear garden extension anchored by a four-metre waterfall Calacatta island and fluted American walnut cabinetry.',
    description:
      'Working alongside our clients’ residential architect, we designed a serene culinary focal point opening directly onto a walled courtyard garden. Fluted walnut base units soften the crisp geometry of the book-matched marble waterfall island, while a hidden walk-in pantry conceals preparation appliances.',
    scope: [
      'Bespoke Kitchen Cabinetry',
      '4m Waterfall Marble Island',
      'Concealed Pantry Joinery',
      'Architectural Lighting Integration',
    ],
    materials: [
      'Fluted American Walnut',
      'Calacatta Gold Marble',
      'Brushed Unlacquered Brass',
    ],
    imageUrl: MEDIA_ASSETS.kitchens.heroCalacattaWalnut.url,
    imageAlt: MEDIA_ASSETS.kitchens.heroCalacattaWalnut.alt,
    gallery: [
      MEDIA_ASSETS.kitchens.heroCalacattaWalnut,
      MEDIA_ASSETS.showroom.studioSampleTable,
    ],
    featured: true,
  },
  {
    id: 'project-richmond-shaker',
    slug: 'richmond-park-in-frame-shaker',
    title: 'Richmond Park Cashmere In-Frame Kitchen',
    category: 'Kitchens',
    location: 'Richmond, Surrey',
    year: '2026',
    summary:
      'Traditional British in-frame joinery hand-painted in warm cashmere with honed quartzite worktops and aged brass hardware.',
    description:
      'Set within a double-fronted Victorian villa, this kitchen restores timeless craft without feeling nostalgic. A bespoke canopy mantel frames a dual-fuel range, complemented by solid oak open shelving, a Belfast fireclay sink, and herringbone European oak flooring.',
    scope: [
      'In-Frame Shaker Cabinetry',
      'Bespoke Extractor Canopy',
      'Honed Quartzite Worktops',
      'Herringbone Oak Floor',
    ],
    materials: [
      'Hand-Painted Solid Ash',
      'Taj Mahal Quartzite',
      'Aged Brass Cup Handles',
    ],
    imageUrl: MEDIA_ASSETS.kitchens.classicCashmereShaker.url,
    imageAlt: MEDIA_ASSETS.kitchens.classicCashmereShaker.alt,
    gallery: [
      MEDIA_ASSETS.kitchens.classicCashmereShaker,
      MEDIA_ASSETS.flooring.herringboneOakParquet,
    ],
    featured: true,
  },
  {
    id: 'project-hampstead-monolith',
    slug: 'hampstead-charcoal-smoked-oak',
    title: 'Hampstead Charcoal & Smoked Oak Kitchen',
    category: 'Kitchens',
    location: 'Hampstead, London NW3',
    year: '2025',
    summary:
      'Contemporary true handleless cabinetry pairing matte charcoal monoliths with full-height smoked oak larder towers.',
    description:
      'Designed for an open-plan modernist residence overlooking Hampstead Heath, this kitchen balances dramatic dark surfaces with warm concealed illumination across a dramatic veined marble splashback.',
    scope: [
      'True Handleless System',
      'Full-Height Pocket Larder',
      'Veined Marble Splashback',
      'Gaggenau 400 Series Integration',
    ],
    materials: [
      'Velvet Matte Charcoal Lacquer',
      'Smoked European Oak',
      'Panda White Marble',
    ],
    imageUrl: MEDIA_ASSETS.kitchens.architecturalCharcoal.url,
    imageAlt: MEDIA_ASSETS.kitchens.architecturalCharcoal.alt,
    gallery: [MEDIA_ASSETS.kitchens.architecturalCharcoal],
    featured: true,
  },
  {
    id: 'project-knightsbridge-dressing',
    slug: 'knightsbridge-oak-dressing-room',
    title: 'Knightsbridge Linen & Oak Dressing Suite',
    category: 'Fitted Wardrobes',
    location: 'Knightsbridge, London SW7',
    year: '2026',
    summary:
      'Bespoke U-shaped master dressing room featuring woven oatmeal linen doors, recessed 2700K LED joinery, and a central vanity alcove.',
    description:
      'Tailored for a Grade II listed townhouse, this private dressing sanctuary conceals extensive seasonal storage behind tactile woven-linen and oak-framed doors, complete with velvet-lined watch drawers and illuminated display shelving.',
    scope: [
      'Floor-to-Ceiling Fitted Wardrobes',
      'Integrated Dressing Table',
      'Motion-Sensor Warm LED Lighting',
      'Velvet Jewellery & Shoe Drawers',
    ],
    materials: [
      'Natural European Oak',
      'Belgian Oatmeal Linen Laminate',
      'Brushed Brass Long Pulls',
    ],
    imageUrl: MEDIA_ASSETS.wardrobes.europeanOakDressingRoom.url,
    imageAlt: MEDIA_ASSETS.wardrobes.europeanOakDressingRoom.alt,
    gallery: [MEDIA_ASSETS.wardrobes.europeanOakDressingRoom],
    featured: true,
  },
  {
    id: 'project-kensington-flooring',
    slug: 'kensington-herringbone-townhouse',
    title: 'Kensington Herringbone Oak Ground Floor',
    category: 'Flooring',
    location: 'Kensington, London W8',
    year: '2025',
    summary:
      'Continuous 180sqm European oak herringbone parquet laid seamlessly across reception rooms, gallery corridor, and kitchen.',
    description:
      'Installed over a newly commissioned hydronic underfloor heating system, the select-grade oak blocks were hand-finished on site with a low-sheen raw oil to preserve the pale timber tone and crisp shadow lines.',
    scope: [
      'Subfloor Screed & Moisture Barrier',
      '180sqm Herringbone Parquet',
      'Flush Brass Door Thresholds',
      'Bespoke Stair Nosing',
    ],
    materials: [
      'Select-Grade European Oak',
      'Low-Sheen Raw Hardwax Oil',
      'Solid Brass Transition Strips',
    ],
    imageUrl: MEDIA_ASSETS.flooring.herringboneOakParquet.url,
    imageAlt: MEDIA_ASSETS.flooring.herringboneOakParquet.alt,
    gallery: [MEDIA_ASSETS.flooring.herringboneOakParquet],
    featured: true,
  },
  {
    id: 'project-cobham-suite',
    slug: 'cobham-wardrobe-and-joinery',
    title: 'Cobham Master Suite Wardrobes & Alcove Study',
    category: 'Fitted Wardrobes',
    location: 'Cobham, Surrey',
    year: '2025',
    summary:
      'Full-height fitted bedroom wardrobes and matching oak library shelving crafted to frame tall garden-facing windows.',
    description:
      'Combining calm bedroom storage with a discreet study alcove, every unit was laser-measured and scribed directly to the ceiling cornice for a true built-in architectural finish.',
    scope: [
      'Eight-Door Fitted Wardrobe Run',
      'Bronzed Mirror Dressing Panel',
      'Bespoke Alcove Shelving',
    ],
    materials: [
      'Quarter-Sawn European Oak',
      'Bronzed Architectural Mirror',
      'Satin Brass Knurled Handles',
    ],
    imageUrl: MEDIA_ASSETS.wardrobes.europeanOakDressingRoom.url,
    imageAlt: MEDIA_ASSETS.wardrobes.europeanOakDressingRoom.alt,
    gallery: [MEDIA_ASSETS.wardrobes.europeanOakDressingRoom],
  },
  {
    id: 'project-guildford-kitchen-showroom',
    slug: 'guildford-country-barn-kitchen',
    title: 'Guildford Heritage Barn Kitchen & Pantry',
    category: 'Kitchens',
    location: 'Guildford, Surrey',
    year: '2025',
    summary:
      'Warm natural oak cabinetry with fluted glass tall dressers and a bespoke travertine preparation island.',
    description:
      'Balancing rustic timber beams with sharp architectural joinery, this country house kitchen uses fluted reeded glass, concealed strip lighting, and tactile stone surfaces to create a deeply welcoming family hub.',
    scope: [
      'Bespoke Oak Kitchen',
      'Reeded Glass Tall Cabinets',
      'Travertine & Marble Prep Counters',
    ],
    materials: [
      'Fumed European Oak',
      'Honed Roman Travertine',
      'Fluted Architectural Glass',
    ],
    imageUrl: MEDIA_ASSETS.showroom.studioSampleTable.url,
    imageAlt: MEDIA_ASSETS.showroom.studioSampleTable.alt,
    gallery: [MEDIA_ASSETS.showroom.studioSampleTable],
  },
  {
    id: 'project-wimbledon-flooring',
    slug: 'wimbledon-village-wide-plank-oak',
    title: 'Wimbledon Village Wide-Plank & Parquet Restoration',
    category: 'Flooring',
    location: 'Wimbledon, London SW19',
    year: '2026',
    summary:
      'Acoustic-insulated European oak flooring throughout a three-storey family home, uniting living, dining, and hallway spaces.',
    description:
      'Our flooring specialists prepared uneven Victorian joists, installed high-density acoustic subfloors, and laid precision-milled herringbone parquet throughout the ground floor with crisp perimeter border detailing.',
    scope: [
      'Structural Subfloor Levelling',
      'Acoustic Underlay System',
      'Bordered Herringbone Installation',
    ],
    materials: [
      '20mm Engineered European Oak',
      'Warm Honey Hardwax Finish',
    ],
    imageUrl: MEDIA_ASSETS.flooring.herringboneOakParquet.url,
    imageAlt: MEDIA_ASSETS.flooring.herringboneOakParquet.alt,
    gallery: [MEDIA_ASSETS.flooring.herringboneOakParquet],
  },
  {
    id: 'project-mayfair-wardrobe',
    slug: 'mayfair-penthouse-walnut-dressing-room',
    title: 'Mayfair Penthouse Walnut & Brass Dressing Room',
    category: 'Fitted Wardrobes',
    location: 'Mayfair, London W1K',
    year: '2026',
    summary:
      'Bespoke sliding and hinged walnut wardrobes with backlit fluted glass vitrines and leather-trimmed accessory drawers.',
    description:
      'Commissioned for a lateral Mayfair apartment, this private dressing suite pairs quarter-sawn walnut cabinetry with bronze-tinted glass doors, recessed 2700K LED shelf lighting, and a central travertine-topped accessory island.',
    scope: [
      'Walk-In Dressing Joinery',
      'Backlit Fluted Glass Vitrines',
      'Central Accessory Island',
    ],
    materials: [
      'Quarter-Sawn American Walnut',
      'Bronze Tinted Glass',
      'Unlacquered Brushed Brass',
    ],
    imageUrl: MEDIA_ASSETS.wardrobes.europeanOakDressingRoom.url,
    imageAlt: MEDIA_ASSETS.wardrobes.europeanOakDressingRoom.alt,
    gallery: [MEDIA_ASSETS.wardrobes.europeanOakDressingRoom],
  },
];

export const projectsPageCopy = {
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Projects' },
  ],
  kicker: 'Portfolio & Commissions',
  title: 'Selected Residential Projects',
  subtitle:
    'Browse completed bespoke kitchens, tailored dressing suites, and architectural oak floors crafted across London, Surrey, and the Home Counties.',
  heroImageUrl: MEDIA_ASSETS.kitchens.architecturalCharcoal.url,
  heroImageAlt: MEDIA_ASSETS.kitchens.architecturalCharcoal.alt,
  allFilterLabel: 'All Projects',
  emptyStateMessage: 'No projects found for the selected discipline.',
  modalLabels: {
    scopeLabel: 'Commission Scope',
    materialsLabel: 'Materials & Finishes',
    enquireCtaLabel: 'Enquire About Similar Design',
    enquireCtaHref: '/contact',
    closeLabel: 'Close project preview',
    previousLabel: 'Previous project',
    nextLabel: 'Next project',
  },
};

