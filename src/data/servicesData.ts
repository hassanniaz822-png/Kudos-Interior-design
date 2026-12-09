import type {
  CollectionsPageCopy,
  KitchenRange,
  ServiceItem,
  ServicePageCopy,
} from '@/types/content';
import { MEDIA_ASSETS } from '@/data/media';

export const servicesData: ServiceItem[] = [
  {
    id: 'service-kitchens',
    slug: 'kitchens',
    title: 'Bespoke Kitchens',
    shortLabel: 'Kitchens',
    kicker: 'Culinary Architecture',
    summary:
      'One-of-a-kind kitchens proportioned around how you cook, entertain, and gather.',
    description:
      'Every bespoke Kudos kitchen begins with an empty floorplan and an unhurried conversation. Whether restoring a Georgian townhouse or fitting out a contemporary glass extension, we combine British in-frame joinery, seamless pocket-door pantries, and integrated Gaggenau or Miele appliances into a cohesive architectural room.',
    heroImageUrl: MEDIA_ASSETS.kitchens.heroCalacattaWalnut.url,
    heroImageAlt: MEDIA_ASSETS.kitchens.heroCalacattaWalnut.alt,
    galleryImages: [
      MEDIA_ASSETS.kitchens.heroCalacattaWalnut,
      MEDIA_ASSETS.kitchens.classicCashmereShaker,
      MEDIA_ASSETS.kitchens.architecturalCharcoal,
    ],
    features: [
      'Full 3D architectural CAD visualisations and MEP service drawings',
      'Dovetail solid oak and American walnut drawer boxes',
      'Book-matched Calacatta, Taj Mahal quartzite, and sintered stone islands',
      'Concealed walk-in larders, breakfast dressers, and wine conditioning',
    ],
    finishes: [
      { name: 'Fluted American Walnut', tone: 'Warm Timber', hexPreview: '#6B4C35' },
      { name: 'Cashmere Satin Lacquer', tone: 'Soft Stone', hexPreview: '#D9D2C5' },
      { name: 'Smoked European Oak', tone: 'Deep Timber', hexPreview: '#463A32' },
      { name: 'Aged Brushed Brass', tone: 'Metal Accent', hexPreview: '#B89768' },
    ],
    specifications: [
      {
        id: 'spec-cabinetry',
        indexNumber: '01.',
        title: 'Cabinetry & Carcass Construction',
        subtitle: 'Precision-milled internals engineered for decades of daily use.',
        items: [
          '18mm FSC-certified birch plywood or moisture-resistant Swiss Krono carcasses',
          'Hand-dovetailed solid European oak & American walnut drawer boxes',
          'Concealed Blum Movento soft-close runners rated to 70kg per drawer',
          'Custom solid ash in-frame, micro-shaker, or continuous-grain veneer fronts',
        ],
      },
      {
        id: 'spec-worktops',
        indexNumber: '02.',
        title: 'Natural Stone & Worktop Surfaces',
        subtitle: 'Hand-selected full slabs templated via digital laser survey.',
        items: [
          'Italian Calacatta Gold, Viola, and Carrara marble with honed or leathered finish',
          'Brazilian Taj Mahal and Mont Blanc natural quartzite for high-traffic islands',
          'Ultra-compact Dekton & Neolith porcelain for seamless flush induction hobs',
          'Mitred 60mm–100mm waterfall island drops and integrated stone drainage flutes',
        ],
      },
      {
        id: 'spec-appliances',
        indexNumber: '03.',
        title: 'Appliances, Brassware & Lighting',
        subtitle: 'Integrated culinary technology paired with warm architectural light.',
        items: [
          'Authorised specification partner for Gaggenau, Miele, and Sub-Zero Wolf',
          'Quooker Flex & Fusion boiling, chilled, and sparkling tapware in aged brass',
          'Recessed 2700K high-CRI linear LED task lighting inside pantries & plinths',
          'Downdraft induction and acoustic-baffled ceiling extraction systems',
        ],
      },
    ],
    leadTime: '10–14 weeks from final sign-off',
    warranty: '10-year cabinetry and installation guarantee',
    ctaLabel: 'Discuss a Bespoke Kitchen',
    ctaHref: '/contact',
  },
  {
    id: 'service-kitchen-collections',
    slug: 'kitchen-collections',
    title: 'Kitchen Collections',
    shortLabel: 'Kitchen Collections',
    kicker: 'Curated Cabinetry Systems',
    summary:
      'Signature Modern, In-Frame Shaker, and True Handleless ranges tailored to your floorplan.',
    description:
      'Our curated kitchen collections offer architectural clarity and rapid customisation without compromising material quality. Choose from slimline British Shaker profiles, recessed-channel handleless systems, or fluted timber monoliths—each configurable across dozens of matte lacquers, veneers, and stone worktops.',
    heroImageUrl: MEDIA_ASSETS.kitchens.classicCashmereShaker.url,
    heroImageAlt: MEDIA_ASSETS.kitchens.classicCashmereShaker.alt,
    galleryImages: [
      MEDIA_ASSETS.kitchens.classicCashmereShaker,
      MEDIA_ASSETS.kitchens.architecturalCharcoal,
      MEDIA_ASSETS.kitchens.heroCalacattaWalnut,
    ],
    features: [
      'Precision-engineered Modern, Shaker, and Handleless door architectures',
      'Blum Legrabox and solid timber soft-close internal systems',
      'Custom colour-matching to Farrow & Ball, Little Greene, or NCS palettes',
      'Curated appliance packages with Gaggenau, Sub-Zero Wolf, and Quooker',
    ],
    finishes: [
      { name: 'Warm Alabaster Matte', tone: 'Neutral Lacquer', hexPreview: '#EFECE6' },
      { name: 'Architectural Charcoal', tone: 'Deep Neutral', hexPreview: '#262523' },
      { name: 'Limed Stone Oak', tone: 'Natural Grain', hexPreview: '#B8A68E' },
      { name: 'Patinated Bronze', tone: 'Metal Accent', hexPreview: '#7A6248' },
    ],
    specifications: [
      {
        id: 'spec-collections-doors',
        indexNumber: '01.',
        title: 'Door Architectures',
        subtitle: 'Three disciplined profiles adaptable to period and modern homes.',
        items: [
          'Traditional 22mm solid ash in-frame Shaker joinery',
          'True handleless J-profile & Gola brass channel cabinetry',
          'Quarter-sawn fluted timber and bookmatched veneer slabs',
        ],
      },
    ],
    leadTime: '8–10 weeks from technical survey',
    warranty: '10-year manufacturer & workmanship guarantee',
    ctaLabel: 'Compare Kitchen Ranges',
    ctaHref: '/kitchen-collections',
  },
  {
    id: 'service-fitted-wardrobes',
    slug: 'fitted-wardrobes',
    title: 'Fitted Wardrobes & Dressing Rooms',
    shortLabel: 'Fitted Wardrobes',
    kicker: 'Private Joinery',
    summary:
      'Floor-to-ceiling wardrobes, walk-in dressing rooms, and bespoke library cabinetry.',
    description:
      'Designed to maximise every centimetre of awkward eaves, alcoves, and master suites, our fitted wardrobes bring calm visual order to private living spaces. Internal configurations are tailored to your wardrobe—from suede-lined watch drawers and illuminated shoe galleries to linen-textured doors and fluted glass vitrines.',
    heroImageUrl: MEDIA_ASSETS.wardrobes.europeanOakDressingRoom.url,
    heroImageAlt: MEDIA_ASSETS.wardrobes.europeanOakDressingRoom.alt,
    galleryImages: [
      MEDIA_ASSETS.wardrobes.europeanOakDressingRoom,
      MEDIA_ASSETS.showroom.studioSampleTable,
    ],
    features: [
      'Full-height floor-to-ceiling scribing with zero dust gaps',
      'Sensor-activated warm 2700K recessed LED hanging & shelf lighting',
      'Bespoke linen-textured, fluted oak, and bronze-mirror door fronts',
      'Suede-lined jewellery islands, tie trays, and pull-out trouser racks',
    ],
    finishes: [
      { name: 'Natural European Oak', tone: 'Timber Veneer', hexPreview: '#B5946D' },
      { name: 'Woven Oatmeal Linen', tone: 'Textured Finish', hexPreview: '#D8CFC2' },
      { name: 'Bronzed Mirror Glass', tone: 'Reflective', hexPreview: '#6E5F54' },
      { name: 'Knurled Solid Brass', tone: 'Hardware', hexPreview: '#B89768' },
    ],
    specifications: [
      {
        id: 'spec-wardrobe-doors',
        indexNumber: '01.',
        title: 'Hinged & Sliding Door Systems',
        subtitle: 'Architectural door profiles tailored to bedroom geometry and ceiling height.',
        items: [
          'Full-height floor-to-ceiling hinged doors with concealed soft-close hinges',
          'Precision floor-to-ceiling sliding & pocket door tracks for compact suites',
          'Quarter-sawn walnut, European oak, woven linen, and matte satin lacquers',
          'Fluted reeded glass and warm bronzed architectural mirror vitrine panels',
        ],
      },
      {
        id: 'spec-wardrobe-internals',
        indexNumber: '02.',
        title: 'Tailored Internal Architecture',
        subtitle: 'Configured around your exact garment, accessory, and footwear collection.',
        items: [
          'Double & full-length hanging zones with solid brushed brass oval rails',
          'Velvet and Alcantara-lined watch, jewellery, and eyewear compartments',
          'Pull-out cedar trouser racks, linen hampers, and angled shoe galleries',
          'Central dressing islands with glass display tops and concealed sockets',
        ],
      },
      {
        id: 'spec-wardrobe-lighting',
        indexNumber: '03.',
        title: 'Integrated Lighting & Carpentry Scribing',
        subtitle: 'Warm tactile illumination paired with seamless built-in installation.',
        items: [
          'Door-activated 2700K high-CRI recessed linear LED hanging & shelf lighting',
          'Custom scribing into period cornices, sloped loft eaves, and chimney alcoves',
          'Integrated vanity dressing tables with concealed mirror demisters & power',
        ],
      },
    ],
    leadTime: '6–8 weeks from laser measurement',
    warranty: '10-year joinery guarantee',
    ctaLabel: 'Design Your Wardrobe',
    ctaHref: '/contact',
  },
  {
    id: 'service-flooring',
    slug: 'flooring',
    title: 'Architectural Timber & Stone Flooring',
    shortLabel: 'Flooring',
    kicker: 'Foundational Surfaces',
    summary:
      'Wide-plank European oak, herringbone & chevron parquet, and architectural LVT engineered for underfloor heating.',
    description:
      'A room’s quiet authority begins underfoot. We supply and install multi-layered engineered European oak planks, classic chevron and herringbone parquet, architectural luxury vinyl tiles (LVT), and honed natural stone—each colour-matched to your joinery and engineered for full compatibility with wet underfloor heating systems.',
    heroImageUrl: MEDIA_ASSETS.flooring.herringboneOakParquet.url,
    heroImageAlt: MEDIA_ASSETS.flooring.herringboneOakParquet.alt,
    galleryImages: [
      MEDIA_ASSETS.flooring.herringboneOakParquet,
      MEDIA_ASSETS.showroom.studioSampleTable,
    ],
    features: [
      'Subfloor moisture testing, self-levelling screeds, and acoustic underlays',
      'Herringbone, French chevron, 260mm wide oak planks, and architectural LVT',
      'Custom UV-cured hardwax oil finishes in bespoke warm tones',
      'Full thermal testing for hydronic and electric underfloor heating compatibility',
    ],
    finishes: [
      { name: 'Honeyed European Herringbone', tone: 'Brushed Oak', hexPreview: '#B89368' },
      { name: 'Raw Chalked Wide Plank', tone: 'Pale Timber', hexPreview: '#CFC3B0' },
      { name: 'Fumed Dark Parquet', tone: 'Smoked Oak', hexPreview: '#58483B' },
      { name: 'Architectural Stone LVT', tone: 'Warm Limestone', hexPreview: '#DCD6CA' },
    ],
    specifications: [
      {
        id: 'spec-flooring-timber',
        indexNumber: '01.',
        title: 'Engineered Oak & Parquet Systems',
        subtitle: 'Dimensionally stable boards crafted for British architectural homes.',
        items: [
          '15mm to 20mm engineered boards with birch ply cores and 4mm–6mm oak wear layers',
          'Classic 90-degree herringbone, 45-degree French chevron, and 260mm wide planks',
          'Bespoke on-site or factory-cured low-VOC hardwax oil tones',
        ],
      },
      {
        id: 'spec-flooring-lvt',
        indexNumber: '02.',
        title: 'Architectural LVT & Natural Stone',
        subtitle: 'High-durability mineral and timber-grain surfaces for busy living zones.',
        items: [
          'Commercial-grade textured architectural LVT in limestone and smoked oak tones',
          'Honed Belgian bluestone and Jura limestone slabs for boot rooms & kitchens',
          'Flush solid brass transition strips between timber, stone, and carpeted rooms',
        ],
      },
      {
        id: 'spec-flooring-subfloor',
        indexNumber: '03.',
        title: 'Acoustic Underlay & Underfloor Heating',
        subtitle: 'Rigorous technical preparation ensuring silent, flat longevity.',
        items: [
          'Digital hygrometer moisture testing and epoxy damp-proof membranes',
          'Self-levelling latex screeds and high-density acoustic sound-reduction mats',
          'Low-tog thermal performance engineered for wet & electric underfloor heating',
        ],
      },
    ],
    leadTime: '3–5 weeks supply and installation',
    warranty: '25-year structural timber & 5-year installation warranty',
    ctaLabel: 'Request Flooring Samples',
    ctaHref: '/contact',
  },
];

