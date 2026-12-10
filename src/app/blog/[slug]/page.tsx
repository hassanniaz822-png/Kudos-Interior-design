import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { blogData, blogPageCopy } from '@/data/blogData';
import { PageHero } from '@/components/shared/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ConsultationBanner } from '@/components/shared/ConsultationBanner';

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogData.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogData.find((item) => item.slug === slug);

  if (!post) {
    return {
      title: blogPageCopy.title,
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const post = blogData.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogData
    .filter((item) => item.slug !== post.slug)
    .slice(0, 2);

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: blogPageCopy.breadcrumbs[0].label, href: '/' },
          { label: blogPageCopy.detailLabels.journalBreadcrumbLabel, href: '/blog' },
          { label: post.title },
        ]}
        eyebrow={`${post.category} · ${post.publishedAt} · ${post.readTime}`}
        title={post.title}
        subtitle={post.excerpt}
        imageUrl={post.coverImageUrl}
        imageAlt={post.coverImageAlt}
      />

      {/* Editorial Article Body */}
      <article className="bg-bg-primary py-16 lg:py-24 border-b border-border-subtle">
        <div className="max-w-3xl mx-auto px-5 sm:px-6">
          {/* Author & Back Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-border-subtle">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-text-muted mb-1">
                {blogPageCopy.detailLabels.writtenByLabel}
              </p>
              <p className="text-sm font-medium text-text-primary">
                {post.author.name}{' '}
                <span className="text-text-muted font-normal">
                  · {post.author.role}
                </span>
              </p>
            </div>

            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-medium text-text-primary hover:text-accent-gold-hover transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{blogPageCopy.detailLabels.backToJournalLabel}</span>
            </Link>
          </div>

          {/* Featured Cover Photo */}
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-bg-secondary border border-border-subtle mb-12">
            <Image
              src={post.coverImageUrl}
              alt={post.coverImageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>

          {/* Structured Body Paragraphs */}
          <div className="space-y-6 text-base sm:text-[17px] text-text-primary/90 leading-[1.8]">
            {post.content.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? 'text-lg sm:text-xl font-medium text-[#202020] leading-relaxed'
                    : undefined
                }
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </article>

      {/* Related Journal Articles */}
      {relatedPosts.length > 0 && (
        <section className="bg-bg-secondary py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 xl:px-10">
            <SectionHeading
              eyebrow={blogPageCopy.detailLabels.relatedKicker}
              title={blogPageCopy.detailLabels.relatedTitle}
              align="left"
              theme="light"
              className="mb-12"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedPosts.map((related) => (
                <Link
                  key={related.id}
                  href={`/blog/${related.slug}`}
                  className="group grid grid-cols-1 sm:grid-cols-12 bg-white border border-[#E8E8E8] transition-colors duration-300 hover:border-[#DAA14C]"
                >
                  <div className="relative sm:col-span-5 aspect-[4/3] sm:aspect-auto min-h-[200px] overflow-hidden bg-[#23262D]">
                    <Image
                      src={related.coverImageUrl}
                      alt={related.coverImageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="sm:col-span-7 p-6 lg:p-7 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-[#535353] mb-2">
                        <span className="text-[#DAA14C] uppercase tracking-[0.14em] font-bold">
                          {related.category}
                        </span>
                        <span aria-hidden="true"> · </span>
                        <span className="tabular-nums">{related.readTime}</span>
                      </p>
                      <h3 className="text-xl font-bold text-[#202020] leading-snug group-hover:text-[#DAA14C] transition-colors">
                        {related.title}
                      </h3>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-medium text-text-primary group-hover:text-accent-gold-hover transition-colors">
                      <span>{blogPageCopy.readArticleLabel}</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ConsultationBanner />
    </>
  );
}
