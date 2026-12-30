import type { MetadataRoute } from 'next';
import { journalPosts } from '@/data/journal';

const SITE_URL = 'https://monarchmarketing.pk';

const publicPages = [
  '',
  '/about/',
  '/properties/',
  '/rentals/',
  '/construction/',
  '/design/',
  '/imagine/',
  '/locations/',
  '/locations/b-17/',
  '/locations/faisal-hills/',
  '/locations/faisal-margalla-city/',
  '/locations/multi-gardens/',
  '/maps/',
  '/blog/',
  '/contact/',
  '/reviews/',
  '/villas/',
  '/privacy/',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = publicPages.map((path) => ({
    url: `${SITE_URL}${path || '/'}`,
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : path === '/blog/' || path === '/properties/' ? 0.8 : 0.6,
  }));

  const articles: MetadataRoute.Sitemap = journalPosts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}/`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...pages, ...articles];
}
