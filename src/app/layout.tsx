import type { Metadata } from 'next';
import './globals.css';
import './typography.css';
import './inquiry-position.css';
import SiteShell from '@/components/SiteShell';

export const metadata: Metadata = {
  metadataBase: new URL('https://monarchmarketing.pk'),
  title: {
    default: 'Real Estate & Property Services in Islamabad',
    template: '%s | Monarch Marketing',
  },
  description: 'Explore property sales, rentals, construction and interior design in Islamabad with Monarch Marketing, serving B-17, Faisal Hills, Multi Gardens and Faisal Margalla City.',
  icons: { icon: '/favicon.svg', shortcut: '/favicon.svg' },
  openGraph: {
    type: 'website',
    siteName: 'Monarch Marketing',
    title: 'Monarch Marketing | Find Your Place. Shape What Comes Next.',
    description: 'Property sales, rentals, custom home construction and interior design in Islamabad, including B-17, Faisal Hills and Multi Gardens.',
    url: 'https://monarchmarketing.pk/',
  },
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Monarch Marketing',
  url: 'https://monarchmarketing.pk/',
  description: 'Property sales, rentals, custom home construction and interior design in Islamabad, Pakistan.',
  areaServed: {
    '@type': 'City',
    name: 'Islamabad',
    containedInPlace: { '@type': 'Country', name: 'Pakistan' },
  },
  knowsAbout: ['Real estate sales', 'Residential property rentals', 'Custom home construction', 'Interior design'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><head><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, '\\\\u003c') }} /><meta httpEquiv="Content-Security-Policy" content="default-src 'self'; base-uri 'self'; object-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://*.supabase.co https://img.magnific.com https://images.unsplash.com https://media.zameen.com; font-src 'self' data:; connect-src 'self' https://*.supabase.co wss://*.supabase.co; frame-src https://www.openstreetmap.org; media-src 'self' https://videos.pexels.com; form-action 'self' https://wa.me; upgrade-insecure-requests" /></head><body><SiteShell>{children}</SiteShell></body></html>
}