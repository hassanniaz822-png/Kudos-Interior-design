import type { ContactPageCopy, SiteSettings } from '@/types/content';
import { MEDIA_ASSETS } from '@/data/media';

export const siteSettings: SiteSettings = {
  announcementBanner: {
    text: '>>> SUMMER SALE IS NOW ON <<<',
    href: '/contact/book-appointment',
  },
  brandName: 'Kudos Interior Designs',
  logoWordmark: 'kudos',
  logoSubtitle: 'INTERIOR DESIGNS',
  logoImageUrl:
    'https://kudosinteriordesigns.co.uk/wp-content/uploads/2022/06/Kudos-Logo-w-Copy-e1707910753685.png',
  brandLogo: {
    ariaLabel: 'Kudos Interior Designs — Home',
    alt: 'Kudos Interior Designs Kitchens Harrow',
    showBirdMotif: true,
  },
  shortName: 'Kudos',
  tagline: 'German Kitchens, Fitted Wardrobes, Floorings Kudos Interior Designs Harrow',
  description:
    'German Kitchens, Quality Fitted Wardrobes & Flooring Solutions. Visit Kudos Interior Designs showroom at 59 Station Road, North Harrow, HA2 7SR.',
  phone: '020 4584 2414',
  whatsapp: '07392 790153',
  email: 'info@kudosinteriordesigns.co.uk',
  showroomAddress: {
    line1: '59 Station Road',
    line2: 'North Harrow',
    city: 'Harrow',
    county: 'Greater London',
    postcode: 'HA2 7SR',
    country: 'United Kingdom',
    fullAddress: '59 Station Road, North Harrow, HA2 7SR',
  },
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Kudos%20Interior%20Designs%2059%20Station%20Road%2C%20North%20Harrow%2C%20HA2%207SR&t=m&z=15&output=embed&iwloc=near',
  openingHours: [
    { days: 'Showroom Visits', hours: 'By Appointment' },
    { days: 'Telephone', hours: '020 4584 2414' },
    { days: 'WhatsApp', hours: '07392 790153' },
  ],
  socialLinks: [
    {
      platform: 'Facebook',
      label: 'Facebook',
      href: 'https://www.facebook.com/kudosinteriordesigns/',
    },
    {
      platform: 'Pinterest',
      label: 'Pinterest',
      href: 'https://www.pinterest.co.uk/kudosinteriordesigns/',
    },
    {
      platform: 'YouTube',
      label: 'YouTube',
      href: 'https://www.youtube.com/channel/UC7ToO7Y8xYNmUGOuOXD2Crg',
    },
    {
      platform: 'Instagram',
      label: 'Instagram',
      href: 'https://www.instagram.com/kudosinteriordesigns/',
    },
    {
      platform: 'Houzz',
      label: 'Houzz',
      href: 'https://www.houzz.co.uk/professionals/interior-designers/the-kitchen-shoppe-pfvwgb-pf~757562573',
    },
  ],
  navigation: [
    {
      id: 'nav-kitchens',
      label: 'KITCHENS',
      href: '/kitchens',
      children: [
        {
          id: 'sub-kitchen-ranges',
          label: 'KITCHEN RANGES',
          href: '/kitchen-collections',
        },
        {
          id: 'sub-customer-stories',
          label: 'CUSTOMER STORIES',
          href: '/kitchens/customer-stories',
        },
        {
          id: 'sub-kitchen-pricing',
          label: 'KITCHEN PRICING',
          href: '/kitchens/kitchen-pricing',
        },
        {
          id: 'sub-utility-rooms',
          label: 'UTILITY ROOMS',
          href: '/kitchens/utility-rooms',
        },
        {
          id: 'sub-spice-kitchen',
          label: 'SPICE KITCHEN',
          href: '/kitchens/spice-kitchen',
        },
        {
          id: 'sub-quartz-worktop',
          label: 'QUARTZ WORKTOP',
          href: '/kitchens/quartz-worktop',
        },
        {
          id: 'sub-contract-kitchen',
          label: 'CONTRACT KITCHEN',
          href: '/kitchens/contract-kitchen',
        },
        {
          id: 'sub-testimonials',
          label: 'TESTIMONIALS',
          href: '/testimonials',
        },
      ],
    },
    {
      id: 'nav-fitted-wardrobes',
      label: 'FITTED WARDROBES',
      href: '/fitted-wardrobes',
      children: [
        {
          id: 'sub-bespoke-wardrobes',
          label: 'BESPOKE FITTED WARDROBES',
          href: '/fitted-wardrobes',
        },
        {
          id: 'sub-living-rooms-storage',
          label: 'LIVING ROOMS STORAGE',
          href: '/fitted-wardrobes/living-rooms-storage',
        },
        {
          id: 'sub-media-walls',
          label: 'MEDIA WALLS',
          href: '/fitted-wardrobes/media-walls',
        },
        {
          id: 'sub-awkward-spaces',
          label: 'AWKWARD SPACES',
          href: '/fitted-wardrobes/awkward-spaces',
        },
        {
          id: 'sub-loft-storage',
          label: 'LOFT STORAGE SOLUTIONS',
          href: '/fitted-wardrobes/loft-storage-solutions',
        },
        {
          id: 'sub-sliding-wardrobes',
          label: 'SLIDING DOOR WARDROBES',
          href: '/fitted-wardrobes/sliding-door-wardrobes',
        },
        {
          id: 'sub-walk-in-wardrobes',
          label: 'WALK IN WARDROBES',
          href: '/fitted-wardrobes/walk-in-wardrobes',
        },
      ],
    },
    {
      id: 'nav-inspirations',
      label: 'INSPIRATIONS',
      href: '/inspirations',
      children: [
        {
          id: 'sub-inspirations',
          label: 'INSPIRATIONS',
          href: '/inspirations',
        },
        {
          id: 'sub-projects',
          label: 'PROJECTS',
          href: '/projects',
        },
        {
          id: 'sub-kitchens-videos',
          label: 'KITCHENS VIDEOS',
          href: '/inspirations/kitchens-videos',
        },
        {
          id: 'sub-floorings',
          label: 'FLOORINGS',
          href: '/flooring',
          children: [
            {
              id: 'sub-floorings-shop',
              label: 'SHOP',
              href: '/inspirations/floorings/shop',
            },
            {
              id: 'sub-floorings-flooring',
              label: 'FLOORING',
              href: '/flooring',
            },
          ],
        },
      ],
    },
    {
      id: 'nav-contact',
      label: 'CONTACT US',
      href: '/contact',
      children: [
        {
          id: 'sub-book-appointment',
          label: 'BOOK APPOINTMENT',
          href: '/contact/book-appointment',
        },
        {
          id: 'sub-visit-showroom',
          label: 'VISIT SHOWROOM',
          href: '/contact/visit-showroom',
        },
        {
          id: 'sub-wardrobe-home-measure',
          label: 'BOOK A WARDROBE HOME MEASURE',
          href: '/contact/book-a-wardrobe-home-measure',
        },
      ],
    },
  ],
  headerCta: {
    label: 'Book appointment',
    href: '/contact/book-appointment',
  },
  mobileStickyActions: [
    {
      id: 'book',
      label: 'Book',
      href: '/contact/book-appointment',
    },
    {
      id: 'email',
      label: 'Email',
      href: 'mailto:info@kudosinteriordesigns.co.uk',
    },
    {
      id: 'whatsapp',
      label: 'Whatsapp',
      href: 'https://wa.me/+447392790153',
      isExternal: true,
    },
  ],
  utilityBarLabels: {
    emailPrefix: 'Email:',
    phonePrefix: 'Call us:',
  },
  utilityBarNote: '59 Station Road, North Harrow, HA2 7SR',
  footerNote: '59 Station Road, North Harrow, HA2 7SR',
  footer: {
    brandSummary: 'German Kitchens, Quality Fitted Wardrobes & Flooring Solutions.',
    linkColumns: [
      {
        id: 'col-german-kitchens',
        title: 'German Kitchens',
        links: [
          { label: 'Kitchens', href: '/kitchens' },
          { label: 'Kitchens videos', href: '/inspirations/kitchens-videos' },
          { label: 'Kitchen Pricing', href: '/kitchens/kitchen-pricing' },
          { label: 'Quartz Worktop', href: '/kitchens/quartz-worktop' },
          { label: 'Contract kitchen', href: '/kitchens/contract-kitchen' },
          { label: 'Testimonials', href: '/testimonials' },
        ],
      },
      {
        id: 'col-fitted-wardrobes',
        title: 'Fitted Wardrobes',
        links: [
          { label: 'Sliding Wardrobes', href: '/fitted-wardrobes/sliding-door-wardrobes' },
          { label: 'Book Appointment', href: '/contact/book-a-wardrobe-home-measure' },
          { label: 'Walk in Wardrobes', href: '/fitted-wardrobes/walk-in-wardrobes' },
          { label: 'Loft Storage Solutions', href: '/fitted-wardrobes/loft-storage-solutions' },
        ],
      },
      {
        id: 'col-quick-links',
        title: 'Quick Links',
        links: [
          { label: 'Projects', href: '/projects' },
          { label: 'Harrow Kitchens', href: '/contact/visit-showroom' },
          { label: 'Flooring', href: '/flooring' },
          { label: 'Flooring Shop', href: '/inspirations/floorings/shop' },
          { label: 'Blog', href: '/blog' },
          { label: 'About Us', href: '/about' },
        ],
      },
    ],
    newsletter: {
      heading: 'Planning home renovation?',
      description: 'Subscribe to receive inspiration, ideas, and offers in your inbox.',
      emailPlaceholder: 'Your email address',
      emailAriaLabel: 'Email address for home renovation updates',
      submitLabel: 'Subscribe',
      validationEmptyMessage: 'Please enter your email address.',
      validationInvalidMessage: 'Please enter a valid email address.',
      confirmationTitle: 'Thank you for subscribing',
      confirmationMessage:
        'Your email has been registered for inspiration, ideas, and offers from Kudos Interior Designs.',
      resetLabel: 'Register another address',
      privacyNote: '59 Station Road, North Harrow, HA2 7SR',
    },
    legalLinks: [
      { label: 'Privacy Policy', href: '/contact#privacy' },
      { label: 'Contact Us', href: '/contact' },
    ],
    copyrightEntity: 'Kudos Interior Designs Ltd. All rights reserved.',
    backToTopLabel: 'Back to Top',
  },
  floatingChat: {
    badgeLabel: 'Need Help? Chat with us',
    ariaLabel: 'Need Help? Chat with Kudos Interior Designs on WhatsApp',
    whatsappUrl: 'https://wa.me/+447392790153',
    phoneNumber: '07392 790153',
  },
  copyright: '© Copyright 2026 | Kudos Interior Designs Ltd. All rights reserved.',
};