export const kitchensPageCopy: ServicePageCopy = {
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Bespoke Kitchens' },
  ],
  overviewKicker: 'Design Philosophy',
  overviewTitle: 'Tailored to How Your Residence Lives & Cooks',
  highlightsLabel: 'Included in Every Commission',
  leadTimeLabel: 'Typical Lead Time',
  warrantyLabel: 'Guarantee',
  specsKicker: 'Cabinetry, Stone & Appliances',
  specsTitle: 'Material & Technical Specifications',
  specsSubtitle:
    'Every drawer runner, stone mitre, and concealed hinge is specified for silent precision and enduring tactility.',
  finishesTitle: 'Signature Palette & Finishes',
  relatedProjectsKicker: 'Completed Commissions',
  relatedProjectsTitle: 'Bespoke Kitchens in Practice',
  relatedProjectsSubtitle:
    'Explore recent residential kitchens crafted across Chelsea, Richmond, Hampstead, and Surrey.',
  secondaryCtaLabel: 'Explore Kitchen Collections',
  secondaryCtaHref: '/kitchen-collections',
};

export const fittedWardrobesPageCopy: ServicePageCopy = {
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Fitted Wardrobes' },
  ],
  overviewKicker: 'Private Sanctuary Joinery',
  overviewTitle: 'Architectural Wardrobes & Walk-In Dressing Rooms',
  highlightsLabel: 'Crafted Into Every Wardrobe',
  leadTimeLabel: 'Typical Lead Time',
  warrantyLabel: 'Guarantee',
  specsKicker: 'Doors, Internals & Illumination',
  specsTitle: 'Joinery & Interior Specifications',
  specsSubtitle:
    'Designed around your exact room proportions, garment mix, and tactile finish preferences.',
  finishesTitle: 'Curated Timber, Linen & Hardware Finishes',
  relatedProjectsKicker: 'Completed Dressing Suites',
  relatedProjectsTitle: 'Fitted Wardrobe Commissions',
  relatedProjectsSubtitle:
    'Explore recent walk-in dressing rooms and bespoke bedroom storage crafted across London and Surrey.',
  secondaryCtaLabel: 'View All Portfolio Projects',
  secondaryCtaHref: '/projects',
};

