import type { MetadataRoute } from 'next';
import { BLOG_POSTS } from '@/constants/blogs';
import { siteEnv } from '@/config/env';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteEnv.siteUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${siteEnv.siteUrl}/syarat-dan-ketentuan`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ];

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${siteEnv.siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.publishedIso),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...staticRoutes, ...blogRoutes];
}
