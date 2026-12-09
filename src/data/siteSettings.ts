import type { ContactPageCopy, SiteSettings } from '@/types/content';
import { MEDIA_ASSETS } from '@/data/media';

export const siteSettings: SiteSettings = {
  brandName: 'Kudos Interior Designs',
  logoWordmark: 'kudos',
  logoSubtitle: 'INTERIOR DESIGNS',
  brandLogo: {
    ariaLabel: 'Kudos Interior Designs — Home',
    showBirdMotif: true,
  },
  shortName: 'Kudos',
  tagline: 'Architectural Kitchens, Bespoke Joinery & Curated Flooring',
  description:
    'Independent British design studio crafting bespoke kitchens, architectural fitted wardrobes, and European timber and stone flooring across London and the Home Counties.',
  phone: '020 4584 2414',
  email: 'info@kudosinteriordesigns.co.uk',
  showroomAddress: {
    line1: '48 Walton Street',
    line2: 'Design Quarter',
    city: 'London',
    county: 'Greater London',
    postcode: 'SW3 1RB',
    country: 'United Kingdom',
    fullAddress: '48 Walton Street, Chelsea, London SW3 1RB',
  },
  openingHours: [
    { days: 'Monday – Friday', hours: '09:30 – 18:00' },
    { days: 'Saturday', hours: '10:00 – 17:00' },
    { days: 'Sunday', hours: 'By Private Appointment' },
  ],
  socialLinks: [
    {
      platform: 'Facebook',
      label: 'Follow Kudos on Facebook',
      href: 'https://facebook.com',
    },
    {
      platform: 'Instagram',
      label: 'Follow Kudos on Instagram',
      href: 'https://instagram.com',
    },
    {
      platform: 'Pinterest',
      label: 'Explore Kudos on Pinterest',
      href: 'https://pinterest.com',
    },
    {
      platform: 'LinkedIn',
      label: 'Connect with Kudos on LinkedIn',
      href: 'https://linkedin.com',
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
          label: 'Kitchen Ranges',
          href: '/kitchen-collections',
        },
        {
          id: 'sub-customer-stories',
          label: 'Customer Stories',
          href: '/kitchens/customer-stories',
        },
        {
          id: 'sub-kitchen-pricing',
          label: 'Kitchen Pricing',
          href: '/kitchens/kitchen-pricing',
        },
        {
          id: 'sub-utility-rooms',
          label: 'Utility Rooms',
          href: '/kitchens/utility-rooms',
        },
        {
          id: 'sub-spice-kitchen',
          label: 'Spice Kitchen',
          href: '/kitchens/spice-kitchen',
        },
        {
          id: 'sub-quartz-worktop',
          label: 'Quartz Worktop',
          href: '/kitchens/quartz-worktop',
        },
        {
          id: 'sub-contract-kitchen',
          label: 'Contract Kitchen',
          href: '/kitchens/contract-kitchen',
        },
        {
          id: 'sub-testimonials',
          label: 'Testimonials',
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
          label: 'Bespoke Fitted Wardrobes',
          href: '/fitted-wardrobes',
        },
        {
          id: 'sub-living-rooms-storage',
          label: 'Living Rooms Storage',
          href: '/fitted-wardrobes/living-rooms-storage',
        },
        {
          id: 'sub-media-walls',
          label: 'Media Walls',
          href: '/fitted-wardrobes/media-walls',
        },
        {
          id: 'sub-awkward-spaces',
          label: 'Awkward Spaces',
          href: '/fitted-wardrobes/awkward-spaces',
        },
        {
          id: 'sub-loft-storage',
          label: 'Loft Storage Solutions',
          href: '/fitted-wardrobes/loft-storage-solutions',
        },
        {
          id: 'sub-sliding-wardrobes',
          label: 'Sliding Door Wardrobes',
          href: '/fitted-wardrobes/sliding-door-wardrobes',
        },
        {
          id: 'sub-walk-in-wardrobes',
          label: 'Walk In Wardrobes',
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
          label: 'Inspirations',
          href: '/inspirations/inspirations',
        },
        {
          id: 'sub-projects',
          label: 'Projects',
          href: '/projects',
        },
        {
          id: 'sub-kitchens-videos',
          label: 'Kitchens Videos',
          href: '/inspirations/kitchens-videos',
        },
        {
          id: 'sub-floorings',
          label: 'Floorings',
          href: '/flooring',
          children: [
            {
              id: 'sub-floorings-shop',
              label: 'Shop',
              href: '/inspirations/floorings/shop',
            },
            {
              id: 'sub-floorings-flooring',
              label: 'Flooring',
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
          label: 'Book Appointment',
          href: '/contact/book-appointment',
        },
        {
          id: 'sub-visit-showroom',
          label: 'Visit Showroom',
          href: '/contact/visit-showroom',
        },
        {
          id: 'sub-wardrobe-home-measure',
          label: 'Book A Wardrobe Home Measure',
          href: '/contact/book-a-wardrobe-home-measure',
        },
      ],
    },
  ],
  headerCta: {
    label: 'BOOK APPOINTMENT',
    href: '/contact/book-appointment',
  },
  utilityBarLabels: {
    emailPrefix: 'Email:',
    phonePrefix: 'Call us:',
  },
  utilityBarNote: 'Private Showroom Consultations · London & Home Counties',
  footerNote:
    'Private showroom consultations available across London, Surrey, and the Home Counties.',
  footer: {
    brandSummary:
      'Independent British design studio crafting bespoke German and English kitchens, tailored fitted wardrobes, and European engineered wood flooring across London and the Home Counties.',
    linkColumns: [
      {
        id: 'col-german-kitchens',
        title: 'GERMAN KITCHENS',
        links: [
          { label: 'Kitchen Ranges', href: '/kitchen-collections' },
          { label: 'Customer Stories', href: '/kitchens/customer-stories' },
          { label: 'Kitchen Pricing', href: '/kitchens/kitchen-pricing' },
          { label: 'Utility Rooms', href: '/kitchens/utility-rooms' },
          { label: 'Spice Kitchen', href: '/kitchens/spice-kitchen' },
          { label: 'Quartz Worktop', href: '/kitchens/quartz-worktop' },
          { label: 'Contract Kitchen', href: '/kitchens/contract-kitchen' },
        ],
      },
      {
        id: 'col-fitted-wardrobes',
        title: 'FITTED WARDROBES',
        links: [
          { label: 'Bespoke Fitted Wardrobes', href: '/fitted-wardrobes' },
          {
            label: 'Living Rooms Storage',
            href: '/fitted-wardrobes/living-rooms-storage',
          },
          { label: 'Media Walls', href: '/fitted-wardrobes/media-walls' },
          { label: 'Awkward Spaces', href: '/fitted-wardrobes/awkward-spaces' },
          {
            label: 'Loft Storage Solutions',
            href: '/fitted-wardrobes/loft-storage-solutions',
          },
          {
            label: 'Sliding Door Wardrobes',
            href: '/fitted-wardrobes/sliding-door-wardrobes',
          },
          {
            label: 'Walk In Wardrobes',
            href: '/fitted-wardrobes/walk-in-wardrobes',
          },
        ],
      },
      {
        id: 'col-quick-links',
        title: 'QUICK LINKS',
        links: [
          { label: 'About Us', href: '/about' },
          { label: 'Projects', href: '/projects' },
          { label: 'Flooring', href: '/flooring' },
          { label: 'Testimonials', href: '/testimonials' },
          { label: 'Blog', href: '/blog' },
          { label: 'Book Appointment', href: '/contact/book-appointment' },
          { label: 'Visit Showroom', href: '/contact/visit-showroom' },
        ],
      },
    ],
    newsletter: {
      heading: 'PLANNING HOME RENOVATION?',
      description:
        'Subscribe for curated seasonal kitchen lookbooks, architectural storage ideas, and private showroom invitations.',
      emailPlaceholder: 'Enter your email address',
      emailAriaLabel: 'Email address for home renovation updates',
      submitLabel: 'SUBSCRIBE',
      validationEmptyMessage: 'Please enter your email address.',
      validationInvalidMessage: 'Please enter a valid email address.',
      confirmationTitle: 'Thank you for subscribing',
      confirmationMessage:
        'Your email has been registered for our upcoming kitchen, fitted wardrobe, and design lookbooks.',
      resetLabel: 'Register another address',
      privacyNote: 'Curated studio updates only. Unsubscribe at any time.',
    },
    legalLinks: [
      { label: 'Privacy Policy', href: '/contact#privacy' },
      { label: 'Terms of Engagement', href: '/contact#terms' },
    ],
    copyrightEntity: 'Kudos Interior Designs Ltd. All rights reserved.',
    backToTopLabel: 'Back to Top',
  },
  floatingChat: {
    badgeLabel: 'Need Help? Chat with us',
    ariaLabel: 'Need Help? Chat with Kudos Interior Designs on WhatsApp',
    whatsappUrl:
      'https://wa.me/442045842414?text=Hello%20Kudos%20Interior%20Designs%2C%20I%20would%20like%20to%20enquire%20about%20a%20design%20consultation.',
    phoneNumber: '020 4584 2414',
  },
  copyright: '© 2026 Kudos Interior Designs Ltd. All rights reserved.',
};

