import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/admin-preview/', '/account/'],
    },
    sitemap: 'https://monarchmarketing.pk/sitemap.xml',
    host: 'https://monarchmarketing.pk',
  };
}
