import type { Metadata } from 'next';
import { projectsPageCopy } from '@/data/projectsData';
import { getWorkspaceState } from '@/lib/cms/store';
import { PageHero } from '@/components/shared/PageHero';
import { ProjectsGalleryBrowser } from '@/components/projects/ProjectsGalleryBrowser';
import { ConsultationBanner } from '@/components/shared/ConsultationBanner';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: projectsPageCopy.title,
  description: projectsPageCopy.subtitle,
};

export default async function ProjectsPage() {
  const { workspace } = await getWorkspaceState();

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
            projects={workspace.projects}
            copy={projectsPageCopy}
          />
        </div>
      </section>

      <ConsultationBanner />
    </>
  );
}
