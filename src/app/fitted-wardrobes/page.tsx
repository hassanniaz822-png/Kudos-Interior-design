import type { Metadata } from 'next';
import { fittedWardrobesPageCopy, servicesData } from '@/data/servicesData';
import { projectsData } from '@/data/projectsData';
import { ServiceDetailView } from '@/components/services/ServiceDetailView';

const wardrobesService = servicesData.find(
  (service) => service.slug === 'fitted-wardrobes'
)!;

export const metadata: Metadata = {
  title: wardrobesService.title,
  description: wardrobesService.summary,
};

export default function FittedWardrobesPage() {
  const wardrobeProjects = projectsData.filter(
    (project) => project.category === 'Fitted Wardrobes'
  );

  return (
    <ServiceDetailView
      service={wardrobesService}
      pageCopy={fittedWardrobesPageCopy}
      relatedProjects={wardrobeProjects}
    />
  );
}
