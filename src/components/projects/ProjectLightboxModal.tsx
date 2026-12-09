'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { Check, ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react';
import type { ProjectItem, ProjectsPageCopy } from '@/types/content';
import { Button } from '@/components/ui/Button';

interface ProjectLightboxModalProps {
  project: ProjectItem | null;
  projects: ProjectItem[];
  copy: ProjectsPageCopy;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectLightboxModal({
  project,
  projects,
  copy,
  onClose,
  onSelectProject,
}: ProjectLightboxModalProps) {
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);

  useEffect(() => {
    setActiveGalleryIndex(0);
  }, [project?.id]);

  const currentIndex = project
    ? projects.findIndex((item) => item.id === project.id)
    : -1;

  const handlePrevious = useCallback(() => {
    if (projects.length <= 1 || currentIndex === -1) return;
    const prevIndex = (currentIndex - 1 + projects.length) % projects.length;
    onSelectProject(projects[prevIndex]);
  }, [projects, currentIndex, onSelectProject]);

  const handleNext = useCallback(() => {
    if (projects.length <= 1 || currentIndex === -1) return;
    const nextIndex = (currentIndex + 1) % projects.length;
    onSelectProject(projects[nextIndex]);
  }, [projects, currentIndex, onSelectProject]);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        handlePrevious();
      } else if (event.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, handlePrevious, handleNext]);

  if (!project) return null;

  const gallery =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : [{ url: project.imageUrl, alt: project.imageAlt }];
  const activePhoto = gallery[activeGalleryIndex] ?? gallery[0];
  const counterText = `${String(currentIndex + 1).padStart(2, '0')} / ${String(
    projects.length
  ).padStart(2, '0')}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-project-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 lg:p-10"
    >
      <div className="relative w-full max-w-6xl max-h-[90vh] bg-surface border border-border-subtle overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
        {/* Left: High-Resolution Architectural Image */}
        <div className="lg:col-span-7 relative bg-[#1C1B1A] min-h-[260px] sm:min-h-[380px] lg:min-h-[560px] flex flex-col justify-between">
          <div className="relative flex-1 w-full h-full">
            <Image
              src={activePhoto.url}
              alt={activePhoto.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25"
            />
          </div>

          {/* Bottom Image Controls: Counter, Thumbnails & Prev/Next */}
          <div className="relative z-10 flex items-center justify-between gap-4 px-5 py-4 bg-black/45 border-t border-white/10">
            <span className="text-xs tracking-[0.2em] text-[#FAF9F6]/85 tabular-nums">
              {counterText}
            </span>

            {gallery.length > 1 && (
              <div className="flex items-center gap-2">
                {gallery.map((photo, index) => (
                  <button
                    key={photo.url + index}
                    type="button"
                    onClick={() => setActiveGalleryIndex(index)}
                    aria-label={`View gallery image ${index + 1}`}
                    className={`relative w-12 h-8 overflow-hidden border transition-opacity cursor-pointer ${
                      index === activeGalleryIndex
                        ? 'border-[#B89768] opacity-100'
                        : 'border-white/30 opacity-60 hover:opacity-90'
                    }`}
                  >
                    <Image
                      src={photo.url}
                      alt={photo.alt}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {projects.length > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevious}
                  aria-label={copy.modalLabels.previousLabel}
                  className="inline-flex items-center justify-center w-9 h-9 border border-white/25 text-[#FAF9F6] hover:border-[#B89768] hover:text-[#B89768] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={copy.modalLabels.nextLabel}
                  className="inline-flex items-center justify-center w-9 h-9 border border-white/25 text-[#FAF9F6] hover:border-[#B89768] hover:text-[#B89768] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right: Project Metadata Panel */}
        <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 lg:p-10 overflow-y-auto max-h-[52vh] lg:max-h-[90vh] bg-surface">
          <div>
            {/* Top Bar: Category Eyebrow & Close Button */}
            <div className="flex items-center justify-between gap-4 mb-5">
              <p className="text-xs uppercase tracking-[0.22em] text-[#B89768] font-medium">
                {project.category}
              </p>
              <button
                type="button"
                onClick={onClose}
                aria-label={copy.modalLabels.closeLabel}
                className="inline-flex items-center justify-center w-10 h-10 border border-border-subtle text-text-primary hover:border-text-primary transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <h2
              id="lightbox-project-title"
              className="font-serif text-2xl sm:text-3xl font-normal text-text-primary leading-snug mb-3"
            >
              {project.title}
            </h2>

            <p className="inline-flex items-center gap-1.5 text-xs text-text-muted tracking-wide mb-6">
              <MapPin
                className="w-3.5 h-3.5 text-accent-gold shrink-0"
                aria-hidden="true"
              />
              <span>{project.location}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.year}</span>
            </p>

            <p className="text-sm sm:text-base text-text-muted leading-relaxed mb-7">
              {project.description}
            </p>

            {/* Commission Scope & Materials */}
            <div className="space-y-6 pt-6 border-t border-border-subtle">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-text-muted font-medium mb-2.5">
                  {copy.modalLabels.scopeLabel}
                </p>
                <ul className="space-y-2 text-sm text-text-primary">
                  {project.scope.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-accent-gold shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-text-muted font-medium mb-2.5">
                  {copy.modalLabels.materialsLabel}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.materials.map((material) => (
                    <span
                      key={material}
                      className="bg-bg-primary border border-border-subtle px-3 py-1.5 text-xs text-text-primary"
                    >
                      {material}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Enquire Action */}
          <div className="mt-8 pt-6 border-t border-border-subtle">
            <Button
              href={`${copy.modalLabels.enquireCtaHref}?project=${encodeURIComponent(
                project.title
              )}`}
              variant="primary"
              size="md"
              className="w-full"
            >
              {copy.modalLabels.enquireCtaLabel}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
