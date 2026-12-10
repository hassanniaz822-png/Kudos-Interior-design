import type { AboutContent } from '@/types/content';
import { MEDIA_ASSETS } from '@/data/media';

export const aboutData: AboutContent = {
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'About Us' },
  ],
  kicker: 'Luxury German Kitchens',
  headline: 'Creative Kitchens & Fitted Wardrobe Solutions',
  introParagraph:
    'Kudos Interior Designs brings 41 years of unwavering expertise in German kitchens, traditional English kitchens, bespoke fitted wardrobes, and flooring from our North Harrow showroom.',
  heroImageUrl: MEDIA_ASSETS.showroom.harrowShowroomMain.url,
  heroImageAlt: MEDIA_ASSETS.showroom.harrowShowroomMain.alt,
  heritage: {
    kicker: '41 years of unwavering expertise',
    title: 'Creative Kitchens & Fitted Wardrobe Solutions',
    establishedYear: 'North Harrow · HA2 7SR',
    paragraphs: [
      'Your kitchen is an expression of who you are, and its design should match your lifestyle. Whether you have traditional tastes or desire a modern feel, we can design and deliver your dream kitchen to suit any purpose.',
      'From sleek German handleless kitchens and classic English Shaker styles to custom fitted wardrobes, loft storage solutions, and European engineered wood flooring, we oversee your project from initial planning to final installation.',
      'Visit our North Harrow showroom at 59 Station Road, HA2 7SR to explore live kitchen displays, finishes, quartz worktops, and wardrobe internals with our design team.',
    ],
    metrics: [
      { value: '41 Years', label: 'Unwavering Expertise' },
      { value: '10 Years', label: 'Wardrobe German Hinge Guarantee' },
      { value: '50+', label: 'Wardrobe Internal Layouts' },
    ],
    imageUrl: MEDIA_ASSETS.hero.slide1HeartOfHome.url,
    imageAlt: MEDIA_ASSETS.hero.slide1HeartOfHome.alt,
    secondaryImageUrl: MEDIA_ASSETS.wardrobes.bespokeFittedMain.url,
    secondaryImageAlt: MEDIA_ASSETS.wardrobes.bespokeFittedMain.alt,
  },
  values: {
    kicker: 'Why choose us',
    title: 'We work to an extremely high standard of customer satisfaction',
    subtitle:
      'Every project is built around full-service accountability, genuine material choice, and tailored precision.',
    items: [
      {
        id: 'val-full-service',
        indexNumber: '01',
        title: 'Full service',
        description:
          'Not sure where to start? Let us help. We can handle all aspects of your kitchen remodelling from removal to new installation.',
      },
      {
        id: 'val-wide-range',
        indexNumber: '02',
        title: 'Wide range',
        description:
          'Discover an extensive collection of kitchen designs, fitted wardrobes, and flooring solutions that cater to every taste and lifestyle.',
      },
      {
        id: 'val-bespoke',
        indexNumber: '03',
        title: 'Bespoke',
        description:
          'Specialize in creating one-of-a-kind kitchens and fitted wardrobes that reflect your individuality and maximise every inch of space.',
      },
      {
        id: 'val-value',
        indexNumber: '04',
        title: 'Value for Money',
        description:
          'Explore a diverse range of budget-friendly kitchen and wardrobe options, where quality and practicality meet your financial goals.',
      },
    ],
  },
  process: {
    kicker: 'Our Process',
    title: 'From Consultation to Aftercare',
    subtitle:
      'Our North Harrow designers guide your project through five transparent stages.',
    steps: [
      {
        stepNumber: '01',
        title: 'Consultation',
        duration: 'Stage 01',
        description:
          'We begin with an in-depth consultation to understand your project requirements, budget, and design preferences.',
      },
      {
        stepNumber: '02',
        title: 'Design',
        duration: 'Stage 02',
        description:
          'Our designers create a customised kitchen or wardrobe plan with 3D visuals combining style, functionality, and smart storage.',
      },
      {
        stepNumber: '03',
        title: 'Approval',
        duration: 'Stage 03',
        description:
          'We present the design to you for approval, refining colours, finishes, and internals until every detail meets your expectations.',
      },
      {
        stepNumber: '04',
        title: 'Installation',
        duration: 'Stage 04',
        description:
          'Our experienced installation team brings the design to life cleanly and efficiently from removal through final fitting.',
      },
    ],
  },
  showroom: {
    kicker: 'KITCHEN SHOWROOM HARROW',
    title: 'Visit Our North Harrow Showroom',
    subtitle: '59 Station Road, North Harrow, HA2 7SR',
    description:
      'Explore our stunning German and English kitchen displays, speak to our designers in our Harrow showroom, and compare door finishes, quartz worktops, and fitted wardrobe internals firsthand.',
    highlights: [
      'German Kitchens & Classic English Shaker displays',
      'Fitted Wardrobes, Sliding Doors & 50+ internal layouts',
      'Quartz Worktop samples across PG 1 to PG 5',
      'Solid Wood, Engineered Wood, Herringbone & LVT flooring',
    ],
    addressLabel: 'Showroom',
    hoursLabel: 'Contact Channels',
    contactLabel: 'Direct Contact',
    imageUrl: MEDIA_ASSETS.showroom.harrowShowroomA.url,
    imageAlt: MEDIA_ASSETS.showroom.harrowShowroomA.alt,
    appointmentCtaLabel: 'Book Appointment',
    appointmentCtaHref: '/contact/book-appointment',
  },
};