export const contactPageCopy: ContactPageCopy = {
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Contact Us' },
  ],
  kicker: 'Private Appointments & Enquiries',
  title: 'Arrange Your Design Consultation',
  subtitle:
    'Visit our Walton Street studio or share your architectural plans to schedule an initial consultation with a senior designer.',
  heroImageUrl: MEDIA_ASSETS.showroom.studioSampleTable.url,
  heroImageAlt: MEDIA_ASSETS.showroom.studioSampleTable.alt,
  formSection: {
    kicker: 'Project Enquiry',
    title: 'Tell Us About Your Residence',
    description:
      'Share your preferred service, location, and rough renovation timeline. One of our senior designers will reply within one working day.',
    fields: {
      name: {
        label: 'Full Name',
        placeholder: 'e.g. Charlotte Harrington',
      },
      email: {
        label: 'Email Address',
        placeholder: 'name@example.co.uk',
      },
      phone: {
        label: 'Telephone (Optional)',
        placeholder: '020 4584 2414',
      },
      postcode: {
        label: 'Property Location / Postcode',
        placeholder: 'e.g. Chelsea, SW3',
      },
      service: {
        label: 'Area of Interest',
        placeholder: 'Select a service discipline',
      },
      message: {
        label: 'Project Notes & Timeline',
        placeholder:
          'Briefly describe your space, architectural plans, or preferred showroom visit dates...',
      },
    },
    serviceOptions: [
      'Bespoke Kitchens',
      'Kitchen Collections & Ranges',
      'Fitted Wardrobes & Dressing Rooms',
      'Architectural Timber & Stone Flooring',
      'Whole-Home Joinery & Flooring',
    ],
    submitLabel: 'Request Private Consultation',
    submittingLabel: 'Sending Enquiry...',
    validationMessages: {
      nameRequired: 'Please enter your full name.',
      emailRequired: 'Please provide an email address so we can respond.',
      emailInvalid: 'Please enter a valid email address.',
      serviceRequired: 'Please select a primary service discipline.',
      messageRequired: 'Please share a brief note about your project or enquiry.',
    },
    successState: {
      kicker: 'Enquiry Prepared',
      title: 'Thank You — Your Consultation Request Is Ready',
      description:
        'A senior designer at our Walton Street studio typically responds within one business day to confirm appointment availability.',
      previewNotice:
        'Frontend Preview Mode: Form validation and confirmation states are active. Enquiries will connect directly to our PostgreSQL backend in the next integration phase.',
      resetLabel: 'Submit Another Enquiry',
    },
  },
  sidebar: {
    kicker: 'Chelsea Design Studio',
    title: 'Showroom & Direct Contact',
    description:
      'Private showroom appointments allow dedicated time with a senior designer and uninterrupted access to our stone, timber, and brass library.',
    addressLabel: 'Showroom Address',
    phoneLabel: 'Studio Telephone',
    emailLabel: 'Studio Email',
    hoursLabel: 'Opening Hours',
    privacyTitle: 'Privacy Policy',
    privacyText:
      'Client floorplans, contact details, and project correspondence are held in strict confidence solely for design consultation purposes.',
    termsTitle: 'Terms of Engagement',
    termsText:
      'Initial showroom consultations and preliminary floorplan reviews are complimentary. Full technical CAD surveys follow formal project commissioning.',
  },
};
