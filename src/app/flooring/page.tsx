import type { Metadata } from 'next';
import { flooringPageCopy, servicesData } from '@/data/servicesData';
import { projectsData } from '@/data/projectsData';
import { ServiceDetailView } from '@/components/services/ServiceDetailView';

const flooringService = servicesData.find(
  (service) => service.slug === 'flooring'
)!;

export const metadata: Metadata = {
  title: flooringService.title,
  description: flooringService.summary,
};

export default function FlooringPage() {
  const flooringProjects = projectsData.filter(
    (project) => project.category === 'Flooring'
  );

  return (
    <ServiceDetailView
      service={flooringService}
      pageCopy={flooringPageCopy}
      relatedProjects={flooringProjects}
    />
  );
}
