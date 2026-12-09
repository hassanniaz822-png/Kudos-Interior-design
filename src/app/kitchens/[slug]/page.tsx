import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getSubPage, getSubPagesBySection } from '@/data/subPagesData';
import { projectsData } from '@/data/projectsData';
import { SubPageDetailView } from '@/components/shared/SubPageDetailView';

interface KitchenSubPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getSubPagesBySection('kitchens').map((page) => ({
    slug: page.slug,
  }));
}

export async function generateMetadata({
  params,
}: KitchenSubPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getSubPage('kitchens', slug);
  if (!page) return {};
  return {
    title: page.title,
    description: page.subtitle,
  };
}

export default async function KitchenSubPage({ params }: KitchenSubPageProps) {
  const { slug } = await params;
  const page = getSubPage('kitchens', slug);

  if (!page) {
    notFound();
  }

  const relatedProjects = page.relatedCategory
    ? projectsData.filter((p) => p.category === page.relatedCategory)
    : [];

  return <SubPageDetailView page={page} relatedProjects={relatedProjects} />;
}