export const contactPageCopy: ContactPageCopy = {
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Contact us' },
  ],
  kicker: 'OUR CONTACT',
  title: "Let's Discuss Your Project",
  subtitle:
    'We value your input, questions, and feedback. Visit our kitchen showroom in North Harrow to explore our designs and speak with our experts in person.',
  heroImageUrl: MEDIA_ASSETS.showroom.harrowShowroomMain.url,
  heroImageAlt: MEDIA_ASSETS.showroom.harrowShowroomMain.alt,
  formSection: {
    kicker: 'OUR CONTACT',
    title: 'We would love to hear from you.',
    description:
      'Whether you have inquiries about our German kitchens in London, bespoke fitted wardrobes, or flooring, share your project details below.',
    fields: {
      name: {
        label: 'Full Name',
        placeholder: 'Enter your full name',
      },
      email: {
        label: 'Email',
        placeholder: 'name@example.co.uk',
      },
      phone: {
        label: 'Phone Number',
        placeholder: '020 4584 2414',
      },
      postcode: {
        label: 'Postcode',
        placeholder: 'e.g. HA2 7SR',
      },
      service: {
        label: 'Tell us about the project',
        placeholder: 'Select a service',
      },
      message: {
        label: 'Describe your project',
        placeholder: 'Share your project details, room requirements, or preferred appointment dates...',
      },
    },
    serviceOptions: [
      'German Kitchens',
      'Fitted Wardrobes',
      'Walk-in / Sliding Wardrobes',
      'Loft Storage / Awkward Spaces',
      'Flooring',
      'Contract Kitchen',
    ],
    submitLabel: 'Submit',
    submittingLabel: 'Sending...',
    validationMessages: {
      nameRequired: 'This is a required field.',
      emailRequired: 'This is a required field.',
      emailInvalid: 'Please enter a valid email address.',
      serviceRequired: 'Please select a project type.',
      messageRequired: 'This is a required field.',
    },
    successState: {
      kicker: 'Enquiry Received',
      title: 'Thank you for contacting Kudos Interior Designs',
      description:
        'Our North Harrow design team has prepared your consultation request and will follow up shortly.',
      previewNotice:
        'Preview Mode: Client-side validation and confirmation are active. Direct email/backend submission is not yet connected.',
      resetLabel: 'Submit Another Enquiry',
    },
  },
  sidebar: {
    kicker: 'HARROW SHOWROOM',
    title: 'Showroom & Direct Contact',
    description:
      'Visit our showroom at 59 Station Road, North Harrow, HA2 7SR to experience our German kitchens, fitted wardrobes, and flooring displays in person.',
    addressLabel: 'Showroom',
    phoneLabel: 'Phone Number',
    whatsappLabel: 'WhatsApp',
    emailLabel: 'Email us',
    hoursLabel: 'Contact Channels',
    privacyTitle: 'Showroom Location',
    privacyText: '59 Station Road, North Harrow, HA2 7SR',
    termsTitle: 'Direct Enquiries',
    termsText: 'Call us on 020 4584 2414 or WhatsApp 07392 790153.',
  },
};
