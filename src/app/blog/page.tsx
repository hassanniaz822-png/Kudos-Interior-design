import type { Metadata } from 'next';
import { blogData, blogPageCopy } from '@/data/blogData';
import { PageHero } from '@/components/shared/PageHero';
import { BlogBrowser } from '@/components/blog/BlogBrowser';
import { ConsultationBanner } from '@/components/shared/ConsultationBanner';

export const metadata: Metadata = {
  title: blogPageCopy.title,
  description: blogPageCopy.subtitle,
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        breadcrumbs={blogPageCopy.breadcrumbs}
        eyebrow={blogPageCopy.kicker}
        title={blogPageCopy.title}
        subtitle={blogPageCopy.subtitle}
        imageUrl={blogPageCopy.heroImageUrl}
        imageAlt={blogPageCopy.heroImageAlt}
      />

      <section className="bg-bg-primary py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 xl:px-10">
          <BlogBrowser posts={blogData} copy={blogPageCopy} />
        </div>
      </section>

      <ConsultationBanner />
    </>
  );
}
