import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getSubPage, getSubPagesBySection } from '@/data/subPagesData';
import { projectsData } from '@/data/projectsData';
import { SubPageDetailView } from '@/components/shared/SubPageDetailView';

interface WardrobeSubPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getSubPagesBySection('fitted-wardrobes').map((page) => ({
    slug: page.slug,
  }));
}

export async function generateMetadata({
  params,
}: WardrobeSubPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getSubPage('fitted-wardrobes', slug);
  if (!page) return {};
  return {
    title: page.title,
    description: page.subtitle,
  };
}

export default async function WardrobeSubPage({
  params,
}: WardrobeSubPageProps) {
  const { slug } = await params;
  const page = getSubPage('fitted-wardrobes', slug);

  if (!page) {
    notFound();
  }

  const relatedProjects = page.relatedCategory
    ? projectsData.filter((p) => p.category === page.relatedCategory)
    : [];

  return <SubPageDetailView page={page} relatedProjects={relatedProjects} />;
}
