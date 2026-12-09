import type { Metadata } from 'next';
import { getSubPage } from '@/data/subPagesData';
import { projectsData } from '@/data/projectsData';
import { SubPageDetailView } from '@/components/shared/SubPageDetailView';

const inspirationsRootPage = getSubPage('inspirations', 'inspirations')!;

export const metadata: Metadata = {
  title: inspirationsRootPage.title,
  description: inspirationsRootPage.subtitle,
};

export default function InspirationsPage() {
  const relatedProjects = inspirationsRootPage.relatedCategory
    ? projectsData.filter(
        (p) => p.category === inspirationsRootPage.relatedCategory
      )
    : [];

  return (
    <SubPageDetailView
      page={inspirationsRootPage}
      relatedProjects={relatedProjects}
    />
  );
}
