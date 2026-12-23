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
  openGraph: {
    type: 'website',
    siteName: 'Monarch Marketing',
    title: 'Monarch Marketing | Find Your Place. Shape What Comes Next.',
    description: 'Property exploration, custom home construction and interior design conversations around Islamabad.',
    url: 'https://hafsa-khan01.github.io/Monarch-Marketing/',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><SiteShell>{children}</SiteShell></body></html>;
}
