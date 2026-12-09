import type { AboutContent } from '@/types/content';
import { MEDIA_ASSETS } from '@/data/media';

export const aboutData: AboutContent = {
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'About Us' },
  ],
  kicker: 'Our Heritage & Studio',
  headline: 'Crafting Calm, Enduring Interiors Across Britain Since 2008',
  introParagraph:
    'Kudos Interior Designs is an independent British kitchen, joinery, and flooring studio uniting architectural space planning with master-led craftsmanship.',
  heroImageUrl: MEDIA_ASSETS.showroom.studioSampleTable.url,
  heroImageAlt: MEDIA_ASSETS.showroom.studioSampleTable.alt,
  heritage: {
    kicker: 'Studio Heritage',
    title: 'Built Around Material Longevity',
    establishedYear: 'Est. 2008 · London',
    paragraphs: [
      'Over eighteen years of residential commissions across London, Surrey, and the Home Counties, our philosophy has remained steady: true luxury is quiet, tactile, and built to outlast fleeting trends.',
      'Rather than operating as a high-turnover showroom, our designers work closely with a limited number of private homeowners and architects each year—allowing unhurried material curation, rigorous technical detailing, and immaculate site installation.',
      'From structural timber beams and bespoke stone islands to custom-oiled European oak flooring, our work honours the architectural integrity of every residence we enter.',
    ],
    metrics: [
      { value: '18+ Years', label: 'British Design Heritage' },
      { value: '420+', label: 'Residences Completed' },
      { value: '10 Years', label: 'Joinery Guarantee' },
    ],
    imageUrl: MEDIA_ASSETS.kitchens.heroCalacattaWalnut.url,
    imageAlt: MEDIA_ASSETS.kitchens.heroCalacattaWalnut.alt,
    secondaryImageUrl: MEDIA_ASSETS.wardrobes.europeanOakDressingRoom.url,
    secondaryImageAlt: MEDIA_ASSETS.wardrobes.europeanOakDressingRoom.alt,
  },
  values: {
    kicker: 'Our Craftsmanship Principles',
    title: 'Four Pillars Behind Every Commission',
    subtitle:
      'Every kitchen, dressing room, and floor is guided by four enduring standards of British interior architecture.',
    items: [
      {
        id: 'val-architecture',
        indexNumber: '01',
        title: 'Architecture Before Ornament',
        description:
          'We begin with circulation, sightlines, daylight, and ergonomic workflow before selecting door profiles or hardware.',
      },
      {
        id: 'val-provenance',
        indexNumber: '02',
        title: 'Honest Material Provenance',
        description:
          'Solid European oak, American walnut, FSC-certified birch carcasses, and natural stone slabs chosen in person for tonal harmony.',
      },
      {
        id: 'val-tolerances',
        indexNumber: '03',
        title: 'Sub-Millimetre Site Execution',
        description:
          'Every project is laser-surveyed and fitted by specialist in-house joiners and floor layers accountable to your designer.',
      },
      {
        id: 'val-aftercare',
        indexNumber: '04',
        title: 'Decade-Long Aftercare',
        description:
          'We stand behind every hinge, worktop, and oiled oak plank with a 10-year workmanship guarantee and ongoing care guidance.',
      },
    ],
  },
  process: {
    kicker: 'How We Work',
    title: 'From Initial Conversation to Handover',
    subtitle:
      'A structured four-stage architectural workflow designed to keep your renovation calm, transparent, and predictable.',
    steps: [
      {
        stepNumber: '01',
        title: 'Private Showroom Consultation',
        duration: 'Weeks 1–2',
        description:
          'Meet your senior designer at Walton Street to review architectural plans, lifestyle priorities, and physical timber, stone, and brass swatches.',
      },
      {
        stepNumber: '02',
        title: 'Spatial Design & 3D Visualisation',
        duration: 'Weeks 3–5',
        description:
          'We present tailored floorplans, elevations, lighting layouts, and transparent itemised specifications refined around your feedback.',
      },
      {
        stepNumber: '03',
        title: 'Laser Survey & Workshop Crafting',
        duration: 'Weeks 6–14',
        description:
          'Following precision laser measurement on site, your cabinetry is handcrafted in our partner workshops while full MEP drawings guide your builder.',
      },
      {
        stepNumber: '04',
        title: 'Master Installation & Stone Templating',
        duration: 'Weeks 15–17',
        description:
          'Our installation team fits cabinetry and flooring, templates and installs natural stone worktops, commissions appliances, and completes final sign-off.',
      },
    ],
  },
  showroom: {
    kicker: 'The Design Studio',
    title: 'Visit the Walton Street Showroom',
    subtitle: 'Private Appointments & Material Library',
    description:
      'Step inside our Chelsea studio to experience working bespoke kitchens, full-height fitted wardrobe joinery, and our curated library of over 120 natural stone, timber, and brass finishes.',
    highlights: [
      'Working Gaggenau, Sub-Zero Wolf, and Quooker installations',
      'Full-size Calacatta, quartzite, and travertine sample plinths',
      'Over 40 European oak plank & herringbone parquet panels',
      'Complimentary initial floorplan review for active renovations',
    ],
    addressLabel: 'Showroom Address',
    hoursLabel: 'Opening Hours',
    contactLabel: 'Direct Enquiries',
    imageUrl: MEDIA_ASSETS.showroom.studioSampleTable.url,
    imageAlt: MEDIA_ASSETS.showroom.studioSampleTable.alt,
    appointmentCtaLabel: 'Book a Showroom Visit',
    appointmentCtaHref: '/contact',
  },
};
