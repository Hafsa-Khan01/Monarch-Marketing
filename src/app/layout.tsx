import type { Metadata } from 'next';
import './globals.css';
import './typography.css';
import './inquiry-position.css';
import SiteShell from '@/components/SiteShell';

export const metadata: Metadata = {
  metadataBase: new URL('https://hafsa-khan01.github.io/Monarch-Marketing/'),
  title: {
    default: 'Monarch Marketing | Find Your Place. Shape What Comes Next.',
    template: '%s | Monarch Marketing',
  },
  description: 'Explore property opportunities around Islamabad and begin a considered conversation about construction, interiors and your next home with Monarch Marketing.',
  icons: { icon: '/Monarch-Marketing/favicon.svg', shortcut: '/Monarch-Marketing/favicon.svg' },
  openGraph: {
    type: 'website',
    siteName: 'Monarch Marketing',
    title: 'Monarch Marketing | Find Your Place. Shape What Comes Next.',
    description: 'Property exploration, custom home construction and interior design conversations around Islamabad.',
    url: 'https://hafsa-khan01.github.io/Monarch-Marketing/',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><head><meta httpEquiv="Content-Security-Policy" content="default-src 'self'; base-uri 'self'; object-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://*.supabase.co https://img.magnific.com https://images.unsplash.com https://media.zameen.com; font-src 'self' data:; connect-src 'self' https://*.supabase.co wss://*.supabase.co; frame-src https://www.openstreetmap.org; media-src 'self' https://videos.pexels.com; form-action 'self' https://wa.me; upgrade-insecure-requests" /></head><body><SiteShell>{children}</SiteShell></body></html>
}
