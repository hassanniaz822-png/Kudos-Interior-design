/**
 * Centralized media registry for Kudos Interior Designs.
 * All image paths live in one location so they can be swapped seamlessly
 * with PostgreSQL CMS asset URLs or external CDN endpoints in the future.
 */
export const MEDIA_ASSETS = {
  kitchens: {
    heroCalacattaWalnut: {
      url: '/images/hero-bespoke-kitchen.jpg',
      alt: 'Bespoke fluted walnut kitchen with a waterfall Calacatta marble island and brushed brass tapware',
    },
    classicCashmereShaker: {
      url: '/images/kitchen-classic-shaker.jpg',
      alt: 'British in-frame Shaker kitchen in soft cashmere cabinetry with honed quartzite worktops',
    },
    architecturalCharcoal: {
      url: '/images/kitchen-architectural-dark.jpg',
      alt: 'Contemporary handleless kitchen in matte charcoal and smoked oak with veined marble splashback',
    },
  },
  wardrobes: {
    europeanOakDressingRoom: {
      url: '/images/wardrobe-bespoke-oak.jpg',
      alt: 'Floor-to-ceiling fitted dressing room in natural European oak, linen panels, and recessed warm lighting',
    },
  },
  flooring: {
    herringboneOakParquet: {
      url: '/images/flooring-herringbone-oak.jpg',
      alt: 'Engineered European oak herringbone parquet flooring in a sunlit minimalist living room',
    },
  },
  showroom: {
    studioSampleTable: {
      url: '/images/showroom-design-studio.jpg',
      alt: 'Kudos Interior Designs showroom featuring a travertine sample table, natural stone swatches, and oak joinery',
    },
  },
} as const;
