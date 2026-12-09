import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getSubPage, getSubPagesBySection } from '@/data/subPagesData';
import { SubPageDetailView } from '@/components/shared/SubPageDetailView';

interface ContactSubPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getSubPagesBySection('contact').map((page) => ({
    slug: page.slug,
  }));
}

export async function generateMetadata({
  params,
}: ContactSubPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getSubPage('contact', slug);
  if (!page) return {};
  return {
    title: page.title,
    description: page.subtitle,
  };
}

export default async function ContactSubPage({ params }: ContactSubPageProps) {
  const { slug } = await params;
  const page = getSubPage('contact', slug);

  if (!page) {
    notFound();
  }

  return <SubPageDetailView page={page} />;
}
