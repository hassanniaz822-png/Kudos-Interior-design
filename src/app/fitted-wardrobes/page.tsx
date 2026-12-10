import type { Metadata } from 'next';
import { servicesData } from '@/data/servicesData';
import { WardrobesLandingView } from '@/components/wardrobes/WardrobesLandingView';

const wardrobesService = servicesData.find(
  (service) => service.slug === 'fitted-wardrobes'
)!;

export const metadata: Metadata = {
  title: 'Bespoke Fitted Wardrobes in London',
  description: wardrobesService.summary,
};

export default function FittedWardrobesPage() {
  return <WardrobesLandingView />;
}