export const flooringPageCopy: ServicePageCopy = {
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Luxury Flooring' },
  ],
  overviewKicker: 'Architectural Foundations',
  overviewTitle: 'European Oak, Herringbone Parquet & Architectural Surfaces',
  highlightsLabel: 'Technical & Material Standards',
  leadTimeLabel: 'Supply & Installation',
  warrantyLabel: 'Guarantee',
  specsKicker: 'Timber, LVT & Subfloor Engineering',
  specsTitle: 'Flooring & Subfloor Specifications',
  specsSubtitle:
    'Every floor is engineered for thermal stability over underfloor heating and acoustic stillness underfoot.',
  finishesTitle: 'Curated Timber & Surface Swatches',
  relatedProjectsKicker: 'Completed Installations',
  relatedProjectsTitle: 'Flooring Projects in Practice',
  relatedProjectsSubtitle:
    'See how our herringbone parquet and wide-plank oak floors unite open-plan residences.',
  secondaryCtaLabel: 'View All Portfolio Projects',
  secondaryCtaHref: '/projects',
};

export const kitchenCollectionsPageCopy: CollectionsPageCopy = {
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Kitchens', href: '/kitchens' },
    { label: 'Kitchen Collections' },
  ],
  kicker: 'Signature Cabinetry Ranges',
  title: 'Curated Kitchen Collections',
  subtitle:
    'Filter our architectural door profiles—from British In-Frame Shaker joinery to True Handleless monoliths and fluted timber contemporary systems.',
  heroImageUrl: MEDIA_ASSETS.kitchens.classicCashmereShaker.url,
  heroImageAlt: MEDIA_ASSETS.kitchens.classicCashmereShaker.alt,
  allFilterLabel: 'All Collections',
  styleLabels: {
    Shaker: 'Classic Shaker',
    Handleless: 'Modern Handleless',
    Modern: 'Architectural Contemporary',
  },
  doorProfileLabel: 'Door Profile',
  finishesLabel: 'Curated Finishes',
  hardwareLabel: 'Hardware & Channels',
  worktopsLabel: 'Recommended Stone Pairings',
  enquireCtaLabel: 'Enquire About This Range',
  enquireCtaHref: '/contact',
  emptyStateMessage: 'No kitchen ranges match the selected style filter.',
};

