import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getSubPage, getSubPagesBySection } from '@/data/subPagesData';
import { projectsData } from '@/data/projectsData';
import { SubPageDetailView } from '@/components/shared/SubPageDetailView';

interface InspirationsCatchAllProps {
  params: Promise<{ slug: string[] }>;
}

export async function generateStaticParams() {
  return getSubPagesBySection('inspirations').map((page) => ({
    slug: page.slug.split('/'),
  }));
}

export async function generateMetadata({
  params,
}: InspirationsCatchAllProps): Promise<Metadata> {
  const { slug } = await params;
  const joinedSlug = slug.join('/');
  const page = getSubPage('inspirations', joinedSlug);
  if (!page) return {};
  return {
    title: page.title,
    description: page.subtitle,
  };
}

export default async function InspirationsCatchAllPage({
  params,
}: InspirationsCatchAllProps) {
  const { slug } = await params;
  const joinedSlug = slug.join('/');
  const page = getSubPage('inspirations', joinedSlug);

  if (!page) {
    notFound();
  }

  const relatedProjects = page.relatedCategory
    ? projectsData.filter((p) => p.category === page.relatedCategory)
    : [];

  return <SubPageDetailView page={page} relatedProjects={relatedProjects} />;
}
