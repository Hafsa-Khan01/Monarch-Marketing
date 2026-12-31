import type { MetadataRoute } from 'next';

// Static export requires metadata route handlers to be statically rendered.
export const dynamic = 'force-static';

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
