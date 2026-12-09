import { homeData } from '@/data/homeData';
import { projectsData } from '@/data/projectsData';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { Button } from '@/components/ui/Button';

export function FeaturedProjectsSection() {
  const { featuredProjectsIntro } = homeData;
  const featuredProjects = projectsData
    .filter((project) => project.featured)
    .slice(0, 3);

  return (
    <section className="bg-bg-secondary py-20 lg:py-28 border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 xl:px-10">
        <SectionHeading
          eyebrow={featuredProjectsIntro.kicker}
          title={featuredProjectsIntro.title}
          subtitle={featuredProjectsIntro.subtitle}
          align="center"
          theme="light"
          className="mb-14 lg:mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {featuredProjectsIntro.ctaLabel && featuredProjectsIntro.ctaHref && (
          <div className="mt-12 lg:mt-14 text-center">
            <Button
              href={featuredProjectsIntro.ctaHref}
              variant="outline"
              size="md"
            >
              {featuredProjectsIntro.ctaLabel}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
