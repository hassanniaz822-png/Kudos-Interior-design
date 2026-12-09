import type { Metadata } from 'next';
import { projectsData, projectsPageCopy } from '@/data/projectsData';
import { PageHero } from '@/components/shared/PageHero';
import { ProjectsGalleryBrowser } from '@/components/projects/ProjectsGalleryBrowser';
import { ConsultationBanner } from '@/components/shared/ConsultationBanner';

export const metadata: Metadata = {
  title: projectsPageCopy.title,
  description: projectsPageCopy.subtitle,
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={projectsPageCopy.breadcrumbs}
        eyebrow={projectsPageCopy.kicker}
        title={projectsPageCopy.title}
        subtitle={projectsPageCopy.subtitle}
        imageUrl={projectsPageCopy.heroImageUrl}
        imageAlt={projectsPageCopy.heroImageAlt}
      />

      <section className="bg-bg-primary py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 xl:px-10">
          <ProjectsGalleryBrowser
            projects={projectsData}
            copy={projectsPageCopy}
          />
        </div>
      </section>

      <ConsultationBanner />
    </>
  );
}
