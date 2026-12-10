'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { BlogPageCopy, BlogPost } from '@/types/content';

interface BlogBrowserProps {
  posts: BlogPost[];
  copy: BlogPageCopy;
}

export function BlogBrowser({ posts, copy }: BlogBrowserProps) {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const categories = useMemo(() => {
    const seen = new Set<string>();
    for (const post of posts) {
      seen.add(post.category);
    }
    return Array.from(seen);
  }, [posts]);

  const filteredPosts = useMemo(() => {
    if (activeCategory === 'ALL') return posts;
    return posts.filter((post) => post.category === activeCategory);
  }, [posts, activeCategory]);

  return (
    <div>
      {/* Dynamic Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter journal articles by topic"
        className="flex flex-wrap items-center gap-2.5 pb-10 mb-12 border-b border-border-subtle"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeCategory === 'ALL'}
          onClick={() => setActiveCategory('ALL')}
          className={`px-5 py-2.5 text-xs uppercase tracking-[0.14em] font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer tabular-nums ${
            activeCategory === 'ALL'
              ? 'bg-[#DAA14C] text-white border border-[#DAA14C]'
              : 'bg-white text-[#535353] border border-[#E8E8E8] hover:border-[#DAA14C] hover:text-[#202020]'
          }`}
        >
          {copy.allFilterLabel} ({posts.length})
        </button>

        {categories.map((category) => {
          const isActive = activeCategory === category;
          const count = posts.filter((p) => p.category === category).length;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 text-xs uppercase tracking-[0.14em] font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer tabular-nums ${
                isActive
                  ? 'bg-[#DAA14C] text-white border border-[#DAA14C]'
                  : 'bg-white text-[#535353] border border-[#E8E8E8] hover:border-[#DAA14C] hover:text-[#202020]'
              }`}
            >
              {category} ({count})
            </button>
          );
        })}
      </div>

      {/* Editorial Article Grid */}
      {filteredPosts.length === 0 ? (
        <div className="bg-surface border border-border-subtle p-12 text-center text-text-muted">
          {copy.emptyStateMessage}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {filteredPosts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group flex flex-col bg-white border border-[#E8E8E8] transition-colors duration-300 hover:border-[#DAA14C]"
            >
              <div className="relative aspect-[850/540] w-full overflow-hidden bg-[#23262D]">
                <Image
                  src={post.coverImageUrl}
                  alt={post.coverImageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              <div className="flex-1 flex flex-col justify-between p-7 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#535353] mb-3">
                    <span className="uppercase tracking-[0.14em] text-[#DAA14C] font-bold">
                      {post.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{post.publishedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{post.readTime}</span>
                  </div>

                  <h2 className="text-2xl sm:text-[26px] font-bold text-[#202020] leading-snug group-hover:text-[#DAA14C] transition-colors mb-3">
                    {post.title}
                  </h2>

                  <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-border-subtle flex items-center justify-between gap-4">
                  <span className="text-xs text-text-muted">
                    {post.author.name} · {post.author.role}
                  </span>
                  <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-medium text-text-primary group-hover:text-accent-gold-hover transition-colors whitespace-nowrap shrink-0">
                    <span>{copy.readArticleLabel}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
