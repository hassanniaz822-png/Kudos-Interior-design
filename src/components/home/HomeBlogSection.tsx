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
    <section className="bg-[#23262D] py-16 lg:py-24 border-b border-white/10">
      <div className="max-w-[1290px] mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow={homeBlogIntro.kicker}
          title={homeBlogIntro.title}
          subtitle={homeBlogIntro.subtitle}
          align="center"
          theme="dark"
          className="mb-12 lg:mb-14"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {featuredPosts.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col bg-[#30373E] border border-white/10 hover:border-[#DAA14C] transition-colors duration-300"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="relative aspect-[850/540] w-full overflow-hidden bg-[#1e2127] block"
              >
                <Image
                  src={post.coverImageUrl}
                  alt={post.coverImageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </Link>

              <div className="flex-1 flex flex-col justify-between p-6 lg:p-7">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#DAA14C] font-bold mb-2.5">
                    {post.publishedAt}
                    <span className="mx-2 text-white/25" aria-hidden="true">
                      /
                    </span>
                    <span className="text-[#9B9B9B]">
                      By {post.author.name}
                    </span>
                  </p>

                  <Link href={`/blog/${post.slug}`}>
                    <h3 className="text-xl font-bold text-white leading-snug group-hover:text-[#DAA14C] transition-colors mb-3">
                      {post.title}
                    </h3>
                  </Link>

                  <p className="text-sm text-[#C4C8CF] leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-extrabold text-[#DAA14C] hover:text-[#E7B161] transition-colors"
                  >
                    <span>{homeBlogIntro.readMoreLabel}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 lg:mt-12 text-center">
          <Button
            href={homeBlogIntro.viewAllHref}
            variant="outline"
            tone="dark"
            size="md"
          >
            {homeBlogIntro.viewAllLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
