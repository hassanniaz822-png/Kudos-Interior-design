'use client';

import Image from 'next/image';
import Link from 'next/link';
import { MapPin } from 'lucide-react';
import type { ProjectItem } from '@/types/content';

interface ProjectCardProps {
  project: ProjectItem;
  onClick?: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onClick }: ProjectCardProps) {
  const cardBody = (
    <article className="group h-full flex flex-col bg-surface border border-border-subtle transition-colors duration-300 hover:border-[#B89768]/75">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-text-primary">
        <Image
          src={project.imageUrl}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-80"
        />
        <span className="absolute top-4 left-4 bg-bg-primary/95 backdrop-blur-xs border border-border-subtle px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-medium text-text-primary">
          {project.category}
        </span>
      </div>

      <div className="flex-1 flex flex-col justify-between p-6 lg:p-7">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs text-accent-gold-hover tracking-wide mb-2">
            <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{project.location}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
          </p>
          <h3 className="font-serif text-2xl font-normal text-text-primary leading-snug group-hover:text-accent-gold-hover transition-colors">
            {project.title}
          </h3>
          <p className="mt-3 text-sm text-text-muted leading-relaxed line-clamp-3">
            {project.summary}
          </p>
        </div>
      </div>
    </article>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={() => onClick(project)}
        className="w-full h-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-gold"
      >
        {cardBody}
      </button>
    );
  }

  return (
    <Link
      href={`/projects#${project.slug}`}
      className="block w-full h-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-gold"
    >
      {cardBody}
    </Link>
  );
}
