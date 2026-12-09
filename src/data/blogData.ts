import type { BlogPageCopy, BlogPost } from '@/types/content';
import { MEDIA_ASSETS } from '@/data/media';

export const blogData: BlogPost[] = [
  {
    id: 'blog-marble-vs-quartzite',
    slug: 'calacatta-marble-vs-honed-quartzite-for-luxury-kitchens',
    title: 'Calacatta Marble vs. Honed Quartzite: Choosing the Right Stone Island',
    excerpt:
      'A practical material guide to veining, porosity, patina, and edge profiling when specifying natural stone for a hardworking kitchen island.',
    content: [
      'A monolithic stone island often defines the visual weight of an open-plan kitchen, yet selecting between Italian Calacatta marble and Brazilian quartzite requires balancing aesthetic character against how you genuinely cook and entertain.',
      'True marble rewards homeowners who appreciate natural patina. Over years of family meals, a honed finish develops a soft, lived-in lustre rather than looking worn—particularly when sealed properly during installation and wiped with pH-neutral stone care.',
      'For high-traffic preparation islands where citrus, wine, and espresso are constant companions, honed Taj Mahal or Mont Blanc quartzite delivers comparable creamy warmth and delicate veining with substantially higher scratch and acid resistance.',
      'During showroom appointments at Walton Street, we encourage clients to inspect full-scale slabs under both natural daylight and warm 2700K task lighting before committing to edge details such as mitred waterfall drops or soft pencil-round profiles.',
    ],
    publishedAt: '18 February 2026',
    category: 'Materials & Stone',
    author: {
      name: 'Oliver Bennett',
      role: 'Design Director',
    },
    readTime: '5 min read',
    coverImageUrl: MEDIA_ASSETS.kitchens.heroCalacattaWalnut.url,
    coverImageAlt: MEDIA_ASSETS.kitchens.heroCalacattaWalnut.alt,
  },
  {
    id: 'blog-shaker-vs-handleless',
    slug: 'in-frame-shaker-or-true-handleless-architectural-fit',
    title: 'In-Frame Shaker or True Handleless: Matching Cabinetry to Architecture',
    excerpt:
      'How ceiling heights, natural window light, and room proportions inform whether classic joinery or minimalist recessed profiles belong in your home.',
    content: [
      'One of the earliest decisions in any kitchen commission is choosing between the tactile depth of British in-frame Shaker cabinetry and the crisp plane of a true handleless system.',
      'Period townhouses in Richmond, Kensington, or Chelsea often feature tall corniced ceilings, sash windows, and chimney breasts that naturally call for framed joinery. Slim 18mm to 22mm Shaker rails echo architectural panelling without overpowering modern open-plan extensions.',
      'Conversely, contemporary rear extensions with structural glazing and minimal sightlines often benefit from handleless cabinetry. Without protruding handles, wall-to-wall larder banks read almost like architectural wall panelling, keeping sightlines calm from the living area.',
      'Increasingly, our studio pairs both languages thoughtfully—combining a clean handleless tall appliance wall with a crafted fluted timber or framed island in the centre of the room.',
    ],
    publishedAt: '04 February 2026',
    category: 'Kitchen Architecture',
    author: {
      name: 'Amelia Thornton',
      role: 'Senior Kitchen Architect',
    },
    readTime: '4 min read',
    coverImageUrl: MEDIA_ASSETS.kitchens.classicCashmereShaker.url,
    coverImageAlt: MEDIA_ASSETS.kitchens.classicCashmereShaker.alt,
  },
  {
    id: 'blog-dressing-room-lighting',
    slug: 'designing-calm-dressing-rooms-and-fitted-wardrobes',
    title: 'The Quiet Luxury of Integrated Lighting in Fitted Dressing Rooms',
    excerpt:
      'Why 2700K recessed linear lighting, breathable linen textures, and tailored drawer dividers transform daily routines.',
    content: [
      'A bespoke dressing room should feel restorative at seven in the morning and calm late at night. Achieving that atmosphere depends far more on proportion, tactile interior finishes, and concealed lighting than on ornamental mouldings.',
      'Rather than relying on harsh overhead downlights that cast shadows inside deep cabinetry, we mill recessed channels directly into vertical oak uprights and beneath floating shelves, paired with high-CRI 2700K LED strips that render fabric colours faithfully.',
      'Door-activated sensors mean wardrobes illuminate gently the moment you open them, while suede-lined watch trays, cedar shoe drawers, and full-height bronzed mirrors ensure every object has an intentional place.',
    ],
    publishedAt: '19 January 2026',
    category: 'Bespoke Joinery',
    author: {
      name: 'Sophia Mercer',
      role: 'Head of Interior Joinery',
    },
    readTime: '4 min read',
    coverImageUrl: MEDIA_ASSETS.wardrobes.europeanOakDressingRoom.url,
    coverImageAlt: MEDIA_ASSETS.wardrobes.europeanOakDressingRoom.alt,
  },
  {
    id: 'blog-herringbone-underfloor-heating',
    slug: 'specifying-european-oak-herringbone-with-underfloor-heating',
    title: 'Specifying European Oak Herringbone Over Underfloor Heating',
    excerpt:
      'Essential technical guidance on engineered board thickness, birch ply cores, moisture acclimatisation, and thermal flow.',
    content: [
      'Timber flooring and hydronic underfloor heating work harmoniously together when the board construction and subfloor preparation are specified correctly from day one.',
      'Solid timber planks are prone to seasonal cupping over heated screeds. Instead, we specify multi-layered engineered European oak—typically 15mm to 20mm thick with a cross-laminated birch plywood core and a 4mm to 6mm solid oak wear layer.',
      'Equally critical is patience during commissioning: screeds must complete a full gradual heat-up and cool-down cycle and pass calibrated hygrometer moisture tests before a single herringbone block is bonded.',
      'When specified and installed properly, wide-plank or parquet timber flooring maintains steady radiant warmth while anchoring open-plan kitchens and living rooms in timeless natural grain.',
    ],
    publishedAt: '08 January 2026',
    category: 'Flooring & Technical',
    author: {
      name: 'Daniel Whitaker',
      role: 'Flooring & Technical Lead',
    },
    readTime: '6 min read',
    coverImageUrl: MEDIA_ASSETS.flooring.herringboneOakParquet.url,
    coverImageAlt: MEDIA_ASSETS.flooring.herringboneOakParquet.alt,
  },
];

export const blogPageCopy: BlogPageCopy = {
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Journal & Blog' },
  ],
  kicker: 'Design Journal',
  title: 'Notes on Architecture, Materiality & Craft',
  subtitle:
    'Technical guides, stone comparisons, and architectural reflections from our Walton Street kitchen, joinery, and flooring studio.',
  heroImageUrl: MEDIA_ASSETS.showroom.studioSampleTable.url,
  heroImageAlt: MEDIA_ASSETS.showroom.studioSampleTable.alt,
  allFilterLabel: 'All Articles',
  readArticleLabel: 'Read Article',
  emptyStateMessage: 'No articles match the selected topic.',
  detailLabels: {
    journalBreadcrumbLabel: 'Journal & Blog',
    backToJournalLabel: 'Back to All Articles',
    writtenByLabel: 'Written by',
    relatedKicker: 'Continue Reading',
    relatedTitle: 'Further Studio Notes',
  },
};
