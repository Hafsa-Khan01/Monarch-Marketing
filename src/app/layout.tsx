import type { Metadata } from 'next';
import './globals.css';
import SiteShell from '@/components/SiteShell';

export const metadata: Metadata = {
  title: 'Monarch Marketing | Find Your Property. Build Your Dream Home.',
  description: 'Discover property opportunities and custom home construction with Monarch Marketing in Islamabad.',
  icons: { icon: '/Monarch-Marketing/brand/monarch-logo.webp', apple: '/Monarch-Marketing/brand/monarch-logo.webp' }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><SiteShell>{children}</SiteShell></body></html>;
}
