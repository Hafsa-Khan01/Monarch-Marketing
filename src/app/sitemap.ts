import type { MetadataRoute } from 'next';
import { journalPosts } from '@/data/journal';

const siteUrl = 'https://monarchmarketing.pk';

const publicRoutes = [
  '/',
  '/about/',
  '/blog/',
  '/construction/',
  '/contact/',
  '/design/',
  '/imagine/',
  '/locations/',
  '/locations/b-17/',
  '/locations/faisal-hills/',
  '/locations/faisal-margalla-city/',
  '/locations/multi-gardens/',
  '/maps/',
  '/privacy/',
  '/properties/',
  '/rentals/',
  '/reviews/',
  '/villas/',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = publicRoutes.map((route) => ({
    url: new URL(route, siteUrl).toString(),
    changeFrequency: route === '/' || route === '/properties/' || route === '/rentals/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1 : route === '/properties/' || route === '/rentals/' ? 0.9 : 0.7,
  }));

  const articles: MetadataRoute.Sitemap = journalPosts.map((post) => ({
    url: new URL(`/blog/${post.slug}/`, siteUrl).toString(),
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [...staticPages, ...articles];
}
