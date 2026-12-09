import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { homeData } from '@/data/homeData';
import { blogData } from '@/data/blogData';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';

export function HomeBlogSection() {
  const { homeBlogIntro } = homeData;
  const featuredPosts = blogData.slice(0, 3);

  return (
    <section className="bg-bg-primary py-20 lg:py-28 border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 xl:px-10">
        <SectionHeading
          eyebrow={homeBlogIntro.kicker}
          title={homeBlogIntro.title}
          subtitle={homeBlogIntro.subtitle}
          align="center"
          theme="light"
          className="mb-14 lg:mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {featuredPosts.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col bg-surface border border-border-subtle transition-colors duration-300 hover:border-[#C69749]/75"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#191C20] block"
              >
                <Image
                  src={post.coverImageUrl}
                  alt={post.coverImageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </Link>

              <div className="flex-1 flex flex-col justify-between p-7">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#9E7E52] font-medium mb-2.5">
                    {post.category}
                    <span className="mx-2 text-border-subtle" aria-hidden="true">
                      /
                    </span>
                    <span className="text-text-muted tabular-nums">
                      {post.readTime}
                    </span>
                  </p>

                  <Link href={`/blog/${post.slug}`}>
                    <h3 className="font-serif text-2xl font-normal text-text-primary leading-snug group-hover:text-accent-gold-hover transition-colors mb-3">
                      {post.title}
                    </h3>
                  </Link>

                  <p className="text-sm text-text-muted leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-border-subtle">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-text-primary group-hover:text-accent-gold-hover transition-colors"
                  >
                    <span>{homeBlogIntro.readMoreLabel}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 text-[#C69749] transition-transform duration-300 group-hover:translate-x-1.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 lg:mt-14 text-center">
          <Button href={homeBlogIntro.viewAllHref} variant="outline" size="md">
            <span>{homeBlogIntro.viewAllLabel}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
