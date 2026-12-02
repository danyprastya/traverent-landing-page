'use client';

import { BLOG_POSTS } from '@/constants/blogs';
import { useLocale } from '@/context/LocaleContext';
import { BlogCard } from '@/components/ui/BlogCard';
import { SectionHeader } from '@/components/ui/SectionHeader';

export interface BlogSectionProps {
  excludeSlug?: string;
}

export function BlogSection({ excludeSlug }: BlogSectionProps) {
  const { locale, t } = useLocale();

  const posts = excludeSlug
    ? BLOG_POSTS.filter((p) => p.slug !== excludeSlug).slice(0, 3)
    : BLOG_POSTS;

  if (posts.length === 0) return null;

  return (
    <section id="blog" className="container-wide pb-14 sm:pb-24">
      <div className="surface-muted">
        <SectionHeader
          heading={t.blogTitleLead}
          headingMuted={t.blogTitleMuted}
          text={t.blogDesc}
        />

        <div className="mt-5 grid gap-5 sm:mt-6 sm:gap-4 md:grid-cols-3">
          {posts.map((post, idx) => (
            <BlogCard
              key={post.id}
              slug={post.slug}
              heading={post.title[locale]}
              subheading={post.category[locale]}
              dateLabel={post.publishedLabel[locale]}
              imageSrc={post.coverImage}
              authorName={post.author}
              authorAvatar={post.authorAvatar}
              delayMs={idx * 80}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