export const kitchenRangesData: KitchenRange[] = [
  {
    id: 'range-belgravia-shaker',
    slug: 'belgravia-in-frame-shaker',
    name: 'The Belgravia In-Frame',
    style: 'Shaker',
    tagline: 'Heritage British proportion with razor-thin beaded frames',
    description:
      'Hand-finished solid ash in-frame doors featuring a crisp 65mm stile and traditional butt hinges. Designed for period townhouses and country homes seeking understated architectural permanence.',
    imageUrl: MEDIA_ASSETS.kitchens.classicCashmereShaker.url,
    imageAlt: MEDIA_ASSETS.kitchens.classicCashmereShaker.alt,
    doorProfile: '22mm solid ash in-frame Shaker with cockbead detail',
    availableFinishes: [
      { name: 'Cashmere Stone', tone: 'Matte Paint', hexPreview: '#D8D0C3' },
      { name: 'Warm Alabaster', tone: 'Matte Paint', hexPreview: '#EFECE6' },
      { name: 'Sage Mist', tone: 'Muted Green', hexPreview: '#8E9484' },
    ],
    hardwareOptions: [
      'Unlacquered Aged Brass Cup & Bar Pulls',
      'Hand-Turned Satin Bronze Knobs',
    ],
    worktopPairings: ['Taj Mahal Honed Quartzite', 'Carrara Gioia Marble'],
    startingGuidePrice: 'From £38,000 installed',
  },
  {
    id: 'range-walton-handleless',
    slug: 'walton-true-handleless',
    name: 'The Walton Handleless',
    style: 'Handleless',
    tagline: 'Monolithic stone islands paired with recessed shadow-gap channels',
    description:
      'Precision-engineered true handleless architecture featuring uninterrupted horizontal lines, integrated brass Gola channels, and pocket-door appliance banks.',
    imageUrl: MEDIA_ASSETS.kitchens.architecturalCharcoal.url,
    imageAlt: MEDIA_ASSETS.kitchens.architecturalCharcoal.alt,
    doorProfile: '20mm anti-fingerprint velvet matte lacquer with J-profile channel',
    availableFinishes: [
      { name: 'Deep Charcoal', tone: 'Super Matte', hexPreview: '#232220' },
      { name: 'Smoked Oak Veneer', tone: 'Vertical Grain', hexPreview: '#4C3E34' },
      { name: 'Soft Clay', tone: 'Super Matte', hexPreview: '#C7BFB4' },
    ],
    hardwareOptions: [
      'Recessed Brushed Brass Channel Rail',
      'Anodised Black Shadow-Gap Grip',
    ],
    worktopPairings: ['Calacatta Viola Marble', 'Dekton Laurent Porcelain'],
    startingGuidePrice: 'From £34,000 installed',
  },
  {
    id: 'range-chelsea-modern',
    slug: 'chelsea-fluted-modern',
    name: 'The Chelsea Fluted Modern',
    style: 'Modern',
    tagline: 'Sculptural ribbed walnut joinery and waterfall marble geometry',
    description:
      'An architectural modern kitchen celebrating tactile timber craft. Quarter-sawn fluted walnut drawer fronts wrap seamlessly around mitred Calacatta stone islands.',
    imageUrl: MEDIA_ASSETS.kitchens.heroCalacattaWalnut.url,
    imageAlt: MEDIA_ASSETS.kitchens.heroCalacattaWalnut.alt,
    doorProfile: '22mm solid fluted American walnut & slab micro-shaker tall units',
    availableFinishes: [
      { name: 'Fluted American Walnut', tone: 'Natural Oil', hexPreview: '#6B4C35' },
      { name: 'Warm Travertine Lacquer', tone: 'Mineral Matte', hexPreview: '#DDD5C7' },
      { name: 'Brushed Bronze Metallic', tone: 'Liquid Metal', hexPreview: '#8B704D' },
    ],
    hardwareOptions: [
      'Concealed Push-to-Open & Mitred Edge Pulls',
      'Custom Milled Solid Brass Tab Handles',
    ],
    worktopPairings: ['Calacatta Gold Waterfall Marble', 'Brushed Stainless Steel'],
    startingGuidePrice: 'From £44,000 installed',
  },
  {
    id: 'range-richmond-micro-shaker',
    slug: 'richmond-slim-shaker',
    name: 'The Richmond Slim Shaker',
    style: 'Shaker',
    tagline: 'A transitional bridge between classic joinery and modern minimalism',
    description:
      'Featuring a refined 18mm micro-frame perimeter, the Richmond pairs effortlessly with contemporary open-plan extensions while honouring traditional architectural proportions.',
    imageUrl: MEDIA_ASSETS.showroom.studioSampleTable.url,
    imageAlt: MEDIA_ASSETS.showroom.studioSampleTable.alt,
    doorProfile: '20mm slim-stiles solid oak & matte lacquered ash',
    availableFinishes: [
      { name: 'Natural European Oak', tone: 'Clear Matt', hexPreview: '#B8976C' },
      { name: 'Pebble Grey', tone: 'Satin Lacquer', hexPreview: '#BEB9B0' },
      { name: 'Espresso Oak', tone: 'Stained Timber', hexPreview: '#3D312A' },
    ],
    hardwareOptions: [
      'Slender Knurled Brass T-Bars',
      'Cast Pewter Architectural Handles',
    ],
    worktopPairings: ['Honed Silestone Ethereal Glow', 'Pietra Grey Marble'],
    startingGuidePrice: 'From £32,000 installed',
  },
  {
    id: 'range-kensington-monolith',
    slug: 'kensington-handleless-monolith',
    name: 'The Kensington Monolith',
    style: 'Handleless',
    tagline: 'Whisper-quiet architectural minimalism for open-plan living',
    description:
      'Designed to recede calmly into living and dining spaces, the Kensington Monolith conceals extraction, refrigeration, and coffee stations behind full-height flush doors.',
    imageUrl: MEDIA_ASSETS.kitchens.architecturalCharcoal.url,
    imageAlt: MEDIA_ASSETS.kitchens.architecturalCharcoal.alt,
    doorProfile: '19mm laser-edged ultra-matte door with servo-drive tall units',
    availableFinishes: [
      { name: 'Mineral Graphite', tone: 'Ultra Matte', hexPreview: '#302F2D' },
      { name: 'Alabaster Silk', tone: 'Ultra Matte', hexPreview: '#F4F1EA' },
      { name: 'Fumed Eucalyptus', tone: 'Bookmatched Veneer', hexPreview: '#5A4A3E' },
    ],
    hardwareOptions: [
      'Integrated Colour-Matched Channel Profile',
      'Electronic Servo-Drive Touch Release',
    ],
    worktopPairings: ['Neolith Estatuario', 'Honed Absolute Black Granite'],
    startingGuidePrice: 'From £36,500 installed',
  },
  {
    id: 'range-mayfair-modern-oak',
    slug: 'mayfair-architectural-modern',
    name: 'The Mayfair Architectural',
    style: 'Modern',
    tagline: 'Clean slab timber planes balanced with luminous stone and brass',
    description:
      'Continuous horizontal timber grain matched across every door and drawer front, punctuated by backlit fluted glass display dressers and solid brass plinth detailing.',
    imageUrl: MEDIA_ASSETS.kitchens.heroCalacattaWalnut.url,
    imageAlt: MEDIA_ASSETS.kitchens.heroCalacattaWalnut.alt,
    doorProfile: '21mm continuous-grain veneer slab with solid timber lipping',
    availableFinishes: [
      { name: 'Quarter-Sawn Walnut', tone: 'Hand-Oiled', hexPreview: '#5F432F' },
      { name: 'Limed White Oak', tone: 'Raw Timber', hexPreview: '#CBB89D' },
      { name: 'Warm Greige', tone: 'Silk Lacquer', hexPreview: '#C2BBB0' },
    ],
    hardwareOptions: [
      'Fluted Brass Edge Pulls',
      'Minimalist Recessed Finger Grips',
    ],
    worktopPairings: ['Patagonia Quartzite', 'Calacatta Lincoln Marble'],
    startingGuidePrice: 'From £41,000 installed',
  },
];
