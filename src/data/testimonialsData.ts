import type { TestimonialItem, TestimonialsPageCopy } from '@/types/content';
import { MEDIA_ASSETS } from '@/data/media';

export const testimonialsData: TestimonialItem[] = [
  {
    id: 'testimonial-1',
    clientName: 'Rajesh & Meera Patel',
    location: 'Harrow, Greater London HA1',
    projectType: 'German Handleless Kitchen & Quartz Island',
    category: 'Kitchens',
    rating: 5,
    quote:
      'Kudos delivered our German handleless kitchen and concealed spice kitchen with extraordinary precision. From the initial 3D visuals to the final laser-measured installation, every drawer, pocket door, and mitred stone joint feels effortless.',
    completedDate: 'March 2026',
  },
  {
    id: 'testimonial-2',
    clientName: 'David & Claire Goldstein',
    location: 'Stanmore, Middlesex HA7',
    projectType: 'Bespoke Kitchen & Fitted Dressing Suite',
    category: 'Kitchens',
    rating: 5,
    quote:
      'Working with one studio for both our architectural kitchen extension and our master fitted wardrobes made the entire renovation seamless. Their attention to alignment, lighting, and value for money set them apart from every showroom we visited.',
    completedDate: 'February 2026',
  },
  {
    id: 'testimonial-3',
    clientName: 'Charlotte & Edward Harrington',
    location: 'Chelsea, London SW3',
    projectType: 'Bespoke Walnut Kitchen & Walk-In Pantry',
    category: 'Kitchens',
    rating: 5,
    quote:
      'Kudos transformed our rear extension into the most serene room in the house. Their attention to the waterfall marble mitre joints and the concealed pantry layout exceeded everything we hoped for—delivered on the exact week promised.',
    completedDate: 'January 2026',
  },
  {
    id: 'testimonial-4',
    clientName: 'Eleanor Pemberton',
    location: 'Knightsbridge, London SW7',
    projectType: 'Master Suite Fitted Dressing Room',
    category: 'Fitted Wardrobes',
    rating: 5,
    quote:
      'Our townhouse walls were nowhere near square, yet the Kudos cabinetmakers scribed every floor-to-ceiling oak and linen wardrobe door with millimetre perfection. The warm internal lighting makes the room feel like a boutique hotel.',
    completedDate: 'February 2026',
  },
  {
    id: 'testimonial-5',
    clientName: 'Marcus & Hannah Gallagher',
    location: 'Cobham, Surrey',
    projectType: 'Kitchen Renovation & Whole-House Flooring',
    category: 'Flooring',
    rating: 5,
    quote:
      'Transparent pricing, meticulous technical drawings for our builder, and craftsmen who treated our home with genuine respect. Three months after handover, the cabinetry and oak parquet still feel solid, quiet, and effortless.',
    completedDate: 'October 2025',
  },
  {
    id: 'testimonial-6',
    clientName: 'Sebastian Clarke, RIBA',
    location: 'Kensington, London W8',
    projectType: 'Architectural Joinery & Flooring Partner',
    category: 'Flooring',
    rating: 5,
    quote:
      'As an architectural practice, we rely on joinery partners who understand tolerances and shadow gaps. Kudos consistently translates our RIBA Stage 4 drawings into cabinetry and timber flooring of remarkable poise.',
    completedDate: 'December 2025',
  },
];

export const testimonialsPageCopy: TestimonialsPageCopy = {
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Testimonials' },
  ],
  kicker: 'Client Perspectives',
  title: 'Words From Our Homeowners & Architects',
  subtitle:
    'Verified reflections on our architectural kitchens, fitted dressing suites, and European oak flooring across London and the Home Counties.',
  heroImageUrl: MEDIA_ASSETS.kitchens.classicCashmereShaker.url,
  heroImageAlt: MEDIA_ASSETS.kitchens.classicCashmereShaker.alt,
  allFilterLabel: 'All Reviews',
  emptyStateMessage: 'No client reviews match the selected category.',
  summaryLabels: {
    averageRatingLabel: 'Average Client Rating',
    totalReviewsLabel: 'Verified Commission Reviews',
    recommendationLabel: 'Client & Architect Referrals',
    recommendationValue: '100% Recommended',
  },
};
