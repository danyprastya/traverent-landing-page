import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BLOG_POSTS } from '@/constants/blogs';
import { siteEnv } from '@/config/env';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { BlogArticleView } from '@/components/sections/BlogArticleView';
import { BlogPostJsonLd } from '@/components/seo/JsonLd';

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) {
    return {
      title: 'Artikel Tidak Ditemukan',
    };
  }

  const canonicalPath = `/blog/${post.slug}`;

  return {
    title: post.title.id,
    description: post.excerpt.id,
    keywords: post.keywords,
    category: post.category.id,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: 'article',
      url: `${siteEnv.siteUrl}${canonicalPath}`,
      title: post.title.id,
      description: post.excerpt.id,
      publishedTime: post.publishedIso,
      authors: [post.author],
      images: [
        {
          url: post.coverImage,
          width: 1200,
          height: 630,
          alt: post.title.id,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title.id,
      description: post.excerpt.id,
      images: [post.coverImage],
    },
  };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <BlogPostJsonLd post={post} />
      <Navbar variant="sticky" />
      <BlogArticleView post={post} />
      <Footer />
    </>
  );
}
