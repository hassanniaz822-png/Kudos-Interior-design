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
    <article className="group h-full flex flex-col bg-white border border-[#E8E8E8] transition-colors duration-300 hover:border-[#DAA14C]">
      <div className="relative aspect-[850/520] w-full overflow-hidden bg-[#23262D]">
        <Image
          src={project.imageUrl}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute top-3.5 left-3.5 bg-[#23262D]/90 px-3 py-1 text-[10px] uppercase tracking-[0.16em] font-bold text-white">
          {project.category}
        </span>
      </div>

      <div className="flex-1 flex flex-col justify-between p-6 lg:p-7">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs text-[#DAA14C] font-bold tracking-wide mb-2">
            <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{project.location}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
          </p>
          <h3 className="text-xl font-bold text-[#202020] leading-snug group-hover:text-[#DAA14C] transition-colors">
            {project.title}
          </h3>
          <p className="mt-2.5 text-sm text-[#535353] leading-relaxed line-clamp-3">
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
        className="w-full h-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DAA14C]"
      >
        {cardBody}
      </button>
    );
  }

  return (
    <Link
      href={`/projects#${project.slug}`}
      className="block w-full h-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DAA14C]"
    >
      {cardBody}
    </Link>
  );
}
