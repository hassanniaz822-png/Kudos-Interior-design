'use client';

import { useEffect, useMemo, useState } from 'react';
import type {
  ProjectCategory,
  ProjectItem,
  ProjectsPageCopy,
} from '@/types/content';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { ProjectLightboxModal } from '@/components/projects/ProjectLightboxModal';

interface ProjectsGalleryBrowserProps {
  projects: ProjectItem[];
  copy: ProjectsPageCopy;
}

type CategoryFilter = 'ALL' | ProjectCategory;

export function ProjectsGalleryBrowser({
  projects,
  copy,
}: ProjectsGalleryBrowserProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('ALL');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const categories = useMemo(() => {
    const seen = new Set<ProjectCategory>();
    for (const project of projects) {
      seen.add(project.category);
    }
    return Array.from(seen);
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'ALL') return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [projects, activeCategory]);

  // Support deep-linking directly into a project modal via URL hash (#slug)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const hashSlug = window.location.hash.replace(/^#/, '');
    if (!hashSlug) return;
    const matched = projects.find((project) => project.slug === hashSlug);
    if (matched) {
      setSelectedProject(matched);
    }
  }, [projects]);

  return (
    <>
      <div>
        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="flex flex-wrap items-center gap-2.5 pb-10 mb-12 border-b border-border-subtle"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'ALL'}
            onClick={() => setActiveCategory('ALL')}
            className={`px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer tabular-nums ${
              activeCategory === 'ALL'
                ? 'bg-text-primary text-surface border border-text-primary'
                : 'bg-surface text-text-muted border border-border-subtle hover:border-text-primary hover:text-text-primary'
            }`}
          >
            {copy.allFilterLabel} ({projects.length})
          </button>

          {categories.map((category) => {
            const isActive = activeCategory === category;
            const count = projects.filter((p) => p.category === category).length;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer tabular-nums ${
                  isActive
                    ? 'bg-text-primary text-surface border border-text-primary'
                    : 'bg-surface text-text-muted border border-border-subtle hover:border-text-primary hover:text-text-primary'
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>

        {/* Responsive 3-Column Portfolio Grid */}
        {filteredProjects.length === 0 ? (
          <div className="bg-surface border border-border-subtle p-12 text-center text-text-muted">
            {copy.emptyStateMessage}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProjects.map((project) => (
              <div key={project.id} id={project.slug} className="scroll-mt-28">
                <ProjectCard
                  project={project}
                  onClick={(item) => setSelectedProject(item)}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Full-Screen Lightbox Modal */}
      <ProjectLightboxModal
        project={selectedProject}
        projects={filteredProjects}
        copy={copy}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(item) => setSelectedProject(item)}
      />
    </>
  );
}
